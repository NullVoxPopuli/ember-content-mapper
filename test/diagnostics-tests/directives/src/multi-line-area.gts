import type { ComponentLike } from '@glint/template';

declare const Child: ComponentLike<{ Args: { a: string }; Blocks: { default: [] } }>;
declare const value: { known: string };

<template>
  {{! @glint-expect-error: the next line has a bad arg; the child below is a separate error }}
  <Child @a={{1}}>
    {{value.childOfElement}}
  </Child>
  {{! @glint-expect-error: the next line is valid; the bad arg is on the line after }}
  <Child
    @a={{value.argOnLaterLine}}
  />
  {{! @glint-expect-error: the next line is valid; the only error is in a child }}
  <div>
    {{value.childOfDiv}}
  </div>
  {{! @glint-expect-error: the next line is valid; the only error is in the block body }}
  {{#if true}}
    {{value.childOfBlock}}
  {{/if}}
</template>
