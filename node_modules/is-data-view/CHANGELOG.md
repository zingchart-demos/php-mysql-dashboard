# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v1.0.3](https://github.com/inspect-js/is-data-view/compare/v1.0.2...v1.0.3) - 2026-12-14

### Commits

- [Fix] do not throw at require time when `ArrayBuffer` is unavailable [`36cb442`](https://github.com/inspect-js/is-data-view/commit/36cb442e0209522d5b89f467d09526bf0c00d9c1)
- [Tests] use require-stash, and read module sources before removing the globals [`78b1531`](https://github.com/inspect-js/is-data-view/commit/78b1531b1efa9bb20ab76465dd949ee3790a3de8)
- [Dev Deps] update `eslint`, `@ljharb/eslint-config`; migrate to flat config [`64e3901`](https://github.com/inspect-js/is-data-view/commit/64e3901028bdbff7025a1e2be7c069c6f5d89992)
- [actions] update workflow files to match ljharb/actions’ templates [`badf8ea`](https://github.com/inspect-js/is-data-view/commit/badf8ea13043db4bee4a18b701455e7398f3df20)
- [Dev Deps] update `@arethetypeswrong/cli`, `@ljharb/eslint-config`, `@ljharb/tsconfig`, `@types/node`, `@types/tape`, `auto-changelog`, `es-value-fixtures`, `evalmd`, `for-each`, `make-generator-function`, `npmignore`, `object-inspect`, `safe-publish-latest`, `tape` [`ba573e0`](https://github.com/inspect-js/is-data-view/commit/ba573e0aab2c073de73bd2dc6252c084dbd3260b)
- [Tests] use mock-property [`db3f513`](https://github.com/inspect-js/is-data-view/commit/db3f51333b814cee16233ea1ea7e29584783835b)
- [meta] run `npx dt-clean --setup` [`8c42b5a`](https://github.com/inspect-js/is-data-view/commit/8c42b5ad8070d5961a8a7df62666f0a046883bf9)
- [meta] npmignore some files [`6600070`](https://github.com/inspect-js/is-data-view/commit/6600070e4e55025f3ead9284bb2af25bcd7bcea4)
- [types] fix errors TS v6 ignores but v7 fails on [`07714f8`](https://github.com/inspect-js/is-data-view/commit/07714f8286d2528cde258773ce14ad38f817ac2d)
- [Deps] update `call-bound`, `get-intrinsic` [`6ff81ee`](https://github.com/inspect-js/is-data-view/commit/6ff81ee61e254c2076282b4c06bbb7984d5d9bb7)
- [Deps] update `call-bound`, `is-typed-array` [`bd9c914`](https://github.com/inspect-js/is-data-view/commit/bd9c914704dfdcea50dc61fc5c4e43d30e50e34d)
- [types] fix type errors [`1d61145`](https://github.com/inspect-js/is-data-view/commit/1d61145bcc0e20ff6b3f3f736d269fc05235cfbf)
- [Dev Deps] update `auto-changelog`; remove `encoding` [`5c521a8`](https://github.com/inspect-js/is-data-view/commit/5c521a8ba08f51368f2dd121389dc6d8574ae3ce)
- [Dev Deps] update `eslint` [`dcd98c7`](https://github.com/inspect-js/is-data-view/commit/dcd98c7ab47aa2a01097020dea4348021cdd2ee3)
- [Tests] add attw [`30aa89d`](https://github.com/inspect-js/is-data-view/commit/30aa89d46be4424bd6370f4b470810d3955b737a)
- [actions] set least-privilege `cache-mode` [`df70e7c`](https://github.com/inspect-js/is-data-view/commit/df70e7c20ac24559d0d6ce2b58912834fe64eda4)
- [Dev Deps] update `@types/tape` [`0f248fc`](https://github.com/inspect-js/is-data-view/commit/0f248fc4ff1ab521149267f682f024f41c06c58d)
- [Dev Deps] remove unused DT package [`7ac4524`](https://github.com/inspect-js/is-data-view/commit/7ac45247b1be49997110cb012be38fc2bb0c222a)

## [v1.0.2](https://github.com/inspect-js/is-data-view/compare/v1.0.1...v1.0.2) - 2024-12-11

### Commits

- [types] use shared config [`3a80072`](https://github.com/inspect-js/is-data-view/commit/3a800720dd322ea4656f29d28f1d28117fb94537)
- [actions] split out node 10-20, and 20+ [`e2f37fd`](https://github.com/inspect-js/is-data-view/commit/e2f37fdf421c4629730406c2b61d5481dce4e448)
- [Dev Deps] update `@ljharb/eslint-config`, `@ljharb/tsconfig`, `@types/node`, `@types/object-inspect`, `@types/tape`, `auto-changelog`, `es-value-fixtures`, `object-inspect`, `tape` [`6f8e9dd`](https://github.com/inspect-js/is-data-view/commit/6f8e9dda376e421d30dd94e891bea3fbae7967ee)
- [Dev Deps] update `@types/node`, `available-typed-arrays`, `tape` [`37be591`](https://github.com/inspect-js/is-data-view/commit/37be59163c8df9abb016bbb4c7d76f3af549f1d2)
- [Fix] add missing dependencies; use `call-bound` directly [`34de4b5`](https://github.com/inspect-js/is-data-view/commit/34de4b5f5448ca1bb95c34686c51b5351904a317)
- [Tests] replace `aud` with `npm audit` [`aa7060a`](https://github.com/inspect-js/is-data-view/commit/aa7060ad77c9ba2d500b124b73662c3b069fc721)
- [Dev Deps] add missing peer dep [`3d302d7`](https://github.com/inspect-js/is-data-view/commit/3d302d7dbf99d75fcf4a3de14687e423ec88728f)

## [v1.0.1](https://github.com/inspect-js/is-data-view/compare/v1.0.0...v1.0.1) - 2024-02-02

### Commits

- [patch] add types [`c2728ef`](https://github.com/inspect-js/is-data-view/commit/c2728ef20064bba2588eed503a0c2e36985b638a)
- [Dev Deps] update `aud`, `available-typed-arrays`, `has-tostringtag`, `npmignore`, `object-inspect`, `tape` [`e7f9ebc`](https://github.com/inspect-js/is-data-view/commit/e7f9ebccf9aacdc112dd4f665271c96417ddfa64)
- [Deps] update `is-typed-array` [`2ca9333`](https://github.com/inspect-js/is-data-view/commit/2ca9333516afac321431ddae02d6791d50e8d5c2)

## v1.0.0 - 2024-01-31

### Commits

- Initial implementation, tests, readme [`6f7e424`](https://github.com/inspect-js/is-data-view/commit/6f7e4244ae9d766309b8f050c0b786e9c0692825)
- Initial commit [`4b7ea57`](https://github.com/inspect-js/is-data-view/commit/4b7ea57d6942dd268bcda990a96b8cd663b19eb8)
- npm init [`25130e2`](https://github.com/inspect-js/is-data-view/commit/25130e2dbecc91d398cf74c39878aa89f5e604ab)
- Only apps should have lockfiles [`18cde47`](https://github.com/inspect-js/is-data-view/commit/18cde474201a292ebdaa704d232127c814cb1d0e)
