// An ignore directive before a multi-line node covers only its next line, as
// Glint's does. A `*Hidden` error must be suppressed; a `*Later` error must be
// reported.
import type { ComponentLike } from '@glint/template';

declare const Child: ComponentLike<{ Args: { a: string }; Blocks: { default: [string] } }>;
declare const value: { known: string };

<template>
  {{! @glint-ignore: bad argument and attribute on the next line }}
  <Child @a={{1}} class={{value.p1Hidden}} as |item|>
    {{value.p1Later}}{{item.p1LaterParam}}
  </Child>
  {{! @glint-ignore: attribute and modifier on the next line }}
  <div class={{value.p2Hidden}} {{value.p2HiddenModifier}}>
    {{value.p2Later}}
  </div>
  {{! @glint-ignore: the block's params on the next line }}
  {{#each value.p3Hidden as |item|}}
    {{value.p3Later}}
  {{else}}
    {{value.p3LaterElse}}
  {{/each}}
  {{! @glint-ignore: a missing argument on the next line }}
  <Child>
    {{value.p4Later}}
  </Child>
  <div
    {{! @glint-ignore: inside a multi-line opening tag }}
    class={{value.p5Hidden}}
    title={{value.p5Later}}
  ></div>
  {{! @glint-ignore: a mustache whose argument is on a later line }}
  {{if value.p6Hidden
    value.p6Later
  }}
  {{! @glint-ignore: a nested ignore hides its own next line }}
  <Child @a={{1}}>
    {{! @glint-ignore }}
    {{value.p7Hidden}}
    {{value.p7Later}}
  </Child>
  {{! @glint-ignore: a nested expect-error is used, or reported unused }}
  <Child @a={{1}}>
    {{! @glint-expect-error }}
    {{value.p8Hidden}}
    {{! @glint-expect-error: the next line is valid }}
    {{value.known}}
  </Child>
  {{! @glint-expect-error: a nested ignore inside an expect-error area }}
  <Child @a={{1}}>
    {{! @glint-ignore }}
    {{value.p9Hidden}}
    {{value.p9Later}}
  </Child>
</template>
