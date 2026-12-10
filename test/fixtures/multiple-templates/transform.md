## Text

```ts
/// <reference types="ember-source/types" />
/// <reference types="@glint/ember-tsc/types" />
import type { TOC } from '@ember/component/template-only';

export const First: TOC<{ Args: { value: string } }> = ({} as typeof import("@glint/ember-tsc/-private/dsl")).templateExpression((__glintRef__, __glintDSL__: typeof import("@glint/ember-tsc/-private/dsl")) => {
{
__glintDSL__.noop(__glintDSL__.elementTypes.b);
__glintDSL__.noop(__glintDSL__.elementTypes["b"]);
__glintDSL__.emitElement("b");
__glintDSL__.emitContent(__glintDSL__.resolveOrReturn(__glintRef__.args.value)());
}
__glintRef__; __glintDSL__;
});

export const Second: TOC<{ Args: { count: number } }> = ({} as typeof import("@glint/ember-tsc/-private/dsl")).templateExpression((__glintRef__, __glintDSL__: typeof import("@glint/ember-tsc/-private/dsl")) => {
{
__glintDSL__.noop(__glintDSL__.elementTypes.i);
__glintDSL__.noop(__glintDSL__.elementTypes["i"]);
__glintDSL__.emitElement("i");
__glintDSL__.emitContent(__glintDSL__.resolveOrReturn(__glintRef__.args.count)());
}
__glintRef__; __glintDSL__;
});

```

## Mappings

- verbatim [94, 209) -> [0, 115) features=all "import type { TOC } from '@ember/component/template-only';\n\nexport const Firs…
- atom [209, 230) -> [115, 115) features=0 "({} as typeof import(" <- ""
- atom [230, 261) -> [125, 125) features=727039 "\"@glint/ember-tsc/-private/dsl\"" <- ""
- atom [261, 365) -> [115, 115) features=0 ")).templateExpression((__glintRef__, __glintDSL__: typeof import(\"@glint/ember… <- ""
- atom [365, 411) -> [128, 128) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [411, 412) -> [129, 130) features=529411 "b"
- atom [412, 460) -> [128, 128) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [460, 461) -> [129, 130) features=66552 "b"
- atom [461, 497) -> [128, 128) features=0 "\"]);\n__glintDSL__.emitElement(\"b\");\n" <- ""
- atom [497, 522) -> [131, 131) features=0 "__glintDSL__.emitContent(" <- ""
- atom [522, 551) -> [133, 133) features=0 "__glintDSL__.resolveOrReturn(" <- ""
- atom [551, 569) -> [133, 133) features=0 "__glintRef__.args." <- ""
- verbatim [569, 574) -> [134, 139) features=727039 "value"
- atom [574, 575) -> [133, 133) features=0 ")" <- ""
- atom [575, 577) -> [131, 131) features=0 "()" <- ""
- atom [577, 578) -> [131, 131) features=0 ")" <- ""
- atom [578, 582) -> [128, 128) features=0 ";\n}\n" <- ""
- atom [582, 612) -> [115, 115) features=0 "__glintRef__; __glintDSL__;\n})" <- ""
- verbatim [612, 671) -> [157, 216) features=all ";\n\nexport const Second: TOC<{ Args: { count: number } }> = "
- atom [671, 692) -> [216, 216) features=0 "({} as typeof import(" <- ""
- atom [692, 723) -> [226, 226) features=727039 "\"@glint/ember-tsc/-private/dsl\"" <- ""
- atom [723, 827) -> [216, 216) features=0 ")).templateExpression((__glintRef__, __glintDSL__: typeof import(\"@glint/ember… <- ""
- atom [827, 873) -> [229, 229) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [873, 874) -> [230, 231) features=529411 "i"
- atom [874, 922) -> [229, 229) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [922, 923) -> [230, 231) features=66552 "i"
- atom [923, 959) -> [229, 229) features=0 "\"]);\n__glintDSL__.emitElement(\"i\");\n" <- ""
- atom [959, 984) -> [232, 232) features=0 "__glintDSL__.emitContent(" <- ""
- atom [984, 1013) -> [234, 234) features=0 "__glintDSL__.resolveOrReturn(" <- ""
- atom [1013, 1031) -> [234, 234) features=0 "__glintRef__.args." <- ""
- verbatim [1031, 1036) -> [235, 240) features=727039 "count"
- atom [1036, 1037) -> [234, 234) features=0 ")" <- ""
- atom [1037, 1039) -> [232, 232) features=0 "()" <- ""
- atom [1039, 1040) -> [232, 232) features=0 ")" <- ""
- atom [1040, 1044) -> [229, 229) features=0 ";\n}\n" <- ""
- atom [1044, 1074) -> [216, 216) features=0 "__glintRef__; __glintDSL__;\n})" <- ""
- verbatim [1074, 1076) -> [258, 260) features=all ";\n"

## Diagnostic directives

- ignore [129, 130) "b" over [411, 412) "b"
- ignore [129, 130) "b" over [460, 461) "b"
- ignore [230, 231) "i" over [873, 874) "i"
- ignore [230, 231) "i" over [922, 923) "i"

## Diagnostics

