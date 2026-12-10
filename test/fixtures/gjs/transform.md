## Text

```js
/// <reference types="ember-source/types" />
/// <reference types="@glint/ember-tsc/types" />
const numbers = [1, 2, 3];

export default (/** @type {typeof import("@glint/ember-tsc/-private/dsl")} */ ({})).templateExpression((__glintRef__, /** @type {typeof import("@glint/ember-tsc/-private/dsl")} */ __glintDSL__) => {
{
const __glintY__ = __glintDSL__.emitComponent(__glintDSL__.resolve(__glintDSL__.Globals.each)(numbers));
{
const [value] = __glintY__.blockParams["default"];
{
__glintDSL__.noop(__glintDSL__.elementTypes.span);
__glintDSL__.noop(__glintDSL__.elementTypes["span"]);
__glintDSL__.emitElement("span");
__glintDSL__.emitContent(__glintDSL__.resolveOrReturn(value)());
}
}
__glintDSL__.Globals.each;
}
__glintRef__; __glintDSL__;
})

```

## Mappings

- verbatim [94, 122) -> [0, 28) features=all "const numbers = [1, 2, 3];\n\n"
- atom [122, 163) -> [28, 28) features=0 "export default (/** @type {typeof import(" <- ""
- atom [163, 194) -> [38, 38) features=727039 "\"@glint/ember-tsc/-private/dsl\"" <- ""
- atom [194, 321) -> [28, 28) features=0 ")} */ ({})).templateExpression((__glintRef__, /** @type {typeof import(\"@glint… <- ""
- atom [321, 369) -> [41, 41) features=0 "{\nconst __glintY__ = __glintDSL__.emitComponent(" <- ""
- atom [369, 390) -> [44, 48) features=0 "__glintDSL__.resolve(" <- "each"
- atom [390, 411) -> [44, 48) features=0 "__glintDSL__.Globals." <- "each"
- verbatim [411, 415) -> [44, 48) features=727039 "each"
- atom [415, 416) -> [44, 48) features=0 ")" <- "each"
- atom [416, 417) -> [41, 41) features=0 "(" <- ""
- verbatim [417, 424) -> [49, 56) features=727039 "numbers"
- atom [424, 425) -> [41, 41) features=0 ")" <- ""
- atom [425, 437) -> [41, 41) features=0 ");\n{\nconst [" <- ""
- verbatim [437, 442) -> [61, 66) features=727039 "value"
- atom [442, 481) -> [41, 41) features=0 "] = __glintY__.blockParams[\"default\"];\n" <- ""
- atom [481, 527) -> [74, 74) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [527, 531) -> [75, 79) features=529411 "span"
- atom [531, 579) -> [74, 74) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [579, 583) -> [75, 79) features=66552 "span"
- atom [583, 622) -> [74, 74) features=0 "\"]);\n__glintDSL__.emitElement(\"span\");\n" <- ""
- atom [622, 647) -> [80, 80) features=0 "__glintDSL__.emitContent(" <- ""
- atom [647, 676) -> [82, 87) features=0 "__glintDSL__.resolveOrReturn(" <- "value"
- verbatim [676, 681) -> [82, 87) features=727039 "value"
- atom [681, 682) -> [82, 87) features=0 ")" <- "value"
- atom [682, 684) -> [80, 80) features=0 "()" <- ""
- atom [684, 685) -> [80, 80) features=0 ")" <- ""
- atom [685, 689) -> [74, 74) features=0 ";\n}\n" <- ""
- atom [689, 712) -> [41, 41) features=0 "}\n__glintDSL__.Globals." <- ""
- verbatim [712, 716) -> [102, 106) features=727039 "each"
- atom [716, 719) -> [41, 41) features=0 ";\n}" <- ""
- atom [719, 720) -> [38, 38) features=0 "\n" <- ""
- atom [720, 750) -> [28, 28) features=0 "__glintRef__; __glintDSL__;\n})" <- ""
- verbatim [750, 751) -> [120, 121) features=all "\n"

## Diagnostic directives

- ignore [75, 79) "span" over [527, 531) "span"
- ignore [75, 79) "span" over [579, 583) "span"

## Diagnostics

