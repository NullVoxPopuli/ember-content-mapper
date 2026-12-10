import type { TOC } from '@ember/component/template-only';

const id = (s: string) => s;

const Card: TOC<{ Args: { title: string }; Blocks: { default: [number] } }> = <template>
  {{yield 1}}
</template>;

const Outer: TOC<{ Blocks: { default: [number] } }> = <template>
  {{yield 1}}
</template>;

const Inner: TOC<{ Args: { title: string }; Blocks: { default: [string] } }> = <template>
  {{yield "s"}}
</template>;

// Glint emits an attribute value with a mustache as a template literal, so a
// backtick in a string inside the substitution must not end the literal.
export const Attribute = <template>
  <div class="a {{id "`"}} b"></div>
  <span></span>
  {{! @glint-expect-error: nothing errors here }}
  <em></em>
  <b></b>
</template>;

// The literal is in the declaration statement: the block params read the
// binding after it.
export const Argument = <template>
  <Card @title="a {{id "`"}}" as |n|>{{n}}</Card>
</template>;

// The inner block params must resolve to Inner's binding, not Outer's.
export const Nested = <template>
  <Outer as |n|>
    {{n}}
    <Inner @title="a {{id "`"}}" as |s|>
      {{! @glint-expect-error: a string has no toFixed }}
      {{s.toFixed}}
    </Inner>
  </Outer>
</template>;
