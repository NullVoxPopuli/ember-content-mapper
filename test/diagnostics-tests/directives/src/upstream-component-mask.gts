// Ported from Glint's package-test-core diagnostics.test.ts, test name
// "unknown component reference - error on component does not mask unknownReference".
//
// The directive below covers only the next line, where `Wat` is undefined, so
// it is used. The error on `this.unknownReference` two lines down must still be
// reported. (`@glimmer/component` is a devDependency, so `this` is ComponentA.)
import Component from '@glimmer/component';

export default class ComponentA extends Component {
  <template>
    {{! @glint-expect-error }}
    <Wat>
      {{this.unknownReference}}
    </Wat>
  </template>
}
