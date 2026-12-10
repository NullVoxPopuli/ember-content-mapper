## Text

```ts
/// <reference types="ember-source/types" />
/// <reference types="@glint/ember-tsc/types" />
import Component from '@glimmer/component';

export interface GreetingSignature {
  Args: { name: string };
}

export default class Greeting extends Component<GreetingSignature> {
  get loud(): string {
    return this.args.name.toUpperCase();
  }

  static { ({} as typeof import("@glint/ember-tsc/-private/dsl")).templateForBackingValue(this, function(__glintRef__, __glintDSL__: typeof import("@glint/ember-tsc/-private/dsl")) {
{
__glintDSL__.noop(__glintDSL__.elementTypes.p);
__glintDSL__.noop(__glintDSL__.elementTypes["p"]);
__glintDSL__.emitElement("p");
__glintDSL__.emitContent(__glintDSL__.resolveOrReturn(__glintRef__.this.loud)());
}
__glintRef__; __glintDSL__;
}) }
}

```

## Mappings

- verbatim [94, 345) -> [0, 251) features=all "import Component from '@glimmer/component';\n\nexport interface GreetingSignatu…
- atom [345, 375) -> [251, 251) features=0 "static { ({} as typeof import(" <- ""
- atom [375, 406) -> [261, 261) features=727039 "\"@glint/ember-tsc/-private/dsl\"" <- ""
- atom [406, 526) -> [251, 251) features=0 ")).templateForBackingValue(this, function(__glintRef__, __glintDSL__: typeof im… <- ""
- atom [526, 572) -> [266, 266) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [572, 573) -> [267, 268) features=529411 "p"
- atom [573, 621) -> [266, 266) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [621, 622) -> [267, 268) features=66552 "p"
- atom [622, 658) -> [266, 266) features=0 "\"]);\n__glintDSL__.emitElement(\"p\");\n" <- ""
- atom [658, 683) -> [276, 276) features=0 "__glintDSL__.emitContent(" <- ""
- atom [683, 712) -> [278, 278) features=0 "__glintDSL__.resolveOrReturn(" <- ""
- atom [712, 725) -> [278, 278) features=0 "__glintRef__." <- ""
- verbatim [725, 729) -> [278, 282) features=727039 "this"
- atom [729, 730) -> [278, 278) features=0 "." <- ""
- verbatim [730, 734) -> [283, 287) features=727039 "loud"
- atom [734, 735) -> [278, 278) features=0 ")" <- ""
- atom [735, 737) -> [276, 276) features=0 "()" <- ""
- atom [737, 738) -> [276, 276) features=0 ")" <- ""
- atom [738, 740) -> [266, 266) features=0 ";\n" <- ""
- atom [740, 742) -> [266, 266) features=0 "}\n" <- ""
- atom [742, 774) -> [251, 251) features=0 "__glintRef__; __glintDSL__;\n}) }" <- ""
- verbatim [774, 777) -> [308, 311) features=all "\n}\n"

## Diagnostic directives

- ignore [267, 268) "p" over [572, 573) "p"
- ignore [267, 268) "p" over [621, 622) "p"

## Diagnostics

