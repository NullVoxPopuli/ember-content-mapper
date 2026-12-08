// Ported from Glint's package-test-core diagnostics.test.ts:
// "@glint-expect-error - unknown component reference - error on component does not mask unknownReference"
import Component from '@glimmer/component';

export default class ComponentA extends Component {
  <template>
    {{! @glint-expect-error }}
    <Wat>
      {{this.unknownReference}}
    </Wat>
  </template>
}
