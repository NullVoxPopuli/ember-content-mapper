import Component from '@glimmer/component';

// The inner element's binding sits in the middle of the directive's area.
export class Nested extends Component {
  <template>
    {{! @glint-expect-error: nothing errors here }}
    <div><span></span><p></p></div>
  </template>
}
