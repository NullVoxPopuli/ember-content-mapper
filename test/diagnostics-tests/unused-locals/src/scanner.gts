import type { TOC } from '@ember/component/template-only';

const Card: TOC<{
  Element: HTMLDivElement;
  Args: { label: string };
  Blocks: { head: [title: string]; default: [] };
}> = <template>
  <div ...attributes>{{@label}}{{yield "t" to="head"}}{{yield}}</div>
</template>;

const items = ['a', 'b'];

// Quotes, braces, comment markers and the binding name in template text,
// attribute values and arguments must not open scopes, close them or count as
// reads. The last `<Card>` passes only an argument, so its binding is unread,
// and the string argument shares the binding's declaration line: a read
// counted inside it would keep the binding and use the directive.
export const Scanner = <template>
  <p title="it's &quot;a&quot; ` { } // /* */ __glintY__">it's "a" ` { } // /* */ __glintY__</p>
  <Card @label="} { // /* ' ` __glintY__" title={{"it's } { // */ __glintY__"}}>
    <:head as |title|><span>{{title}}</span></:head>
    <:default><b></b></:default>
  </Card>
  {{#each items as |item|}}
    <li><i>{{item}}</i></li>
  {{/each}}
  <em></em>
  {{! @glint-expect-error: nothing errors here }}
  <Card @label="__glintY__ it's ` } { // /* */" />
</template>;
