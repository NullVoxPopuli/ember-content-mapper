// Expect-error directives inside a multi-line opening tag: each covers only
// the argument, attribute or modifier on its next line. A `*Hidden` error must
// be suppressed; a `*Later` error must be reported.
import type { ComponentLike } from '@glint/template';

declare const Child: ComponentLike<{ Args: { a: string; b: string }; Blocks: { default: [string] } }>;
declare const value: { known: string };

<template>
  <Child
    {{! @glint-expect-error: bad argument on the next line }}
    @a={{1}}
    @b={{value.argLater}}
  />
  <div
    {{! @glint-expect-error: attribute on the next line }}
    class={{value.attrHidden}}
    title={{value.attrLater}}
  ></div>
  <div
    {{! @glint-expect-error: modifier on the next line }}
    {{value.modifierHidden}}
    {{value.modifierLater}}
  ></div>
  <Child
    {{! @glint-expect-error: the next line is valid; the value continues on a later line }}
    @a={{if true
      value.argValueLater}}
    @b="ok"
  />
  <Child
    @a="ok"
    @b="ok"
    {{! @glint-expect-error: the next line is valid; the error is in the block body }}
    as |item|
  >
    {{item.paramsLater}}
  </Child>
</template>
