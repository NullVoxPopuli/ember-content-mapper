import type { TOC } from '@ember/component/template-only';
import { on } from '@ember/modifier';

const List: TOC<{ Blocks: { default: [item: string] } }> = <template>{{yield "a"}}</template>;

const noop = () => {};

// Generated code reads each binding below, so Glint must keep its declaration:
// a missing declaration would surface as TS2304 "Cannot find name '__glintY__'".
export const Reads = <template>
  {{! @glint-expect-error: nothing errors here }}
  <div class="a"></div>
  {{! @glint-expect-error: nothing errors here }}
  <button type="button" {{on "click" noop}}></button>
  {{! @glint-expect-error: nothing errors here }}
  <List as |item|><span>{{item}}</span></List>
</template>;
