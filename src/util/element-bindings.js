/**
 * @import TransformedModule from '@glint/ember-tsc/transform/template/transformed-module'
 */

const declaration = 'const __glintY__ =';
const binding = '__glintY__';

/**
 * @param {string} char
 * @returns {boolean}
 *   Whether the character can be part of a JavaScript identifier.
 */
function isIdentifierChar(char) {
  return /[\w$]/.test(char);
}

/**
 * Find the offsets of Glint's `const __glintY__ =` declarations that nothing
 * reads, within one template's generated code.
 *
 * Glint declares `const __glintY__ = __glintDSL__.emitElement(...)` (or
 * `emitComponent`) for every element and component, and reads it only for
 * attributes, modifiers and block params. Each declaration sits in its own
 * block, inner elements redeclare the name, and block params read the outer
 * binding from inside a nested block, so this tracks braces as scopes and
 * resolves each read to the innermost enclosing declaration. String literals
 * and comments are skipped so their contents cannot open scopes or count as
 * reads.
 *
 * @param {string} text
 *   The transformed text.
 * @param {number} start
 *   The start of the template's generated code.
 * @param {number} end
 *   The end of the template's generated code.
 * @returns {number[]}
 *   The offsets of the unread declarations.
 */
function findUnreadDeclarations(text, start, end) {
  /** @type {{ declaration: number | undefined, read: boolean }[]} */
  const frames = [{ declaration: undefined, read: false }];
  /** @type {number[]} */
  const unread = [];

  /** @param {{ declaration: number | undefined, read: boolean }} frame */
  function close(frame) {
    if (frame.declaration !== undefined && !frame.read) {
      unread.push(frame.declaration);
    }
  }

  let index = start;
  while (index < end) {
    const char = text[index];

    // Template literals are skipped whole, `${...}` included: Glint never
    // emits them, so a read inside a substitution cannot occur.
    if (char === '"' || char === "'" || char === '`') {
      index++;
      while (index < end && text[index] !== char) {
        index += text[index] === '\\' ? 2 : 1;
      }
      index++;
      continue;
    }

    if (char === '/' && text[index + 1] === '/') {
      const lineEnd = text.indexOf('\n', index);
      index = lineEnd === -1 || lineEnd > end ? end : lineEnd;
      continue;
    }

    if (char === '/' && text[index + 1] === '*') {
      const commentEnd = text.indexOf('*/', index + 2);
      index = commentEnd === -1 || commentEnd > end ? end : commentEnd + 2;
      continue;
    }

    if (char === '{') {
      frames.push({ declaration: undefined, read: false });
      index++;
      continue;
    }

    if (char === '}') {
      if (frames.length > 1) {
        close(/** @type {(typeof frames)[number]} */ (frames.pop()));
      }
      index++;
      continue;
    }

    if (
      char === binding[0] &&
      text.startsWith(binding, index) &&
      !isIdentifierChar(text[index - 1] ?? '') &&
      !isIdentifierChar(text[index + binding.length] ?? '')
    ) {
      const declarationStart = index - 'const '.length;
      const frame = /** @type {(typeof frames)[number]} */ (frames.at(-1));
      if (text.startsWith(declaration, declarationStart)) {
        close(frame);
        frame.declaration = declarationStart;
        frame.read = false;
      } else {
        const owner = frames.findLast((candidate) => candidate.declaration !== undefined);
        if (owner) {
          owner.read = true;
        }
      }
      index += binding.length;
      continue;
    }

    index++;
  }

  for (const frame of frames) {
    close(frame);
  }

  return unread;
}

/**
 * Blank out Glint's `const __glintY__ =` declarations that nothing reads,
 * keeping every offset unchanged.
 *
 * Under `noUnusedLocals`, TypeScript reports TS6133 on an unread binding. In
 * an `@glint-expect-error` area that diagnostic counts as the directive's
 * use, so an unused directive goes unreported (Glint itself only counts
 * diagnostics on mapped template nodes). The diagnostic directives cannot
 * exclude it: splitting an Expect range around the binding makes TypeScript
 * judge each fragment separately, and the error-free fragment reports the
 * directive unused. Replacing the declaration keyword and name with spaces
 * leaves the initializer as an expression statement, so TypeScript never
 * produces the diagnostic.
 *
 * @param {TransformedModule} transformedModule
 *   The module produced by Glint's `rewriteModule`.
 * @returns {string}
 *   The transformed text with unread declarations blanked.
 */
export function blankUnreadElementBindings(transformedModule) {
  const text = transformedModule.transformedContents;
  if (!text.includes(declaration)) {
    return text;
  }

  /** @type {number[]} */
  const unread = [];
  let virtualOffset = 0;
  for (const span of transformedModule.correlatedSpans) {
    const spanStart = virtualOffset;
    virtualOffset += span.transformedSource.length;
    if (span.glimmerAstMapping) {
      unread.push(...findUnreadDeclarations(text, spanStart, virtualOffset));
    }
  }

  if (unread.length === 0) {
    return text;
  }

  unread.sort((a, b) => a - b);
  const blank = ' '.repeat(declaration.length);
  let result = '';
  let cursor = 0;
  for (const offset of unread) {
    result += text.slice(cursor, offset) + blank;
    cursor = offset + declaration.length;
  }

  return result + text.slice(cursor);
}
