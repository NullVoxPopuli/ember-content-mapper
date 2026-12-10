## Text

```ts
/// <reference types="ember-source/types" />
/// <reference types="@glint/ember-tsc/types" />
import { concat, uniqueId } from '@ember/helper';

import Component from '@glimmer/component';

export default class Foo extends Component {
	static { ({} as typeof import("@glint/ember-tsc/-private/dsl")).templateForBackingValue(this, function(__glintRef__, __glintDSL__: typeof import("@glint/ember-tsc/-private/dsl")) {
{
const __glintY__ = __glintDSL__.emitComponent(__glintDSL__.resolve(__glintDSL__.Globals.let)(__glintDSL__.resolve(concat)("team-permissions-", __glintDSL__.resolve(uniqueId)())));
{
const [groupId] = __glintY__.blockParams["default"];
{
__glintDSL__.noop(__glintDSL__.elementTypes.div);
__glintDSL__.noop(__glintDSL__.elementTypes["div"]);
const __glintY__ = __glintDSL__.emitElement("div");
__glintDSL__.applySplattributes(__glintRef__.element, __glintY__.element);
__glintDSL__.applyTagAttributes(__glintY__, {
"aria-labelledby": __glintDSL__.resolveOrReturn(groupId)(),
});
{
__glintDSL__.noop(__glintDSL__.elementTypes.div);
__glintDSL__.noop(__glintDSL__.elementTypes["div"]);
__glintDSL__.emitElement("div");
{
__glintDSL__.noop(__glintDSL__.elementTypes.div);
__glintDSL__.noop(__glintDSL__.elementTypes["div"]);
const __glintY__ = __glintDSL__.emitElement("div");
__glintDSL__.applyTagAttributes(__glintY__, {
id: __glintDSL__.resolveOrReturn(groupId)(),
});
}
if (!(__glintRef__.args.isReadOnly)) {
}
}
{
__glintDSL__.noop(__glintDSL__.elementTypes.div);
__glintDSL__.noop(__glintDSL__.elementTypes["div"]);
__glintDSL__.emitElement("div");
{
__glintDSL__.noop(__glintDSL__.elementTypes.div);
__glintDSL__.noop(__glintDSL__.elementTypes["div"]);
__glintDSL__.emitElement("div");
{
const __glintY__ = __glintDSL__.emitComponent(__glintDSL__.resolve(__glintDSL__.Globals.each)(__glintRef__.args.items));
{
const [allowedTeam] = __glintY__.blockParams["default"];
{
__glintDSL__.noop(__glintDSL__.elementTypes.div);
__glintDSL__.noop(__glintDSL__.elementTypes["div"]);
__glintDSL__.emitElement("div");
{
__glintDSL__.noop(__glintDSL__.elementTypes.div);
__glintDSL__.noop(__glintDSL__.elementTypes["div"]);
__glintDSL__.emitElement("div");
{
__glintDSL__.noop(__glintDSL__.elementTypes.div);
__glintDSL__.noop(__glintDSL__.elementTypes["div"]);
const __glintY__ = __glintDSL__.emitElement("div");
__glintDSL__.applyTagAttributes(__glintY__, {
"data-x": __glintDSL__.resolveOrReturn(allowedTeam?.id)(),
});
}
if (!(__glintRef__.args.isReadOnly)) {
}
}
}
if (__glintRef__.args.isReadOnly) {
}
}
__glintDSL__.Globals.each;
}
}
}
}
}
__glintDSL__.Globals.let;
}
__glintRef__; __glintDSL__;
}) }
}

```

## Mappings

