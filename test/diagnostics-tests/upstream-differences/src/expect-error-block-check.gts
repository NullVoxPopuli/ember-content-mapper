// Passing a block to a component without blocks: TypeScript 7 reports TS7053
// in Glint's block check, and TypeScript 5 reports nothing, so ember-tsc
// reports the directive unused. Here the directive suppresses it. The
// multi-line layout matches ember-tsc and is covered in
// directives/src/multi-line-grouped.gts.
import Component from '@glimmer/component';

class NoBlocks extends Component<{ Args: { a: string } }> {
  <template>{{@a}}</template>
}

export class OneLine extends Component {
  <template>
    {{! @glint-expect-error }}
    <NoBlocks @a="x">
      text
    </NoBlocks>
  </template>
}
