/**
 * @import { DiagnosticDirectives, MappedDiagnosticDirective } from '../protocol.js'
 * @import { DirectiveAnalysis, Placeholder, Region } from './mappings.js'
 */

import { DiagnosticDirectivePolicy } from '../constants.js';

/**
 * Merge overlapping or touching virtual regions into their unions.
 *
 * @param {Region[]} regions
 *   The regions to merge.
 * @returns {Region[]}
 *   The merged regions, sorted by virtual start.
 */
function mergeRegions(regions) {
  const sorted = regions.slice().sort((a, b) => a.virtualStart - b.virtualStart);
  /** @type {Region[]} */
  const merged = [];

  for (const region of sorted) {
    const previous = merged.at(-1);
    if (previous && region.virtualStart <= previous.virtualEnd) {
      previous.virtualEnd = Math.max(previous.virtualEnd, region.virtualEnd);
      previous.originalStart = Math.min(previous.originalStart, region.originalStart);
      previous.originalEnd = Math.max(previous.originalEnd, region.originalEnd);
    } else {
      merged.push({ ...region });
    }
  }

  return merged;
}

/**
 * End an expect-error area at the first boundary after its start.
 *
 * A tagged multi-line node's range spans later lines, which begin at an
 * untagged descendant or a nested directive's area. In virtual order those
 * follow the next line, so the area ends at the first boundary. Ending it,
 * rather than splitting around it, keeps one range per directive: TypeScript
 * reports each fragment that suppressed nothing as unused (TS2578).
 *
 * @param {Region} region
 *   The expect-error region.
 * @param {number[]} boundaries
 *   The starts of untagged expect descendants and of every directive's area,
 *   sorted ascending.
 * @returns {Region}
 *   The region, ending at the first boundary after its start.
 */
function clipAtBoundary(region, boundaries) {
  let low = 0;
  let high = boundaries.length;
  while (low < high) {
    const middle = (low + high) >>> 1;
    if (boundaries[middle] <= region.virtualStart) {
      low = middle + 1;
    } else {
      high = middle;
    }
  }

  const boundary = boundaries[low];
  if (boundary === undefined || boundary >= region.virtualEnd) {
    return region;
  }

  return { ...region, virtualEnd: boundary };
}

/**
 * Tracks accepted virtual ranges so that later, lower-priority directives can
 * be clipped around them: TypeScript rejects diagnostic directives whose
 * virtual ranges overlap.
 */
class DisjointRanges {
  /** @type {{ start: number, end: number }[]} */
  #accepted = [];

  /**
   * Reserve a range, returning the subranges not already covered.
   *
   * @param {number} start
   *   The start of the range to reserve.
   * @param {number} end
   *   The end of the range to reserve.
   * @returns {{ start: number, end: number }[]}
   *   The parts of the range that were still free.
   */
  reserve(start, end) {
    /** @type {{ start: number, end: number }[]} */
    const free = [];
    let cursor = start;

    const overlapping = this.#accepted
      .filter((range) => range.end > start && range.start < end)
      .sort((a, b) => a.start - b.start);

    for (const range of overlapping) {
      if (range.start > cursor) {
        free.push({ start: cursor, end: range.start });
      }

      cursor = Math.max(cursor, range.end);
    }

    if (cursor < end) {
      free.push({ start: cursor, end });
    }

    for (const range of free) {
      this.#accepted.push(range);
    }

    return free;
  }
}

/**
 * Convert the directive analysis into content mapper diagnostic directives.
 *
 * Each `{{! @glint-expect-error }}` becomes an Expect directive over the
 * virtual range its area of effect transforms to, so TypeScript itself
 * suppresses the expected diagnostics and reports the directive comment when
 * it suppressed nothing. `@glint-ignore` and `@glint-nocheck` areas become
 * Ignore directives, as do the scaffolding regions Glint emits for its own
 * Volar-based diagnostic machinery.
 *
 * @param {DirectiveAnalysis} analysis
 *   The directive analysis produced by `buildMappings`.
 * @param {Set<Placeholder>} [usedPlaceholders]
 *   Placeholders whose directive suppressed a transform error. TypeScript
 *   never sees those errors, so it must not report the directive as unused.
 * @returns {DiagnosticDirectives | undefined}
 *   The diagnostic directives, if any.
 */
