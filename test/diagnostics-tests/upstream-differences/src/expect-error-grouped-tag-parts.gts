import type { ComponentLike } from '@glint/template';

declare const Child: ComponentLike<{ Args: { a: string }; Element: HTMLDivElement }>;
declare const value: { known: string };

<template>
  {{! @glint-expect-error }}
  <Child {{value.modifierHidden}}
    @a="ok"
  />
  {{! @glint-expect-error }}
  <div {{value.modifierHidden}}
    class="ok"
  ></div>
  {{! @glint-expect-error }}
  <Child class={{value.attributeHidden}}
    @a="ok"
  />
</template>
