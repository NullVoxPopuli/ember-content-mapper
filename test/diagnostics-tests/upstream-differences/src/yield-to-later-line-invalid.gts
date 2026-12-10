// Glint emits `to=` before `{{yield}}`'s positional arguments, so a
// later-line `to=` does not end the area, and the next line's code stays
// covered. The cost: an invalid
// block name on that later line is hidden and counts as the directive's use.
// ember-tsc reports TS2345 at "bogus" and the directive as unused.
import Component from '@glimmer/component';

export class Yielder extends Component<{ Blocks: { filter: [] } }> {
  <template>
    {{! @glint-expect-error }}
    {{yield
      1
      to="bogus"
    }}
  </template>
}
