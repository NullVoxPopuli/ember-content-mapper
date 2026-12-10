import Component from '@glimmer/component';

// A real error in the area still uses the directive.
export class Used extends Component {
  <template>
    {{! @glint-expect-error: no such property }}
    <span>{{this.missing}}</span>
    {{! @glint-expect-error: no such property }}
    <div><span></span>{{this.missing}}<p></p></div>
  </template>
}
