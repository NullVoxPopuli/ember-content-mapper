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
 * Clip an expect-error region at the first cut that starts inside it.
 *
 * Glint tags the whole node that starts on a directive's next line, so a
 * multi-line element or block's range also covers its children on later
 * lines. Those children are outside the directive's area of effect: either
 * Glint left them untagged, or they start a nested directive's area. In
 * virtual order an element's tag and arguments come before its children and
 * a block's params before its body, so everything before the first cut is
 * the next line. The area ends at the cut and does not resume after it. Clipping keeps one contiguous range per
 * directive, which a split would not: TypeScript reports each fragment that
 * suppressed nothing as a separate unused directive.
 *
 * @param {Region} region
 *   The expect-error region.
 * @param {number[]} cuts
 *   The virtual starts of the untagged descendants of expect nodes and of
 *   each directive's area, sorted ascending.
 * @returns {Region}
 *   The region, ending at the first cut after its start.
 */
function clipAtFirstCut(region, cuts) {
  let low = 0;
  let high = cuts.length;
  while (low < high) {
    const middle = (low + high) >>> 1;
    if (cuts[middle] <= region.virtualStart) {
      low = middle + 1;
    } else {
      high = middle;
    }
  }

  const cut = cuts[low];
  if (cut === undefined || cut >= region.virtualEnd) {
    return region;
  }

  return { ...region, virtualEnd: cut };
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

  // A directive nested in a multi-line area starts a new area, so it cuts the
  // enclosing one just as an untagged child does.
  const cuts = [
    ...analysis.expectUntaggedDescendants.map((node) => node.virtualStart),
    ...areas.map((area) => area.virtualStart),
  ].sort((a, b) => a - b);

  for (const area of areas) {
    emit(clipAtFirstCut(area, cuts), DiagnosticDirectivePolicy.Expect);
  }

  for (const region of mergeRegions(unowned)) {
    emit(clipAtFirstCut(region, cuts), DiagnosticDirectivePolicy.Expect);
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
