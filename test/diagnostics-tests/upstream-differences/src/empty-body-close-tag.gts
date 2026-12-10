import type { ComponentLike } from '@glint/template';

declare const NoBlocks: ComponentLike<{ Args: { x: number } }>;

export const SelfClosed = <template><NoBlocks @x={{1}} /></template>;

export const ExplicitlyClosed = <template><NoBlocks @x={{1}}></NoBlocks></template>;

export const WithBody = <template>
  <NoBlocks @x={{1}}>
    hi
  </NoBlocks>
</template>;

export const WithBlockParams = <template>
  <NoBlocks @x={{1}} as |y|>
    {{y}}
  </NoBlocks>
</template>;
