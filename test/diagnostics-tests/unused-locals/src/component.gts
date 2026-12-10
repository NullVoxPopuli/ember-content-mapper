import type { TOC } from '@ember/component/template-only';

const Inner: TOC<{ Args: { a: number } }> = <template>{{@a}}</template>;

// A component with only `@args` leaves its binding unread.
export const Outer = <template>
  {{! @glint-expect-error: nothing errors here }}
  <Inner @a={{1}} />
</template>;
