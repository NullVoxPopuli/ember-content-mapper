// A curried component yielded on a later line. TypeScript 5 and 7 report the
// bad `other` argument at different places: ember-tsc suppresses one error
// under the directive and reports TS2345 at `(component`; TypeScript 7 reports
// both errors on the later line, so the directive is unused.
import Component from '@glimmer/component';

class Cell extends Component<{ Args: { cell: string; other: number } }> {
  <template>{{@cell}}</template>
}

export class Yielder extends Component<{
  Args: { cell: string };
  Blocks: { default: [typeof Cell, string] };
}> {
  <template>
    {{! @glint-expect-error: curried component on a later line }}
    {{yield
      (component Cell cell=@cell other="x")
      @cell
    }}
  </template>
}
