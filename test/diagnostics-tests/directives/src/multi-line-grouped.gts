// Glint emits a node's parts grouped by kind, not in source order. The
// directive covers its next line and no later line, wherever Glint emits
// them. A `*Hidden` error must be suppressed; a `*Later` error must be
// reported.
import Component from '@glimmer/component';
import type { ComponentLike } from '@glint/template';

declare const Child: ComponentLike<{
  Args: { a: string; b?: string };
  Blocks: { default: [] };
  Element: HTMLDivElement;
}>;
declare const NoBlocks: ComponentLike<{ Args: { a: string } }>;
declare const value: { known: string };

export class Tags extends Component {
  <template>
    {{! @glint-expect-error: the next line is valid; arguments are emitted before attributes }}
    <Child class="ok"
      @a={{value.argLater}}
    />
    {{! @glint-expect-error: the next line is valid; the tag's code follows the later lines }}
    <Child
      data-test-child
      @a={{value.argLater2}}
      @b={{value.argLater3}}
    >
      text
    </Child>
    {{! @glint-expect-error: the block check (TS7053 under TypeScript 7 only) follows the later line }}
    <NoBlocks
      @a="ok"
    >
      text
    </NoBlocks>
  </template>
}

export class Yields extends Component<{ Blocks: { filter: [] } }> {
  <template>
    {{! @glint-expect-error: to= is emitted before the next line's argument }}
    {{yield
      (hash a=1)
      to="filter"
    }}
  </template>
}