export function buildDiagnosticDirectives(analysis, usedPlaceholders = new Set()) {
  /** @type {MappedDiagnosticDirective[]} */
  const directives = [];

  // Group expect-error nodes by their owning directive. The placeholder for a
  // directive maps back to the directive comment, and a directive's comment
  // always precedes its area of effect in the original text, so each node
  // belongs to the nearest preceding placeholder.
  const placeholders = analysis.placeholders
    .slice()
    .sort((a, b) => a.originalStart - b.originalStart);
  /** @type {Map<number, Region[]>} */
  const byPlaceholder = new Map();
  /** @type {Region[]} */
  const unowned = [];

  for (const node of analysis.expectNodes) {
    let owner = -1;
    for (const [index, placeholder] of placeholders.entries()) {
      if (placeholder.originalStart <= node.originalStart) {
        owner = index;
      } else {
        break;
      }
    }

    if (owner === -1) {
      unowned.push(node);
      continue;
    }

    const group = byPlaceholder.get(owner);
    if (group) {
      group.push(node);
    } else {
      byPlaceholder.set(owner, [node]);
    }
  }

  // Directives may not overlap in virtual text, but the analysis regions do:
  // the Ignore-carrying `elementTypes` duplicates sit inside expect-error
  // areas, for example. Reserve ranges in priority order, clipping each
  // directive to the parts still free. Expect areas go first so an area is
  // never split (a split area would report one unused-directive diagnostic
  // per fragment).
  const reserved = new DisjointRanges();

  /**
   * @param {Region} region
   *   The directive's region.
   * @param {import('../protocol.js').DiagnosticDirectivePolicy} policy
   *   The directive's policy.
   */
  function emit(region, policy) {
    for (const free of reserved.reserve(region.virtualStart, region.virtualEnd)) {
      directives.push([
        region.originalStart,
        region.originalEnd - region.originalStart,
        free.start,
        free.end,
        policy,
      ]);
    }
  }

  /** @type {Region[]} */
  const areas = [];
  for (const [index, nodes] of byPlaceholder) {
    const placeholder = placeholders[index];
    let virtualStart = Infinity;
    let virtualEnd = -Infinity;
    for (const node of nodes) {
      virtualStart = Math.min(virtualStart, node.virtualStart);
      virtualEnd = Math.max(virtualEnd, node.virtualEnd);
    }

    areas.push({
      originalStart: placeholder.originalStart,
      originalEnd: placeholder.originalEnd,
      virtualStart,
      virtualEnd,
    });
  }

  // A nested directive's area also ends the enclosing area, as an untagged
  // descendant does.
  const boundaries = [
    ...analysis.expectUntaggedDescendants.map((node) => node.virtualStart),
    ...areas.map((area) => area.virtualStart),
  ].sort((a, b) => a - b);

  for (const area of areas) {
    emit(clipAtBoundary(area, boundaries), DiagnosticDirectivePolicy.Expect);
  }

  for (const region of mergeRegions(unowned)) {
    emit(clipAtBoundary(region, boundaries), DiagnosticDirectivePolicy.Expect);
  }

  // Glint emits some of the next line's code after a later line's, such as
  // the block check of `<Child` after an `@a=` on the line after. The Expect
  // area above stops before it, so ignore that code instead. It holds no
  // child, so no later line's error is hidden, and an Ignore range may be
  // split. An error there does not count as the directive's use.
  for (const region of mergeRegions(analysis.expectCode)) {
    emit(region, DiagnosticDirectivePolicy.Ignore);
  }

  // A directive whose area of effect transforms to nothing (the next line is
  // blank, a closing tag, or another directive) owns no nodes, so nothing
  // above reports it. It is unused by definition. Expect a diagnostic on the
  // placeholder's empty statement instead: there never is one, so TypeScript
  // reports the directive comment.
  for (const [index, placeholder] of placeholders.entries()) {
    if (byPlaceholder.has(index) || usedPlaceholders.has(placeholder)) {
      continue;
    }

    emit(
      {
        originalStart: placeholder.originalStart,
        originalEnd: placeholder.originalEnd,
        virtualStart: placeholder.statementStart,
        virtualEnd: placeholder.statementEnd,
      },
      DiagnosticDirectivePolicy.Expect,
    );
  }

  for (const region of analysis.scaffolding) {
    emit(region, DiagnosticDirectivePolicy.Ignore);
  }

  for (const region of mergeRegions(analysis.ignoreNodes)) {
    emit(region, DiagnosticDirectivePolicy.Ignore);
  }

  if (directives.length === 0) {
    return undefined;
  }

  directives.sort((a, b) => a[2] - b[2]);

  return {
    unusedExpectDirectiveDiagnostics: [
      { code: 2578, messageText: "Unused '@glint-expect-error' directive." },
    ],
    directives,
  };
}
