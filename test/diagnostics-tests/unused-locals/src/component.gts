import type { TOC } from '@ember/component/template-only';

const Inner: TOC<{ Args: { a: number } }> = <template>{{@a}}</template>;

// Nothing reads the binding of a component with only `@args`.
export const Outer = <template>
  {{! @glint-expect-error: nothing errors here }}
  <Inner @a={{1}} />
</template>;
