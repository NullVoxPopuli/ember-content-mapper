// A string literal on a later line ends the expect-error area, as other code
// does. Only `{{yield}}`'s `to=` is an exception.
declare const takesNum: (a: number, b: number) => number;
declare const value: { known: string };

<template>
  {{! @glint-expect-error: bad path on the next line; bad string on a later line }}
  {{takesNum value.hidden
    "later"
  }}
  {{! @glint-expect-error: the next line is valid; the bad string is on a later line }}
  {{takesNum
    "laterOnly"
    2
  }}
  {{! @glint-expect-error: the bad string is in a subexpression on a later line }}
  {{takesNum (takesNum 1
    "laterInSubexpression") 2}}
</template>
