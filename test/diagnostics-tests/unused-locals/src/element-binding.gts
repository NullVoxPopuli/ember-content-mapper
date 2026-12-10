import Component from '@glimmer/component';

export class Foo extends Component {
  <template>
    <div></div>
    {{! @glint-expect-error }}
    <span>ok</span>
    <div></div>
  </template>
}
