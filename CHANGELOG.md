# Changelog

## Release (2026-12-11)

* ember-content-mapper 0.7.0 (minor)

#### :rocket: Enhancement
* `ember-content-mapper`
  * [#41](https://github.com/NullVoxPopuli/ember-content-mapper/pull/41) Emit plain .d.ts for libraries with outputExtensions (TS 7 nightly 20261029) ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :bug: Bug Fix
* `ember-content-mapper`
  * [#41](https://github.com/NullVoxPopuli/ember-content-mapper/pull/41) Emit plain .d.ts for libraries with outputExtensions (TS 7 nightly 20261029) ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 1
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2026-12-10)

* ember-content-mapper 0.6.0 (minor)

#### :rocket: Enhancement
* `ember-content-mapper`
  * [#55](https://github.com/NullVoxPopuli/ember-content-mapper/pull/55) Require @glint/ember-tsc 1.14.6 to report unused @glint-expect-error under noUnusedLocals ([@donaldsonjulia](https://github.com/donaldsonjulia))

#### :bug: Bug Fix
* `ember-content-mapper`
  * [#55](https://github.com/NullVoxPopuli/ember-content-mapper/pull/55) Require @glint/ember-tsc 1.14.6 to report unused @glint-expect-error under noUnusedLocals ([@donaldsonjulia](https://github.com/donaldsonjulia))

#### :house: Internal
* `ember-content-mapper`
  * [#57](https://github.com/NullVoxPopuli/ember-content-mapper/pull/57) Record undeclared default blocks with a body as a diagnostic Glint drops ([@donaldsonjulia](https://github.com/donaldsonjulia))

#### Committers: 1
- Julia Donaldson ([@donaldsonjulia](https://github.com/donaldsonjulia))

## Release (2026-12-10)

* ember-content-mapper 0.5.1 (patch)

#### :bug: Bug Fix
* `ember-content-mapper`
  * [#52](https://github.com/NullVoxPopuli/ember-content-mapper/pull/52) Limit @glint-expect-error and @glint-ignore to the next line of a multi-line node ([@donaldsonjulia](https://github.com/donaldsonjulia))

#### Committers: 1
- Julia Donaldson ([@donaldsonjulia](https://github.com/donaldsonjulia))

## Release (2026-12-04)

* ember-content-mapper 0.5.0 (minor)

#### :rocket: Enhancement
* `ember-content-mapper`
  * [#50](https://github.com/NullVoxPopuli/ember-content-mapper/pull/50) Declare .gts and .gjs as default extensions in package.json ([@colinhacks](https://github.com/colinhacks))

#### Committers: 1
- Colin McDonnell ([@colinhacks](https://github.com/colinhacks))

## Release (2026-10-30)

* ember-content-mapper 0.4.1 (patch)

#### :bug: Bug Fix
* `ember-content-mapper`
  * [#47](https://github.com/NullVoxPopuli/ember-content-mapper/pull/47) Cover attributes on a component with a conditional Element over a generic (#14) ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* `ember-content-mapper`
  * [#49](https://github.com/NullVoxPopuli/ember-content-mapper/pull/49) Move to @nullvoxpopuli/release-plan ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
  * [#46](https://github.com/NullVoxPopuli/ember-content-mapper/pull/46) Add coverage for `Args: Record<string, never>` invocations (#13) ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 2
- @NullVoxPopuli's reduced-access machine account for AI usage ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2026-10-21)

* ember-content-mapper 0.4.0 (minor)

#### :rocket: Enhancement
* `ember-content-mapper`
  * [#44](https://github.com/NullVoxPopuli/ember-content-mapper/pull/44) Widen the @glint/ember-tsc peer range to ^1.11.0 ([@johanrd](https://github.com/johanrd))

#### Committers: 1
- Johan Røed ([@johanrd](https://github.com/johanrd))

## Release (2026-10-19)

* ember-content-mapper 0.3.2 (patch)

#### :bug: Bug Fix
* `ember-content-mapper`
  * [#42](https://github.com/NullVoxPopuli/ember-content-mapper/pull/42) Make @glint/ember-tsc a peer dependency ([@johanrd](https://github.com/johanrd))

#### :memo: Documentation
* `ember-content-mapper`
  * [#40](https://github.com/NullVoxPopuli/ember-content-mapper/pull/40) docs: split migration guides out of the README ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#38](https://github.com/NullVoxPopuli/ember-content-mapper/pull/38) docs: VS Code setup with marketplace extensions and js/ts.* settings ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 2
- Johan Røed ([@johanrd](https://github.com/johanrd))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2026-08-30)

* ember-content-mapper 0.3.1 (patch)

#### :bug: Bug Fix
* `ember-content-mapper`
  * [#36](https://github.com/NullVoxPopuli/ember-content-mapper/pull/36) Record that `Args: Record<string, never>` also fails on a direct invocation ([@johanrd](https://github.com/johanrd))
  * [#31](https://github.com/NullVoxPopuli/ember-content-mapper/pull/31) Record the empty-body close tag as a diagnostic Glint drops ([@johanrd](https://github.com/johanrd))

#### :memo: Documentation
* `ember-content-mapper`
  * [#30](https://github.com/NullVoxPopuli/ember-content-mapper/pull/30) Refine readme to optionally keep the tsconfig types entries while ember-tsc coexists ([@johanrd](https://github.com/johanrd))

#### Committers: 1
- Johan Røed ([@johanrd](https://github.com/johanrd))

## Release (2026-08-30)

* ember-content-mapper 0.3.0 (minor)

#### :rocket: Enhancement
* `ember-content-mapper`
  * [#32](https://github.com/NullVoxPopuli/ember-content-mapper/pull/32) Perf: Transform worker pool ([@johanrd](https://github.com/johanrd))

#### :bug: Bug Fix
* `ember-content-mapper`
  * [#33](https://github.com/NullVoxPopuli/ember-content-mapper/pull/33) Skip mapping-tree nodes with invalid original ranges ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :memo: Documentation
* `ember-content-mapper`
  * [#34](https://github.com/NullVoxPopuli/ember-content-mapper/pull/34) Document known upstream TypeScript 7 issues in the README ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* `ember-content-mapper`
  * [#32](https://github.com/NullVoxPopuli/ember-content-mapper/pull/32) Perf: Transform worker pool ([@johanrd](https://github.com/johanrd))
  * [#35](https://github.com/NullVoxPopuli/ember-content-mapper/pull/35) Add mitata benchmarks with PR comparison comments ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
  * [#26](https://github.com/NullVoxPopuli/ember-content-mapper/pull/26) Shrink examples ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 3
- @NullVoxPopuli's reduced-access machine account for AI usage ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
- Johan Røed ([@johanrd](https://github.com/johanrd))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2026-08-27)

* ember-content-mapper 0.2.1 (patch)

#### :bug: Bug Fix
* `ember-content-mapper`
  * [#24](https://github.com/NullVoxPopuli/ember-content-mapper/pull/24) Report empty-area expect-error directives, document Node 22 and upstream differences ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
  * [#22](https://github.com/NullVoxPopuli/ember-content-mapper/pull/22) Honor sibling declaration files (x.d.gjs.ts / x.gjs.d.ts) instead of transforming the module ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* `ember-content-mapper`
  * [#25](https://github.com/NullVoxPopuli/ember-content-mapper/pull/25) Make libraries private ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#21](https://github.com/NullVoxPopuli/ember-content-mapper/pull/21) Move lib to src ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#20](https://github.com/NullVoxPopuli/ember-content-mapper/pull/20) Consolidate test folders ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#18](https://github.com/NullVoxPopuli/ember-content-mapper/pull/18) library examples ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 2
- @NullVoxPopuli's reduced-access machine account for AI usage ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2026-08-26)

* ember-content-mapper 0.2.0 (minor)

#### :rocket: Enhancement
* `ember-content-mapper`
  * [#11](https://github.com/NullVoxPopuli/ember-content-mapper/pull/11) Include known types sources so that the consumer has less configuration to worry about ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :house: Internal
* `ember-content-mapper`
  * [#5](https://github.com/NullVoxPopuli/ember-content-mapper/pull/5) Add LSP, server-process, compiler-mode, and offset tests ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))

#### Committers: 2
- @NullVoxPopuli's reduced-access machine account for AI usage ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)

## Release (2026-08-26)

* ember-content-mapper 0.1.0 (minor)

#### :rocket: Enhancement
* `ember-content-mapper`
  * [#2](https://github.com/NullVoxPopuli/ember-content-mapper/pull/2) Run Glint's transform through its standalone entry; no TypeScript 5 at runtime ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
  * [#1](https://github.com/NullVoxPopuli/ember-content-mapper/pull/1) Implement a TypeScript 7 content mapper for .gts/.gjs files ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))

#### :bug: Bug Fix
* `ember-content-mapper`
  * [#6](https://github.com/NullVoxPopuli/ember-content-mapper/pull/6) Update readme ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### :memo: Documentation
* `ember-content-mapper`
  * [#3](https://github.com/NullVoxPopuli/ember-content-mapper/pull/3) Simplify the READMEs and document editor setup ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))

#### :house: Internal
* `ember-content-mapper`
  * [#9](https://github.com/NullVoxPopuli/ember-content-mapper/pull/9) Update wrkspace ([@NullVoxPopuli](https://github.com/NullVoxPopuli))
  * [#8](https://github.com/NullVoxPopuli/ember-content-mapper/pull/8) Format with oxfmt instead of prettier ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
  * [#4](https://github.com/NullVoxPopuli/ember-content-mapper/pull/4) Release Plan ([@NullVoxPopuli](https://github.com/NullVoxPopuli))

#### Committers: 2
- @NullVoxPopuli's reduced-access machine account for AI usage ([@NullVoxPopuli-ai-agent](https://github.com/NullVoxPopuli-ai-agent))
- [@NullVoxPopuli](https://github.com/NullVoxPopuli)
