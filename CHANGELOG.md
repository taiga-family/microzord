### [2.6.0](https://github.com/taiga-family/microzord/compare/v2.5.0...v2.6.0) (2026-12-02)

### 🚀 Features

- **angular**: support standalone-bootstrapped child apps (#851)
  [(cc635e3)](https://github.com/taiga-family/microzord/commit/cc635e3084dbd62889737b5c72d70b359531fbe5)

### 🐞 Bug Fixes

- **angular**: create module entry points inside the Angular zone (#849)
  [(b8128f8)](https://github.com/taiga-family/microzord/commit/b8128f8ddfb337f979b4e82f5d5a1b4803f643d7)
- **release**: bump @taiga-ui release tooling to 0.300.0 (#845)
  [(8e2d961)](https://github.com/taiga-family/microzord/commit/8e2d96116b37d41671ca963fffb5cfa6e8d396e6)

# Changelog

All notable changes to this project will be documented in this file. See
[`conventional commits`](https://www.conventionalcommits.org/) guidelines.

### [2.5.0](https://github.com/taiga-family/microzord/compare/v2.4.0...v2.5.0) (2026-09-18)

### [2.4.0](https://github.com/taiga-family/microzord/compare/v2.3.1...v2.4.0) (2026-09-18)

### 🐞 Bug Fixes

- **demo**: restore auto public path for production so GitHub Pages chunks resolve (#844)
  [(8d3ac6b)](https://github.com/taiga-family/microzord/commit/8d3ac6b73d595ce23a27e27d9a874f72b6dc5312)
- **demo**: restore lazy route tabs, drop redundant tui-root & line-numbers (#843)
  [(fcad200)](https://github.com/taiga-family/microzord/commit/fcad200b933135b40c0e83fb05470c147db932d0)
- **demo**: resolve runtime console errors after Taiga v5 migration (#842)
  [(8712981)](https://github.com/taiga-family/microzord/commit/8712981bfca884cd3cefc4d5bde46a2122cffd02)

### [2.3.1](https://github.com/taiga-family/microzord/compare/v2.3.0...v2.3.1) (2026-09-18)

### 🐞 Bug Fixes

- **ci**: migrate taiga-family/ci actions to taiga-family/actions (#839)
  [(f5955e3)](https://github.com/taiga-family/microzord/commit/f5955e32982ef8170d513c80ca021b43b91e7726)
- **core**: export DefaultPropsType from public API (#838)
  [(13c2801)](https://github.com/taiga-family/microzord/commit/13c2801fe5c6890cc896582e1cfe5815464c7a68)

### [2.3.0](https://github.com/taiga-family/microzord/compare/v2.2.1...v2.3.0) (2026-01-27)

### 🚀 Features

- **angular**: support angular 21 (#831)
  [(cecf131)](https://github.com/taiga-family/microzord/commit/cecf1310abb6321b8b45c247831d06ce7838bd46)

### [2.2.1](https://github.com/taiga-family/microzord/compare/v2.2.0...v2.2.1) (2026-01-16)

### 🐞 Bug Fixes

- **react**: idle callback in safari is not available (#830)
  [(0c469a6)](https://github.com/taiga-family/microzord/commit/0c469a629aee73c93825bdd3d5560e0203665159)

### [2.2.0](https://github.com/taiga-family/microzord/compare/2.1.0...v2.2.0) (2024-09-20)

### 🐞 Bug Fixes

- bump version [(8fa25a7)](https://github.com/taiga-family/microzord/commit/8fa25a736457649b4b7c2b308729ee14a3dced32)

### [2.1.0](<>) (2024-09-20)

### 🚀 Features

- remove `webpack-plugin`
  [(8c5e986)](https://github.com/taiga-family/microzord/commit/8c5e9868418f0b8aa2c5fd1d234efc3d81a5b5b9)
- **webpack-plugin**: webpack-plugin moved to a separate package
  [(3487ac5)](https://github.com/taiga-family/microzord/commit/3487ac51e4596a14495c50158182f94e1973fba6)
- **core**: remove Observables from public API
  [(99b6a88)](https://github.com/taiga-family/microzord/commit/99b6a8846e95c1c6b6632aa65cc2a89ed6157321)
- hooks [(83e0712)](https://github.com/taiga-family/microzord/commit/83e0712262cb22940c22dd14c42ef3551fea208e)
- **core**: creates the `microzordNgModule` directive for lazy loaded modules
  [(11c361d)](https://github.com/taiga-family/microzord/commit/11c361d76a14e235f8cc7fa244ed84c182b6934b)
- release process [(52ba421)](https://github.com/taiga-family/microzord/commit/52ba4213206af581f2b71ee972952e9f4a290737)
- microzordify [(145667a)](https://github.com/taiga-family/microzord/commit/145667aa2587df3b01a5be65c4ff19a24c04d560)
- **angular**: add assetMap to load json config
  [(2647aad)](https://github.com/taiga-family/microzord/commit/2647aadcde9591f0ba177f5c628931444b0c6a71)
- **core**: creates loadEntity
  [(885979f)](https://github.com/taiga-family/microzord/commit/885979f45d05875b38cc7e41193980e2ad774530)
- **core**: renames loadApp -&gt; load, RegistrationOptions -&gt; AppRegistrationOptions
  [(ac8ebe0)](https://github.com/taiga-family/microzord/commit/ac8ebe0fe7c684ca3b5916b07e04ecc5b94dee43)
- **angular**: new roofer.json format
  [(1204eed)](https://github.com/taiga-family/microzord/commit/1204eeda7a91cdae7a176a529ab4db7c3c961ef8)
- **core**: create MicrozordRegistry for saving entities
  [(f682e22)](https://github.com/taiga-family/microzord/commit/f682e2255ad8f0488723cdf141404343350b46e6)
- **webpack-plugin**: new roofer.json format
  [(0930b16)](https://github.com/taiga-family/microzord/commit/0930b16b3f717f1b127f7d61998388210e8f94e4)
- **core**: creates getEntity
  [(3d52765)](https://github.com/taiga-family/microzord/commit/3d527658fd1434ea7cd323d83daae461ae4a220b)
- improve typings and add some error messages
  [(7e12138)](https://github.com/taiga-family/microzord/commit/7e12138e40508a8d2752e1371d3f8e69729fc59e)
- **angular**: add roofer loader
  [(f98ab4a)](https://github.com/taiga-family/microzord/commit/f98ab4a35e5cd24586424b0c14f2085acef2dff9)
- **core**: creates registerEntity
  [(d8d2165)](https://github.com/taiga-family/microzord/commit/d8d21659b9e4c167f3a7b49954a900be8a4bdf8d)
- **angular**: roofer-app has no name input now
  [(9cb3abc)](https://github.com/taiga-family/microzord/commit/9cb3abcba0f64101d716e5841fb51adf39d492e5)
- trigger [(2803bdc)](https://github.com/taiga-family/microzord/commit/2803bdcb863590ffb79a5e81842bb795b390daee)
- create basic functionality
  [(8779a52)](https://github.com/taiga-family/microzord/commit/8779a526ad395dde854f3618ec0721fc130d445a)
- align version (#770)
  [(81eda42)](https://github.com/taiga-family/microzord/commit/81eda421f7bda00834479dca9329c5d204756a71)

### 🐞 Bug Fixes

- fixes dependency versions
  [(00e0b84)](https://github.com/taiga-family/microzord/commit/00e0b84fb92de5441d2e6e5834211ff21b5db65a)
- **rxnode-article**: fix rxnode build
  [(c273709)](https://github.com/taiga-family/microzord/commit/c273709796ec6678108a61e43f2121c7f7d599d8)
- **react**: publish react package (#765)
  [(cdf6e05)](https://github.com/taiga-family/microzord/commit/cdf6e05aa2c2648de1320ddb6045eda19d72d5a5)
- release for core package (#60)
  [(501f61b)](https://github.com/taiga-family/microzord/commit/501f61b7d523eb67e4e2021908402e7c91545d02)
- bump to up version (#59)
  [(211cb6a)](https://github.com/taiga-family/microzord/commit/211cb6a10dfb5c50d4ea9e436aef100c8416faf5)
- try fix npm token providing (#46)
  [(dc7014d)](https://github.com/taiga-family/microzord/commit/dc7014d727d483e7d25c7c972d26968cadf14b88)
- **build**: release token (#44)
  [(8df7aef)](https://github.com/taiga-family/microzord/commit/8df7aefc8068bfd72aaa06a84fdc07d7e37dcbcf)
- **angular-child**: bootstrap event (#34)
  [(974b2bb)](https://github.com/taiga-family/microzord/commit/974b2bb2c1ca4c1ff638f1596535b31f43b60e97)
- **pages**: build for gh-pages (#40)
  [(a707cdf)](https://github.com/taiga-family/microzord/commit/a707cdff16c31ed04d286467c12947ec23c5b7b8)
