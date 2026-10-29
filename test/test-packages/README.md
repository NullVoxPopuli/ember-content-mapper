# test-packages

Copies of Glint's `test-packages/` at `v1.10.0-@glint/ember-tsc`. The source files are identical to
upstream. Only `package.json` (published versions, the TypeScript 7 nightly, this mapper) and
`tsconfig.json` (the `contentMappers` entry, with the upstream `glint` options as mapper options)
are changed.

The `@glint-expect-error` and `@ts-expect-error` directives in these files are the assertions. A
line without a directive asserts that there is no diagnostic.

`test/typecheck.js` runs `tsc --runExternalCode` on each package and compares the output with
`expected/<package>.txt`. An empty file means that the output is the same as Glint's. Other files
record the known differences below. When a difference is fixed, the test fails until the file is
updated.

Not copied: `package-test-core`, `package-test-template`, `test-utils` (vitest harnesses),
`ts-plugin-test-app` and `ts-template-imports-app-no-config` (editor scenarios), `js-ember-app`
(one empty fixture), `v2-ts-ember-addon` (a build test), and the `__tests__` and `*-fixture`
directories of `ts-extensionless-app` (Glint's CLI harness).

## Known differences

`ts-gts-7-1-app`, `ts-special-forms-app`, and `ts-special-forms-pre-7-1-app` type-check clean.

### Extensionless imports

TypeScript resolves content-mapped files only when the specifier has the extension.
`import Greeting from './Greeting'` reports TS2307. Glint resolves it. This causes both errors in
`ts-extensionless-app` and one in `ts-template-imports-app` (`src/index.gts`).

### `.gjs` files with declaration files

Like Glint, the mapper types `with-declaration.gjs` from `with-declaration.gjs.d.ts`: a sibling
declaration file (either Glint's `x.gjs.d.ts` convention or TypeScript 7's `x.d.gjs.ts`) wins
over transforming the module. The declaration is parsed as a `.ts` module, so anything unbodied
or uninitialized in it must use ambient (`declare`) syntax. Editing only the declaration may not
invalidate TypeScript's cached transform of the sibling until the next full run.

### `ember-source` version per process

Glint's environment resolves `ember-source` from the location of `@glint/ember-tsc`. One mapper
process serves all projects and resolves the `ember-source` of the workspace root (7.x). A
project with `ember-source` 6.x gets the 7.1 transform while its types disagree. In
`ts-template-imports-app`, `{{hash}}` in `Playground.gts` reports "Property 'hash' does not exist
on type 'Keywords & Globals'". The fix is a probe root parameter in Glint's environment.

### Parse errors

`ts-gts-7-1-app/src/globals/array-keyword-preserve-literals.test.gts` has `{{! ... }}` comments
with nested mustaches, which `@glimmer/syntax` cannot parse. Glint's CLI reports nothing and does
not check the template ([typed-ember/glint#1221](https://github.com/typed-ember/glint/issues/1221)).
The mapper reports the parse error. A parse error stops TypeScript's semantic phase for the whole
project, so the file is excluded in `tsconfig.json` and the other 17 files stay checked.

## Differences recorded outside the test packages

[`test/diagnostics-tests/upstream-differences/`](../diagnostics-tests/upstream-differences) holds
one file per known difference that Glint's test packages do not cover. `ember-tsc --noEmit`
reports nothing for the project. The mapper's output is in `expected-output.txt`. When an
upstream fix lands, the test fails until the file is updated.

### Diagnostics that Glint drops

`ember-tsc` drops a diagnostic when TypeScript anchors it on generated text that no Volar
verification mapping covers. Glint's transform documents this in `template-to-typescript.ts`
(see its `wideVerification` comments). The mapper maps every synthesized region back to the
template construct that produced it, so it reports what `ember-tsc` hides. TypeScript 5.9 on the
transformed text reports the same two errors, so the checker version is not the cause. Each is
a limitation of `@glint/template`'s types:

- `empty-body-close-tag.gts`: a component tag with a close tag (`<NoBlocks></NoBlocks>`, a
  body, or `as |x|`) transforms to a default block, `const [x] = __glintY__.blockParams["default"]`,
  and the signature declares no `Blocks`. Glint maps the same access for a named block back to
  the block name, so `<:foo>` reports
  ([typed-ember/glint#1132](https://github.com/typed-ember/glint/issues/1132)). The implicit
  default block has no name in the source, so Glint leaves the access unmapped. The diagnostic is
  real: a component without a default block never renders the body. `<NoBlocks />` transforms to
  no block. Fix: declare `Blocks: { default: [...] }` in the signature, or remove the body, or
  self-close the element if the body is empty.
- `curried-component-content.gts`: `{{component Comp a="hi"}}` in content position produces a
  curried `Invokable`, and `ContentValue` accepts only `ComponentReturn<{}, any>`. Ember renders
  it. Workaround: invoke the curried value, for example `{{#let (component Comp a="hi") as |C|}}<C />{{/let}}`.

### Expect-error before a tag that shares its first line

`expect-error-grouped-tag-parts.gts` puts a modifier or attribute on the tag's first line, the
directive's next line, and an argument or attribute on a later line. Glint emits a tag's parts
grouped, not in source order: a component's arguments, then `...attributes`, attributes and
modifiers; an element's `...attributes`, attributes and modifiers. The later-line part is
emitted first, and the mapper ends the directive's area at it. The next line's code after it is
ignored, so its error is hidden but does not count as the directive's use, and the directive is
reported unused. A directive has one virtual range, and splitting
it would report each empty fragment as unused. Extending it past the later-line part hides that
part's errors instead, and the common layout, a bare `<Child` with every part on a later line,
would then hide all of them.
[`multi-line-grouped.gts`](../diagnostics-tests/directives/src/multi-line-grouped.gts) covers
the layouts that match Glint.

### Block passed to a component without blocks

`expect-error-block-check.gts` passes a block to a component with no `Blocks`, on one line.
TypeScript 7 reports `TS7053` in Glint's block check, and TypeScript 5 reports nothing, so
`ember-tsc` reports the directive unused. The directive suppresses it here. TypeScript 7 also
reports this error without any directive.

### Curried component yielded on a later line

`yield-curried-component-later-line.gts` yields `(component Cell other="x")`, a bad argument, on
the line after the directive. TypeScript 7 reports the error on that line, so the directive is
unused. `ember-tsc` suppresses one error under the directive and reports `TS2345` at
`(component`.

### `{{yield}}` with `to=` on a later line

`yield-to-later-line-invalid.gts` puts `to="bogus"` on a later line. Glint emits `to=` before
the positional arguments, so the mapper does not end a directive's area at a `to=` block name:
otherwise the next line's code would fall outside it. The invalid block name is hidden and
counts as the directive's use. `ember-tsc` reports it and the directive as unused.

### Expect-error over an ignored error

`expect-error-ignored-first-child.gts` puts a `@glint-ignore` inside the next line's element.
The ignored error counts as the expect-error directive's use, so nothing is reported.
`ember-tsc` reports the expect-error directive as unused.

### `Args: Record<string, never>`

`record-string-never-args.gts` invokes a `ComponentLike` and a `TOC`
whose signature is `Args: Record<string, never>`,
directly and through a block param.
`@glint/template` 1.9.0 treats an args map with an index signature as named args
([typed-ember/glint#1234](https://github.com/typed-ember/glint/pull/1234)),
so the file has no errors.
Older versions report
`TS2345: Argument of type '[]' is not assignable to parameter of type 'never'`
on each invocation.

### Attributes on a generic `Element`

`conditional-element-generic.gts` passes attributes to a component
whose `Element` depends on a type parameter.
Before `@glint/template` 1.11.1
([typed-ember/glint#1273](https://github.com/typed-ember/glint/pull/1273)),
each attribute reported `TS2345`.

### JSDoc `@extends` over an expression heritage

`jsdoc-extends-expression-heritage.gts` imports `classic-mixin.gjs`, a classic component with
`/** @extends {Component<Sig>} */` over `Component.extend(Evented)`. TypeScript 5.9 honors the
tag. Since `7.1.0-dev.20261015.1`
([TypeScript#64072](https://github.com/microsoft/TypeScript/pull/64072)), TypeScript 7 applies
the tag's type arguments to the call's return type. `Component.extend(Evented)` returns a
constructor that is not generic in ember-source 7.4 and older. There, `classic-mixin.gjs` reports
`TS2508: No base constructor has the specified number of type arguments`, and the invocation
reports `TS2769`. ember-source 7.5.0-beta.1 keeps the constructor generic
([emberjs/ember.js#21727](https://github.com/emberjs/ember.js/pull/21727)). This project uses it,
so both files have no errors.

### Consecutive directives

Two `{{! @glint-expect-error }}` comments on consecutive lines before a valid line: the mapper
reports both as unused, and `ember-tsc` reports only the first.
[`test/diagnostics-tests/directives/`](../diagnostics-tests/directives) covers this and the
other shapes whose area of effect transforms to nothing.
