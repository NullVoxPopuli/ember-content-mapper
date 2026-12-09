// Edge cases for an expect-error directive before a multi-line node: the
// directive covers every error on its next line, wherever Glint emits that
// line's code, and nothing on later lines. A `p*Hidden` error must be
// suppressed; a `p*Later` error must be reported.
import type { ComponentLike } from '@glint/template';

declare const Child: ComponentLike<{ Args: { a: string }; Blocks: { default: [string] } }>;
declare const value: { known: string };

<template>
  {{! @glint-expect-error: attribute and modifier on the next line }}
  <div class={{value.p1Hidden}} {{value.p1HiddenModifier}}>
    {{value.known}}
  </div>
  {{! @glint-expect-error: argument, attribute and block params on the next line }}
  <Child @a={{value.p2Hidden}} class={{value.p2HiddenAttr}} as |item|>
    {{item}}
  </Child>
  {{! @glint-expect-error: the block's params on the next line }}
  {{#each value.p3Hidden as |item|}}
    {{item}}
  {{/each}}
  {{! @glint-expect-error: a child on the same line as the opening tag }}
  <div>{{value.p4Hidden}}
    {{value.known}}
  </div>
  {{! @glint-expect-error: the next line is valid; content follows the closing tag }}
  <div>
    {{value.p5Later}}
  </div>{{value.p5LaterTrailing}}
  {{! @glint-expect-error: the next line is valid; the error is in the else block }}
  {{#if value.known}}{{value.known}}{{else}}
    {{value.p6Later}}
  {{/if}}
  {{! @glint-expect-error: a mustache whose argument is on a later line }}
  {{if true
    value.p7Later
  }}
  {{! @glint-expect-error: bad argument; the nested directive below is unused }}
  <Child @a={{1}}>
    {{! @glint-expect-error: the next line is valid }}
    {{value.known}}
  </Child>
  {{! @glint-expect-error: bad argument; the nested directive below is used }}
  <Child @a={{1}}>
    {{! @glint-expect-error: the next line has an error }}
    {{value.p9Hidden}}
    {{value.p9Later}}
  </Child>
</template>
