## Text

```ts
/// <reference types="ember-source/types" />
/// <reference types="@glint/ember-tsc/types" />
const name = 'world';

export default ({} as typeof import("@glint/ember-tsc/-private/dsl")).templateExpression((__glintRef__, __glintDSL__: typeof import("@glint/ember-tsc/-private/dsl")) => {
{
__glintDSL__.noop(__glintDSL__.elementTypes.h1);
__glintDSL__.noop(__glintDSL__.elementTypes["h1"]);
__glintDSL__.emitElement("h1");
__glintDSL__.emitContent(__glintDSL__.resolveOrReturn(name)());
}
__glintRef__; __glintDSL__;
})

```

## Mappings

- verbatim [94, 117) -> [0, 23) features=all "const name = 'world';\n\n"
- atom [117, 153) -> [23, 23) features=0 "export default ({} as typeof import(" <- ""
- atom [153, 184) -> [33, 33) features=727039 "\"@glint/ember-tsc/-private/dsl\"" <- ""
- atom [184, 288) -> [23, 23) features=0 ")).templateExpression((__glintRef__, __glintDSL__: typeof import(\"@glint/ember… <- ""
- atom [288, 334) -> [36, 36) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [334, 336) -> [37, 39) features=529411 "h1"
- atom [336, 384) -> [36, 36) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [384, 386) -> [37, 39) features=66552 "h1"
- atom [386, 423) -> [36, 36) features=0 "\"]);\n__glintDSL__.emitElement(\"h1\");\n" <- ""
- atom [423, 448) -> [47, 47) features=0 "__glintDSL__.emitContent(" <- ""
- atom [448, 477) -> [49, 53) features=0 "__glintDSL__.resolveOrReturn(" <- "name"
- verbatim [477, 481) -> [49, 53) features=727039 "name"
- atom [481, 482) -> [49, 53) features=0 ")" <- "name"
- atom [482, 484) -> [47, 47) features=0 "()" <- ""
- atom [484, 485) -> [47, 47) features=0 ")" <- ""
- atom [485, 487) -> [36, 36) features=0 ";\n" <- ""
- atom [487, 489) -> [36, 36) features=0 "}\n" <- ""
- atom [489, 519) -> [23, 23) features=0 "__glintRef__; __glintDSL__;\n})" <- ""
- verbatim [519, 520) -> [73, 74) features=all "\n"

## Diagnostic directives

- ignore [37, 39) "h1" over [334, 336) "h1"
- ignore [37, 39) "h1" over [384, 386) "h1"

## Diagnostics