- verbatim [94, 236) -> [0, 142) features=all "import { concat, uniqueId } from '@ember/helper';\n\nimport Component from '@gl…
- atom [236, 266) -> [142, 142) features=0 "static { ({} as typeof import(" <- ""
- atom [266, 297) -> [152, 152) features=727039 "\"@glint/ember-tsc/-private/dsl\"" <- ""
- atom [297, 417) -> [142, 142) features=0 ")).templateForBackingValue(this, function(__glintRef__, __glintDSL__: typeof im… <- ""
- atom [417, 465) -> [155, 155) features=0 "{\nconst __glintY__ = __glintDSL__.emitComponent(" <- ""
- atom [465, 486) -> [158, 161) features=0 "__glintDSL__.resolve(" <- "let"
- atom [486, 507) -> [158, 161) features=0 "__glintDSL__.Globals." <- "let"
- verbatim [507, 510) -> [158, 161) features=727039 "let"
- atom [510, 511) -> [158, 161) features=0 ")" <- "let"
- atom [511, 512) -> [155, 155) features=0 "(" <- ""
- atom [512, 533) -> [163, 169) features=0 "__glintDSL__.resolve(" <- "concat"
- verbatim [533, 539) -> [163, 169) features=727039 "concat"
- atom [539, 540) -> [163, 169) features=0 ")" <- "concat"
- atom [540, 541) -> [162, 162) features=0 "(" <- ""
- verbatim [541, 560) -> [170, 189) features=727039 "\"team-permissions-\""
- atom [560, 562) -> [162, 162) features=0 ", " <- ""
- atom [562, 583) -> [191, 199) features=0 "__glintDSL__.resolve(" <- "uniqueId"
- verbatim [583, 591) -> [191, 199) features=727039 "uniqueId"
- atom [591, 592) -> [191, 199) features=0 ")" <- "uniqueId"
- atom [592, 594) -> [190, 190) features=0 "()" <- ""
- atom [594, 595) -> [162, 162) features=0 ")" <- ""
- atom [595, 596) -> [155, 155) features=0 ")" <- ""
- atom [596, 608) -> [155, 155) features=0 ");\n{\nconst [" <- ""
- verbatim [608, 615) -> [206, 213) features=727039 "groupId"
- atom [615, 654) -> [155, 155) features=0 "] = __glintY__.blockParams[\"default\"];\n" <- ""
- atom [654, 700) -> [220, 220) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [700, 703) -> [221, 224) features=529411 "div"
- atom [703, 751) -> [220, 220) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [751, 754) -> [221, 224) features=66552 "div"
- atom [754, 811) -> [220, 220) features=0 "\"]);\nconst __glintY__ = __glintDSL__.emitElement(\"div\");\n" <- ""
- atom [811, 843) -> [253, 266) features=0 "__glintDSL__.applySplattributes(" <- "...attributes"
- atom [843, 863) -> [253, 266) features=727039 "__glintRef__.element" <- "...attributes"
- atom [863, 865) -> [253, 266) features=0 ", " <- "...attributes"
- atom [865, 883) -> [253, 266) features=727039 "__glintY__.element" <- "...attributes"
- atom [883, 885) -> [253, 266) features=0 ");" <- "...attributes"
- atom [885, 886) -> [220, 220) features=0 "\n" <- ""
- atom [886, 918) -> [224, 224) features=0 "__glintDSL__.applyTagAttributes(" <- ""
- atom [918, 928) -> [225, 225) features=0 "__glintY__" <- ""
- atom [928, 932) -> [224, 224) features=0 ", {\n" <- ""
- atom [932, 933) -> [225, 225) features=0 "\"" <- ""
- verbatim [933, 948) -> [225, 240) features=727039 "aria-labelledby"
- atom [948, 951) -> [225, 225) features=0 "\": " <- ""
- atom [951, 980) -> [243, 250) features=0 "__glintDSL__.resolveOrReturn(" <- "groupId"
- verbatim [980, 987) -> [243, 250) features=727039 "groupId"
- atom [987, 988) -> [243, 250) features=0 ")" <- "groupId"
- atom [988, 990) -> [241, 241) features=0 "()" <- ""
- atom [990, 992) -> [225, 225) features=0 ",\n" <- ""
- atom [992, 996) -> [224, 224) features=0 "});\n" <- ""
- atom [996, 1042) -> [272, 272) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [1042, 1045) -> [273, 276) features=529411 "div"
- atom [1045, 1093) -> [272, 272) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [1093, 1096) -> [273, 276) features=66552 "div"
- atom [1096, 1134) -> [272, 272) features=0 "\"]);\n__glintDSL__.emitElement(\"div\");\n" <- ""
- atom [1134, 1180) -> [283, 283) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [1180, 1183) -> [284, 287) features=529411 "div"
- atom [1183, 1231) -> [283, 283) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [1231, 1234) -> [284, 287) features=66552 "div"
- atom [1234, 1291) -> [283, 283) features=0 "\"]);\nconst __glintY__ = __glintDSL__.emitElement(\"div\");\n" <- ""
- atom [1291, 1323) -> [287, 287) features=0 "__glintDSL__.applyTagAttributes(" <- ""
- atom [1323, 1333) -> [288, 288) features=0 "__glintY__" <- ""
- atom [1333, 1337) -> [287, 287) features=0 ", {\n" <- ""
- verbatim [1337, 1339) -> [288, 290) features=727039 "id"
- atom [1339, 1341) -> [288, 288) features=0 ": " <- ""
- atom [1341, 1370) -> [293, 300) features=0 "__glintDSL__.resolveOrReturn(" <- "groupId"
- verbatim [1370, 1377) -> [293, 300) features=727039 "groupId"
- atom [1377, 1378) -> [293, 300) features=0 ")" <- "groupId"
- atom [1378, 1380) -> [291, 291) features=0 "()" <- ""
- atom [1380, 1382) -> [288, 288) features=0 ",\n" <- ""
- atom [1382, 1386) -> [287, 287) features=0 "});\n" <- ""
- atom [1386, 1388) -> [283, 283) features=0 "}\n" <- ""
- atom [1388, 1394) -> [321, 321) features=0 "if (!(" <- ""
- atom [1394, 1412) -> [331, 331) features=0 "__glintRef__.args." <- ""
- verbatim [1412, 1422) -> [332, 342) features=727039 "isReadOnly"
- atom [1422, 1429) -> [321, 321) features=0 ")) {\n}\n" <- ""
- atom [1429, 1431) -> [272, 272) features=0 "}\n" <- ""
- atom [1431, 1477) -> [377, 377) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [1477, 1480) -> [378, 381) features=529411 "div"
- atom [1480, 1528) -> [377, 377) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [1528, 1531) -> [378, 381) features=66552 "div"
- atom [1531, 1569) -> [377, 377) features=0 "\"]);\n__glintDSL__.emitElement(\"div\");\n" <- ""
- atom [1569, 1615) -> [388, 388) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [1615, 1618) -> [389, 392) features=529411 "div"
- atom [1618, 1666) -> [388, 388) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [1666, 1669) -> [389, 392) features=66552 "div"
- atom [1669, 1707) -> [388, 388) features=0 "\"]);\n__glintDSL__.emitElement(\"div\");\n" <- ""
- atom [1707, 1755) -> [400, 400) features=0 "{\nconst __glintY__ = __glintDSL__.emitComponent(" <- ""
- atom [1755, 1776) -> [403, 407) features=0 "__glintDSL__.resolve(" <- "each"
- atom [1776, 1797) -> [403, 407) features=0 "__glintDSL__.Globals." <- "each"
- verbatim [1797, 1801) -> [403, 407) features=727039 "each"
- atom [1801, 1802) -> [403, 407) features=0 ")" <- "each"
- atom [1802, 1803) -> [400, 400) features=0 "(" <- ""
- atom [1803, 1821) -> [408, 408) features=0 "__glintRef__.args." <- ""
- verbatim [1821, 1826) -> [409, 414) features=727039 "items"
- atom [1826, 1827) -> [400, 400) features=0 ")" <- ""
- atom [1827, 1839) -> [400, 400) features=0 ");\n{\nconst [" <- ""
- verbatim [1839, 1850) -> [419, 430) features=727039 "allowedTeam"
- atom [1850, 1889) -> [400, 400) features=0 "] = __glintY__.blockParams[\"default\"];\n" <- ""
- atom [1889, 1935) -> [441, 441) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [1935, 1938) -> [442, 445) features=529411 "div"
- atom [1938, 1986) -> [441, 441) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [1986, 1989) -> [442, 445) features=66552 "div"
- atom [1989, 2027) -> [441, 441) features=0 "\"]);\n__glintDSL__.emitElement(\"div\");\n" <- ""
- atom [2027, 2073) -> [455, 455) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [2073, 2076) -> [456, 459) features=529411 "div"
- atom [2076, 2124) -> [455, 455) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [2124, 2127) -> [456, 459) features=66552 "div"
- atom [2127, 2165) -> [455, 455) features=0 "\"]);\n__glintDSL__.emitElement(\"div\");\n" <- ""
- atom [2165, 2211) -> [470, 470) features=0 "{\n__glintDSL__.noop(__glintDSL__.elementTypes." <- ""
- verbatim [2211, 2214) -> [471, 474) features=529411 "div"
- atom [2214, 2262) -> [470, 470) features=0 ");\n__glintDSL__.noop(__glintDSL__.elementTypes[\"" <- ""
- verbatim [2262, 2265) -> [471, 474) features=66552 "div"
- atom [2265, 2322) -> [470, 470) features=0 "\"]);\nconst __glintY__ = __glintDSL__.emitElement(\"div\");\n" <- ""
- atom [2322, 2354) -> [474, 474) features=0 "__glintDSL__.applyTagAttributes(" <- ""
- atom [2354, 2364) -> [475, 475) features=0 "__glintY__" <- ""
- atom [2364, 2368) -> [474, 474) features=0 ", {\n" <- ""
- atom [2368, 2369) -> [475, 475) features=0 "\"" <- ""
- verbatim [2369, 2375) -> [475, 481) features=727039 "data-x"
- atom [2375, 2378) -> [475, 475) features=0 "\": " <- ""
- atom [2378, 2407) -> [484, 484) features=0 "__glintDSL__.resolveOrReturn(" <- ""
- verbatim [2407, 2418) -> [484, 495) features=727039 "allowedTeam"
- atom [2418, 2420) -> [484, 484) features=0 "?." <- ""
- verbatim [2420, 2422) -> [496, 498) features=727039 "id"
- atom [2422, 2423) -> [484, 484) features=0 ")" <- ""
- atom [2423, 2425) -> [482, 482) features=0 "()" <- ""
- atom [2425, 2427) -> [475, 475) features=0 ",\n" <- ""
- atom [2427, 2431) -> [474, 474) features=0 "});\n" <- ""
- atom [2431, 2433) -> [470, 470) features=0 "}\n" <- ""
- atom [2433, 2439) -> [527, 527) features=0 "if (!(" <- ""
- atom [2439, 2457) -> [537, 537) features=0 "__glintRef__.args." <- ""
- verbatim [2457, 2467) -> [538, 548) features=727039 "isReadOnly"
- atom [2467, 2474) -> [527, 527) features=0 ")) {\n}\n" <- ""
- atom [2474, 2476) -> [455, 455) features=0 "}\n" <- ""
- atom [2476, 2478) -> [441, 441) features=0 "}\n" <- ""
- atom [2478, 2482) -> [608, 608) features=0 "if (" <- ""
- atom [2482, 2500) -> [614, 614) features=0 "__glintRef__.args." <- ""
- verbatim [2500, 2510) -> [615, 625) features=727039 "isReadOnly"
- atom [2510, 2516) -> [608, 608) features=0 ") {\n}\n" <- ""
- atom [2516, 2539) -> [400, 400) features=0 "}\n__glintDSL__.Globals." <- ""
- verbatim [2539, 2543) -> [652, 656) features=727039 "each"
- atom [2543, 2546) -> [400, 400) features=0 ";\n}" <- ""
- atom [2546, 2547) -> [388, 388) features=0 "\n" <- ""
- atom [2547, 2549) -> [388, 388) features=0 "}\n" <- ""
- atom [2549, 2551) -> [377, 377) features=0 "}\n" <- ""
- atom [2551, 2553) -> [220, 220) features=0 "}\n" <- ""
- atom [2553, 2576) -> [155, 155) features=0 "}\n__glintDSL__.Globals." <- ""
- verbatim [2576, 2579) -> [697, 700) features=727039 "let"
- atom [2579, 2582) -> [155, 155) features=0 ";\n}" <- ""
- atom [2582, 2583) -> [152, 152) features=0 "\n" <- ""
- atom [2583, 2615) -> [142, 142) features=0 "__glintRef__; __glintDSL__;\n}) }" <- ""
- verbatim [2615, 2618) -> [715, 718) features=all "\n}\n"

## Diagnostic directives

- ignore [221, 224) "div" over [700, 703) "div"
- ignore [221, 224) "div" over [751, 754) "div"
- ignore [273, 276) "div" over [1042, 1045) "div"
- ignore [273, 276) "div" over [1093, 1096) "div"
- ignore [284, 287) "div" over [1180, 1183) "div"
- ignore [284, 287) "div" over [1231, 1234) "div"
- ignore [378, 381) "div" over [1477, 1480) "div"
- ignore [378, 381) "div" over [1528, 1531) "div"
- ignore [389, 392) "div" over [1615, 1618) "div"
- ignore [389, 392) "div" over [1666, 1669) "div"
- ignore [442, 445) "div" over [1935, 1938) "div"
- ignore [442, 445) "div" over [1986, 1989) "div"
- ignore [456, 459) "div" over [2073, 2076) "div"
- ignore [456, 459) "div" over [2124, 2127) "div"
- ignore [471, 474) "div" over [2211, 2214) "div"
- ignore [471, 474) "div" over [2262, 2265) "div"

## Diagnostics

