// An expect-error area whose only error is under a nested @glint-ignore.
// ember-tsc reports the expect-error directive as unused. Here the ignored
// error counts as its use.
declare const value: { known: string };

<template>
  {{! @glint-expect-error }}
  <div>
    {{! @glint-ignore }}
    {{value.bad}}
  </div>
</template>
