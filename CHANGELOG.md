# Changelog

## [0.11.1](https://github.com/filipgutica/pluginbench/compare/v0.11.0...v0.11.1) (2026-12-31)


### Documentation

* mark PluginBench paused ([#182](https://github.com/filipgutica/pluginbench/issues/182)) ([36fa0fd](https://github.com/filipgutica/pluginbench/commit/36fa0fd60e6cc9716b29d38e2a67186dae8eabaa))
* rebuild the site on @filipgutica/react-ui ([#185](https://github.com/filipgutica/pluginbench/issues/185)) ([63a4c85](https://github.com/filipgutica/pluginbench/commit/63a4c85b8286961813412fda1037cc15f3d112c6))

## [0.11.0](https://github.com/filipgutica/pluginbench/compare/v0.10.0...v0.11.0) (2026-11-28)


### Features

* bound reference mutation and qualify it with the mutation and mutation_time rules ([#154](https://github.com/filipgutica/pluginbench/issues/154)) ([910c938](https://github.com/filipgutica/pluginbench/commit/910c9385c48204901b511442811473c85d89cf4f))
* derive benchmark identities for entrants, configurations, suites, cells and slots ([#150](https://github.com/filipgutica/pluginbench/issues/150)) ([03b2052](https://github.com/filipgutica/pluginbench/commit/03b20525ccf0aeed436020c924dc98572607945b))
* freeze a suite only when every required qualification gate passes ([#151](https://github.com/filipgutica/pluginbench/issues/151)) ([ef6cfea](https://github.com/filipgutica/pluginbench/commit/ef6cfea1f2b329bd8ff502f5203a6df2b406eef1))
* measure a task's reference mutation as one contained operation from the CLI ([#155](https://github.com/filipgutica/pluginbench/issues/155)) ([3f36dbf](https://github.com/filipgutica/pluginbench/commit/3f36dbfd66fa016de644287d83d6d8b49f96ccf4))
* pin mutation at ten mutants per attempt with a 200% time limit margin ([#157](https://github.com/filipgutica/pluginbench/issues/157)) ([955ebe9](https://github.com/filipgutica/pluginbench/commit/955ebe922ccf0d7e9f6b26e9fe65b3df115d172b))
* read the Claude subscription token from a secrets file when the environment has none ([#146](https://github.com/filipgutica/pluginbench/issues/146)) ([750e783](https://github.com/filipgutica/pluginbench/commit/750e783d29c9a416c32ec1e2b6a21eb340ae46e3))
* resume a review revision and adopt a judge call a crash cut off ([#148](https://github.com/filipgutica/pluginbench/issues/148)) ([2d3f2e3](https://github.com/filipgutica/pluginbench/commit/2d3f2e3b4e3545350034d498856d6d9579ea1604))
* show the host coordinator, execution owner and blocking crash in status RUN ([#149](https://github.com/filipgutica/pluginbench/issues/149)) ([6189d5a](https://github.com/filipgutica/pluginbench/commit/6189d5a259501d36509a6f59bb0c3eaef6540820))
* **site:** show page sections in the contents list beside main ([#162](https://github.com/filipgutica/pluginbench/issues/162)) ([321d4bf](https://github.com/filipgutica/pluginbench/commit/321d4bf401a0a6f9e97e84e47b6eca67accc3bc0))


### Bug Fixes

* ignore empty instruction folders above an attempt and refuse the rest in check ([#153](https://github.com/filipgutica/pluginbench/issues/153)) ([e2ff803](https://github.com/filipgutica/pluginbench/commit/e2ff80370eb0f9169c844c26fe7b7ad1bd91552a))
* leave Claude's ignored limits out of every evaluation dump so preflight reads it back ([#152](https://github.com/filipgutica/pluginbench/issues/152)) ([e68f316](https://github.com/filipgutica/pluginbench/commit/e68f316a4b9306cf943724a494edbd42823a5223))
* measure mutation at the saved runtime's resources and check its receipts against them ([#156](https://github.com/filipgutica/pluginbench/issues/156)) ([7b2c644](https://github.com/filipgutica/pluginbench/commit/7b2c64408eb63f493ee0f80008d6a3c88c32cb99))


### Documentation

* add an agent runbook for working the exam-set and dashboard issues ([#181](https://github.com/filipgutica/pluginbench/issues/181)) ([ae8cc42](https://github.com/filipgutica/pluginbench/commit/ae8cc4214dd3bc942e9ce6094a8b598b6f523c9c))
* explain the mutation bug-catch rate in plain words wherever results are read ([#158](https://github.com/filipgutica/pluginbench/issues/158)) ([2dc3372](https://github.com/filipgutica/pluginbench/commit/2dc3372c06d37fbf63a1f79deada6d06025e60bd))

## [0.10.0](https://github.com/filipgutica/pluginbench/compare/v0.9.0...v0.10.0) (2026-11-18)


### ⚠ BREAKING CHANGES

* the overlap, unknown and native-completion outcomes are removed. Runs coded before grade contract 1 can be read but not resumed for coding. Judge keys without a grade contract keep their votes but correctness decides none of their pairs.

### Features

* add the coordinator singleton, the CLI entry-point matrix and app commands ([#141](https://github.com/filipgutica/pluginbench/issues/141), [#142](https://github.com/filipgutica/pluginbench/issues/142)) ([d8d530a](https://github.com/filipgutica/pluginbench/commit/d8d530aac84dbbfdc430df4d6f9df2017e5ecd34))
* cap a host at two task jobs, and clear a contained owner's fence once its checks pass ([#136](https://github.com/filipgutica/pluginbench/issues/136)) ([6ca109e](https://github.com/filipgutica/pluginbench/commit/6ca109e1a36af8cc11a3a9ef29fc6d3bdfc5212c))
* count every paid call in an invocation ledger with per-slot caps ([#128](https://github.com/filipgutica/pluginbench/issues/128)) ([be92b03](https://github.com/filipgutica/pluginbench/commit/be92b03a5bc3793528b34380a349c2dd4c73a017))
* grade each attempt pass or fail, and retry what cannot be graded ([#126](https://github.com/filipgutica/pluginbench/issues/126)) ([05864f7](https://github.com/filipgutica/pluginbench/commit/05864f77e5e916750676eb95fdb4dbf18cf0ced2))
* label every container an operation creates, and register the five scoped operations ([#132](https://github.com/filipgutica/pluginbench/issues/132)) ([e86cdf6](https://github.com/filipgutica/pluginbench/commit/e86cdf657ff5c1adc3f2847175b8a86b650febb0))
* launch tickets that only a current worker can claim, and a persisted stop that refuses new calls ([#140](https://github.com/filipgutica/pluginbench/issues/140)) ([cb9f137](https://github.com/filipgutica/pluginbench/commit/cb9f13726170165931df941f117c16683c47e77e))
* one host execution lock for every execution command ([#129](https://github.com/filipgutica/pluginbench/issues/129)) ([c30faae](https://github.com/filipgutica/pluginbench/commit/c30faae51c060a4435252841b151e02f4fbd18f9))
* provision pinned offline coverage tools ([#133](https://github.com/filipgutica/pluginbench/issues/133)) ([48f34a2](https://github.com/filipgutica/pluginbench/commit/48f34a28ff115dafbec87f19c312ac6cfa2b7080))
* recover labelled containers with the current Docker CLI against the recorded engine ([#144](https://github.com/filipgutica/pluginbench/issues/144)) ([9b8fab7](https://github.com/filipgutica/pluginbench/commit/9b8fab75ec8d7cbce6e084b701bbab550685f43e))
* run coding, grading, review, collect and preflight in scoped operations ([#134](https://github.com/filipgutica/pluginbench/issues/134)) ([e19ef85](https://github.com/filipgutica/pluginbench/commit/e19ef8555e0d515cae1f6bbfc581242dd6b96920))
* run operations in gated systemd scopes and verify their cleanup ([#131](https://github.com/filipgutica/pluginbench/issues/131)) ([8b1a3ae](https://github.com/filipgutica/pluginbench/commit/8b1a3aed66f9a4274e14ef4dfa4be61069d9227f))
* start containers, builds and trials only inside an operation ([#135](https://github.com/filipgutica/pluginbench/issues/135)) ([5f05362](https://github.com/filipgutica/pluginbench/commit/5f05362aef04056e53c1e31f09c4ad659390ff8a))
* verify crashed-call cleanup before marking calls unresolved, and block the host until it passes ([#130](https://github.com/filipgutica/pluginbench/issues/130)) ([b5c58c4](https://github.com/filipgutica/pluginbench/commit/b5c58c43822eb5726ddad8c32914fd1efe7d2534))


### Bug Fixes

* check the admission halt again before an operation's second permit ([#138](https://github.com/filipgutica/pluginbench/issues/138)) ([ec8b38b](https://github.com/filipgutica/pluginbench/commit/ec8b38bedfd1e7319d074c1ce18ae90463328104))
* let recovery read a ledger whose writer was killed mid-write ([#143](https://github.com/filipgutica/pluginbench/issues/143)) ([7cdc7d1](https://github.com/filipgutica/pluginbench/commit/7cdc7d1f06e831b000d57fc7f213f6755c427b1e))
* normalize native artifacts before Harbor validation ([#125](https://github.com/filipgutica/pluginbench/issues/125)) ([8f50e34](https://github.com/filipgutica/pluginbench/commit/8f50e34f45771442a6f849033a2e4eea005d027f))
* tighten the labelled-container recovery messages and the recorded engine ID check ([#145](https://github.com/filipgutica/pluginbench/issues/145)) ([31ac518](https://github.com/filipgutica/pluginbench/commit/31ac518d48456fd35b6189fce7b97eb6befd969f))

## [0.9.0](https://github.com/filipgutica/pluginbench/compare/v0.8.0...v0.9.0) (2026-11-16)


### Features

* block the check when a measure is not ready on too many tasks ([#113](https://github.com/filipgutica/pluginbench/issues/113)) ([8725ec8](https://github.com/filipgutica/pluginbench/commit/8725ec87bb7db545850b554786f76d901cdc059b))
* derive decision-line execution coverage from bound evidence ([#107](https://github.com/filipgutica/pluginbench/issues/107)) ([bf61038](https://github.com/filipgutica/pluginbench/commit/bf6103818de2dade8d8e7e28d712e28b7cb050d8))
* Go changed-line coverage from coverprofile blocks ([#104](https://github.com/filipgutica/pluginbench/issues/104)) ([9015f1e](https://github.com/filipgutica/pluginbench/commit/9015f1e55f248087aae01a0408ad49f6427c9b89))
* grade each submission again without its test files, beside the native grade ([#98](https://github.com/filipgutica/pluginbench/issues/98)) ([2d2af54](https://github.com/filipgutica/pluginbench/commit/2d2af54cfabdca8a2ed48b2112e47f401000bfb3))
* keep usage for attempts whose command hooks are all audited ([#117](https://github.com/filipgutica/pluginbench/issues/117)) ([efd7ee3](https://github.com/filipgutica/pluginbench/commit/efd7ee3eea4aa09267d6db55864570f3f2fce439))
* let LCOV files Jest's istanbul found nothing in leave coverage completeness ([#100](https://github.com/filipgutica/pluginbench/issues/100)) ([68a6425](https://github.com/filipgutica/pluginbench/commit/68a642583252c292e524d05be2ab1f9a5664188e))
* limit mutation measurement revisions to selected tasks ([#108](https://github.com/filipgutica/pluginbench/issues/108)) ([bb888c3](https://github.com/filipgutica/pluginbench/commit/bb888c3cd9d263b2553a00fda74d4731a05c9578))
* measure mutation bug-catch rate on saved submissions ([#105](https://github.com/filipgutica/pluginbench/issues/105)) ([3d39b49](https://github.com/filipgutica/pluginbench/commit/3d39b49825b60ad35aa6cddd085fe2dd63ce5ef5))
* measure verification iterations from saved agent traces ([#102](https://github.com/filipgutica/pluginbench/issues/102)) ([81a404e](https://github.com/filipgutica/pluginbench/commit/81a404eff099c70ab99ca5a307ec41cb0f0e7256))
* review a finished run again with another reviewer ([#103](https://github.com/filipgutica/pluginbench/issues/103)) ([4867ef8](https://github.com/filipgutica/pluginbench/commit/4867ef8a9ee5721cdb327044ce8bd9c1b91febc1))
* scope Go coverage completeness to the files the build compiles ([#96](https://github.com/filipgutica/pluginbench/issues/96)) ([b2ba7f8](https://github.com/filipgutica/pluginbench/commit/b2ba7f8dc7acb165ee70805739d948010a0f319e))
* show alerts in run status ([#112](https://github.com/filipgutica/pluginbench/issues/112)) ([48ce61d](https://github.com/filipgutica/pluginbench/commit/48ce61d8ef03fd164b5da1ec2a49b313e1377bb4))
* show review, verification, complexity, coverage and mutation measures in Results ([#123](https://github.com/filipgutica/pluginbench/issues/123)) ([f40426b](https://github.com/filipgutica/pluginbench/commit/f40426b46386d1247536efe3fe6313201f5362c5))
* show run alerts in the dashboard ([#122](https://github.com/filipgutica/pluginbench/issues/122)) ([d75d2f6](https://github.com/filipgutica/pluginbench/commit/d75d2f6a52dc51f1c7ddd9363002c9d5f51d7500))


### Bug Fixes

* admit Codex plugin hooks registered with their root placeholders expanded ([#95](https://github.com/filipgutica/pluginbench/issues/95)) ([b951883](https://github.com/filipgutica/pluginbench/commit/b951883e6b7eef7e85aeb2e69ac3460de71f7249))
* admit fallow-discovered html and css assets in the scoped file population ([#111](https://github.com/filipgutica/pluginbench/issues/111)) ([9e74dfd](https://github.com/filipgutica/pluginbench/commit/9e74dfd61f107b68227ce165c887a7878d8c3423))
* count a built-in command a treatment replaces as pinned ([#120](https://github.com/filipgutica/pluginbench/issues/120)) ([e3bce63](https://github.com/filipgutica/pluginbench/commit/e3bce63515fe62a9b3f8cb07d30dc87a481ad4c8))
* count forked subagent usage from Codex 0.167.2 rollouts ([#116](https://github.com/filipgutica/pluginbench/issues/116)) ([45cbe20](https://github.com/filipgutica/pluginbench/commit/45cbe20301f46cf9a043a0d52d9ca362e6efab57))
* count Go blocks named after a //line target for the one file naming it ([#101](https://github.com/filipgutica/pluginbench/issues/101)) ([cd6eb48](https://github.com/filipgutica/pluginbench/commit/cd6eb487659e831068ce77b4635c1760ad01046e))
* keep complexity when an untouched file does not parse ([#110](https://github.com/filipgutica/pluginbench/issues/110)) ([b673370](https://github.com/filipgutica/pluginbench/commit/b67337036a11e20110b98fcf4d307fae990a856a))
* load saved selections after adding mutation ([#109](https://github.com/filipgutica/pluginbench/issues/109)) ([0a46dd8](https://github.com/filipgutica/pluginbench/commit/0a46dd8a5ba7189969f73e77af5f26f5ee7594e3))
* make Codex attempts with a child on another model or effort ineligible ([#94](https://github.com/filipgutica/pluginbench/issues/94)) ([e411aad](https://github.com/filipgutica/pluginbench/commit/e411aada8be83d758a8d6beb9c212249a48f5230))
* measure Go dead code on the files the host build compiles ([#114](https://github.com/filipgutica/pluginbench/issues/114)) ([866708c](https://github.com/filipgutica/pluginbench/commit/866708cccacf8b7eccbd96685fc07d7d50a28c22))
* name a Claude startup hook by its status message in the transcript ([#118](https://github.com/filipgutica/pluginbench/issues/118)) ([7390520](https://github.com/filipgutica/pluginbench/commit/739052059ac3abb17db028f30885be8b27283d6d))
* read coverage.py 7.2.x JSON, which has no meta.format, as format 2 ([#99](https://github.com/filipgutica/pluginbench/issues/99)) ([84e7146](https://github.com/filipgutica/pluginbench/commit/84e7146a8fe6c12dff7bdbe6e18f74f0d60d0066))
* show attempts that failed native completion in run status ([#119](https://github.com/filipgutica/pluginbench/issues/119)) ([54432cd](https://github.com/filipgutica/pluginbench/commit/54432cde84736b0e5204aba990a5308d1e74e63e))
* stop the run on provider and account stops instead of scoring them ([#97](https://github.com/filipgutica/pluginbench/issues/97)) ([f355c58](https://github.com/filipgutica/pluginbench/commit/f355c582e0851a498a4f049945185e2b07c7cd84))
* widen verification command matching and status masking ([#106](https://github.com/filipgutica/pluginbench/issues/106)) ([eb7f63c](https://github.com/filipgutica/pluginbench/commit/eb7f63c1bb9089eff395a59e1ec10f6ab195e7c2))

## [0.8.0](https://github.com/filipgutica/pluginbench/compare/v0.7.1...v0.8.0) (2026-11-13)


### Features

* accept paths on Claude plugin skills ([#93](https://github.com/filipgutica/pluginbench/issues/93)) ([7641071](https://github.com/filipgutica/pluginbench/commit/76410715384d403be93e8401ba8d8dc4ae29d889))
* add measures to a finished run with pluginbench measure ([#86](https://github.com/filipgutica/pluginbench/issues/86)) ([b9b9d08](https://github.com/filipgutica/pluginbench/commit/b9b9d085b3364e7a9eb0de2838d6951be8592e94))
* add pluginbench dashboard, a local read-only web view of runs ([#89](https://github.com/filipgutica/pluginbench/issues/89)) ([03a25be](https://github.com/filipgutica/pluginbench/commit/03a25be9df1c1408b69a6f21c1cfa5859b901720))
* admit Claude plugin agents and prove their sources in discovery ([#92](https://github.com/filipgutica/pluginbench/issues/92)) ([acc8b36](https://github.com/filipgutica/pluginbench/commit/acc8b363b6554b0065c20cf95bf041c9582227f0))
* force Claude subagents onto the runner model ([#91](https://github.com/filipgutica/pluginbench/issues/91)) ([195ee21](https://github.com/filipgutica/pluginbench/commit/195ee2190af3d99a542f8eae7f1452a9ad82b559))
* let Claude Code vanilla attempts use the verified vanilla cache ([#84](https://github.com/filipgutica/pluginbench/issues/84)) ([511ace2](https://github.com/filipgutica/pluginbench/commit/511ace2af62c0f4586fa3a0da0ccb3b625f844d4))
* let status observers skip the Docker container check ([#88](https://github.com/filipgutica/pluginbench/issues/88)) ([786abf9](https://github.com/filipgutica/pluginbench/commit/786abf90ab348686fb0d7cf646fb094e99f94b70))
* list every attempt of every reported run in the dashboard ([#90](https://github.com/filipgutica/pluginbench/issues/90)) ([e9dc66f](https://github.com/filipgutica/pluginbench/commit/e9dc66fdcf9ac220a0a956bbeb9b5a06dbfcd271))


### Bug Fixes

* accept a relative tasks.source that climbs out of the config directory ([#80](https://github.com/filipgutica/pluginbench/issues/80)) ([89bc629](https://github.com/filipgutica/pluginbench/commit/89bc629aa6108962d578aee2f0129321f9902b58))
* authenticate Claude reviews and judges with the subscription token only ([#82](https://github.com/filipgutica/pluginbench/issues/82)) ([537bcd9](https://github.com/filipgutica/pluginbench/commit/537bcd92d0b02e73a0839df4a85556eb80cc8d87))
* bound untranscribed Claude usage by each compaction's token counts ([#83](https://github.com/filipgutica/pluginbench/issues/83)) ([fa5ce5d](https://github.com/filipgutica/pluginbench/commit/fa5ce5d90b7e3a91a84f90d8ad1492e625820474))
* check hooked Codex usage against the kept session usage ([#81](https://github.com/filipgutica/pluginbench/issues/81)) ([e13ca57](https://github.com/filipgutica/pluginbench/commit/e13ca572a746206e02c042e4af6acf07f9edbbda))
* let measurement of saved runs ignore Harbor and coding-transport changes ([#85](https://github.com/filipgutica/pluginbench/issues/85)) ([99e7205](https://github.com/filipgutica/pluginbench/commit/99e72057655cc00bac187bb0184f4e59ccd0d65c))
* refuse non-boolean Claude skill invocation flags at admission ([#79](https://github.com/filipgutica/pluginbench/issues/79)) ([393422d](https://github.com/filipgutica/pluginbench/commit/393422de7f39451ccc98a930a8dcbfb5dc224c64))

## [0.7.1](https://github.com/filipgutica/pluginbench/compare/v0.7.0...v0.7.1) (2026-11-13)


### Bug Fixes

* admit Claude skills that only the user can invoke ([#77](https://github.com/filipgutica/pluginbench/issues/77)) ([23ab9d9](https://github.com/filipgutica/pluginbench/commit/23ab9d97dad3d83360b74b73ed4421ff92754c6c))

## [0.7.0](https://github.com/filipgutica/pluginbench/compare/v0.6.1...v0.7.0) (2026-11-13)


### Features

* admit any Claude CLI version for coding with a warning ([#65](https://github.com/filipgutica/pluginbench/issues/65)) ([0faba74](https://github.com/filipgutica/pluginbench/commit/0faba74d1bed59c481516363ca4ff7ed829ef6c0))
* admit Claude plugins with Claude component rules ([#67](https://github.com/filipgutica/pluginbench/issues/67)) ([03c9d0d](https://github.com/filipgutica/pluginbench/commit/03c9d0d14d3d4a75e3258f5437b254ac86cf5c9a))
* deliver Claude treatments and prove discovery without a model call ([#68](https://github.com/filipgutica/pluginbench/issues/68)) ([3dfeb06](https://github.com/filipgutica/pluginbench/commit/3dfeb067c6b7830d7c0d92c017de97ff22109082))
* **judge:** bind verdicts to the judge CLI version ([#70](https://github.com/filipgutica/pluginbench/issues/70)) ([3bb6f70](https://github.com/filipgutica/pluginbench/commit/3bb6f70e1f16613beb15a9831487d0170d2ae7c7))
* launch Claude coding attempts through the pinned contract ([#72](https://github.com/filipgutica/pluginbench/issues/72)) ([f3478ad](https://github.com/filipgutica/pluginbench/commit/f3478ad6711d6b2889da83f2a29c35bbeb474602))
* validate saved Claude coding token usage on reuse and report ([#71](https://github.com/filipgutica/pluginbench/issues/71)) ([315540a](https://github.com/filipgutica/pluginbench/commit/315540aa9c3cb05ea2fea9e721dbdd86cba64cfa))


### Bug Fixes

* authenticate Claude coding with the subscription token, never an API key ([#69](https://github.com/filipgutica/pluginbench/issues/69)) ([270e180](https://github.com/filipgutica/pluginbench/commit/270e1804cf7738d4b364caf3dc53f38187b22a54))
* clearer compare notes, vanilla in progress lines, explained judge agreement ([#74](https://github.com/filipgutica/pluginbench/issues/74)) ([2c1de6a](https://github.com/filipgutica/pluginbench/commit/2c1de6a3d6bce51976d7e2aead5d3462d1bd4a30))
* **judge:** parse judge evidence with the judge's own harness ([#64](https://github.com/filipgutica/pluginbench/issues/64)) ([1501d64](https://github.com/filipgutica/pluginbench/commit/1501d6406ce1fcb61dbe58641bb31ed07a26ddb6))
* name no harness in the unvalidated usage note of status ([#76](https://github.com/filipgutica/pluginbench/issues/76)) ([53ab15f](https://github.com/filipgutica/pluginbench/commit/53ab15fbbbd6bcbe72d4c6883ff169f1d608bdfe))
* validate reused raw artifacts without parsing JSON ([#73](https://github.com/filipgutica/pluginbench/issues/73)) ([017bd36](https://github.com/filipgutica/pluginbench/commit/017bd36e4764a5ec66cf257cb06105ed8233d7a9))


### Documentation

* document Claude Code as a coding harness ([#75](https://github.com/filipgutica/pluginbench/issues/75)) ([567dd2d](https://github.com/filipgutica/pluginbench/commit/567dd2d574821a4c070ad7805ab6cae70d2d7453))

## [0.6.1](https://github.com/filipgutica/pluginbench/compare/v0.6.0...v0.6.1) (2026-11-12)


### Bug Fixes

* let status use the rebuilt report's token validation ([#62](https://github.com/filipgutica/pluginbench/issues/62)) ([3cc30e4](https://github.com/filipgutica/pluginbench/commit/3cc30e4973d9c37175b779b6f151a9a0ef4862fd))

## [0.6.0](https://github.com/filipgutica/pluginbench/compare/v0.5.1...v0.6.0) (2026-11-12)


### Features

* accept new Codex CLI versions and validate token usage per attempt ([#54](https://github.com/filipgutica/pluginbench/issues/54)) ([0160f18](https://github.com/filipgutica/pluginbench/commit/0160f182838ef2318b3f12de8a2b4ce585169859))
* **judge:** bind verdicts and report bias and token usage ([#56](https://github.com/filipgutica/pluginbench/issues/56)) ([78324ef](https://github.com/filipgutica/pluginbench/commit/78324ef18366ebe7a8c6a521f2d3d5b78287e759))
* make the coding CLI version a run input ([#57](https://github.com/filipgutica/pluginbench/issues/57)) ([8591493](https://github.com/filipgutica/pluginbench/commit/8591493311a0a01c65c77fc2f0009c61ed7b6c52))


### Bug Fixes

* drain active attempts when running a single job ([#53](https://github.com/filipgutica/pluginbench/issues/53)) ([d653259](https://github.com/filipgutica/pluginbench/commit/d6532593c278f03c9c4383513ba33c6f9f534a17))
* explain stops and unconfirmable runs instead of going silent ([#58](https://github.com/filipgutica/pluginbench/issues/58)) ([0994314](https://github.com/filipgutica/pluginbench/commit/0994314834e75c525fb20141a6ebacbf07314b54))
* name the vanilla arm vanilla in report outputs ([#60](https://github.com/filipgutica/pluginbench/issues/60)) ([0541137](https://github.com/filipgutica/pluginbench/commit/0541137d4b1d2545a01af83a76489458d49cd6e8))
* revalidate saved token usage on reuse and report ([#59](https://github.com/filipgutica/pluginbench/issues/59)) ([a22afa7](https://github.com/filipgutica/pluginbench/commit/a22afa72e0dd44dab472baf8aff5166d91fd0fa6))
* run judges and reviews with the Codex standalone install, and refuse unable verdicts ([#55](https://github.com/filipgutica/pluginbench/issues/55)) ([ea5a5b6](https://github.com/filipgutica/pluginbench/commit/ea5a5b6f2bfb4df6ef556a9fcf328f485463fe93))

## [0.5.1](https://github.com/filipgutica/pluginbench/compare/v0.5.0...v0.5.1) (2026-11-11)


### Documentation

* install from PyPI with pipx or uv ([ce546f8](https://github.com/filipgutica/pluginbench/commit/ce546f8a48a3366eb8ded0d1c35e6b8d2a454bda))
* **site:** use the shared site header from @filipgutica/ui 1.34.0 ([e39864d](https://github.com/filipgutica/pluginbench/commit/e39864d34a591425d7aabf0181410af5060c906d))

## [0.5.0](https://github.com/filipgutica/pluginbench/compare/v0.4.0...v0.5.0) (2026-11-11)


### ⚠ BREAKING CHANGES

* leave a mean gate undetermined when an attempt has no value
* skip a measure that is broken on some tasks, and stop when a measure is ready on no task
* `run` takes the config or run directory only as a positional argument. `--config`, `--resume`, `--jobs`, `--guidance-name` and every evaluation flag (`--harness`, `--model`, `--reasoning`, `--guidance`, `--skill`, `--plugin`, `--tasks`, `--task`, `--measure`, `--review-*`, `--repeats`, `--seed`, `--timeout`) are removed; set them in the config. `run --dry-run` prints a summary instead of JSON unless `--json` is given. The plan's `baseline` key is now `vanilla`. examples/evaluation.yaml moved to src/pluginbench/evaluation.example.yaml.

### Features

* accept per-test numbits sidecars for LCOV ([87d8b64](https://github.com/filipgutica/pluginbench/commit/87d8b64a8091c7eac80a12360d28709c2d232501))
* add pluginbench compare to check gates across saved evaluations ([c7031f9](https://github.com/filipgutica/pluginbench/commit/c7031f95a2706244ea2c931facc457713f2bcbe4))
* add status, review and init; take the config only as a positional argument ([eee56a0](https://github.com/filipgutica/pluginbench/commit/eee56a025196a7ad5174fb5fd07a8f1fcae9da6e))
* cache each finished vanilla attempt as soon as it completes ([11c368a](https://github.com/filipgutica/pluginbench/commit/11c368a77c9aeaf39dc2592cdf322b39bef86634))
* check every predictable failure before the first paid call ([e3ff981](https://github.com/filipgutica/pluginbench/commit/e3ff98167b801e92962a5b247f22ec4c0d1be02f))
* compare saved evaluations against declared gates, with overlap passes and a completeness matrix ([eb8ee5e](https://github.com/filipgutica/pluginbench/commit/eb8ee5ea4be229763acb21163cbbed5ffd7131a2))
* **compare:** add paired task bootstrap bounds and sign tests ([291d0ed](https://github.com/filipgutica/pluginbench/commit/291d0ed9430e1dad8473c7c10f8ea911fcd9c0d0))
* **judge:** add blinded pairwise judging of two arms ([fda27cc](https://github.com/filipgutica/pluginbench/commit/fda27cc0318cef3f821f06cd58df777c78498dd0))
* **judge:** prepare a run that has no review packets from its saved snapshots ([5c07532](https://github.com/filipgutica/pluginbench/commit/5c07532808f68a8e9a77eef5ba45e6bedcaf32bc))
* keep attempt states in a SQLite ledger and resume interrupted studies ([65bdb82](https://github.com/filipgutica/pluginbench/commit/65bdb829b230a6ba16e7f6263b962ca209dc4704))
* keep comparison identity and caches when the output folder changes ([02f5d3c](https://github.com/filipgutica/pluginbench/commit/02f5d3c3099e9894af38a1eded1db09909e89e83))
* make true-myth per-test coverage repeatable ([0f4a7eb](https://github.com/filipgutica/pluginbench/commit/0f4a7eb8f33b759d2b9a8953e2b8138883a94747))
* measure redundant added tests on csstree and true-myth with per-test coverage profiles ([721a657](https://github.com/filipgutica/pluginbench/commit/721a6573fe0347183baad84571caa51cbc7aa8e7))
* measure redundant tests from LCOV with a per-test sidecar ([dd7221d](https://github.com/filipgutica/pluginbench/commit/dd7221d36a7dee45158a8af23f832b312fe734ef))
* notify when a detached run starts coding, finishes, or fails ([09b9d60](https://github.com/filipgutica/pluginbench/commit/09b9d6066745257a153cb19bee3db5a50dbaea9d))
* qualify a DeepSWE vanilla screening panel ([942f12c](https://github.com/filipgutica/pluginbench/commit/942f12c5e8c08c9cce9ec76cc1ca5118ad6c45fc))
* record Mocha per-test coverage for csstree ([31576ac](https://github.com/filipgutica/pluginbench/commit/31576acfa4f38e80134bd18983e4d921b85bc101))
* record the run owner in run.lock and stop only its process group ([ccb5e63](https://github.com/filipgutica/pluginbench/commit/ccb5e6398c6290ee779960b3f20a7545daf7d489))
* record Vitest per-test coverage for true-myth ([a7e4df3](https://github.com/filipgutica/pluginbench/commit/a7e4df307c2a951454aff78697e853c32dddcfe5))
* report overlap passes as their own correctness state ([8722cb6](https://github.com/filipgutica/pluginbench/commit/8722cb6907d0ba282aa6baef0d0d0caf869c5d61))
* resume a run directory with pluginbench run and run in the background ([fe88473](https://github.com/filipgutica/pluginbench/commit/fe8847347d449851dccc480e00352bcdb81df70e))
* resume interrupted runs without repeating paid work, and stop them safely ([1e9edbf](https://github.com/filipgutica/pluginbench/commit/1e9edbfc70e098287484c6e30613b0374977fdef))
* share caches and comparison identity across output folders ([57eb5b6](https://github.com/filipgutica/pluginbench/commit/57eb5b6868df0bbcc11ea71a704ebb9cdf24378d))
* show a task × measure × package completeness matrix in reports ([ca2bbb1](https://github.com/filipgutica/pluginbench/commit/ca2bbb1231b307ceb8634a9df533d19341088d81))


### Bug Fixes

* a run can resume after a kill during measurement or a stop during a settings write ([3f1df1f](https://github.com/filipgutica/pluginbench/commit/3f1df1fa784abe49a50157eefa3a2b3711507ec3))
* accept a run path that goes through a parent directory or a symlink ([91ec822](https://github.com/filipgutica/pluginbench/commit/91ec822d6eda7d263e589b13adeb8f95682f30a5))
* accept coverage.py's module-entry line and Linux's extra Oxc binding ([b4f8f5d](https://github.com/filipgutica/pluginbench/commit/b4f8f5d1c6407f74851e6e6e4fbeb5c91b51945d))
* accept the plugins built into the Claude CLI, and name the missing credential variables ([643bdf8](https://github.com/filipgutica/pluginbench/commit/643bdf83ae9cdbba82a41bde7eeb1302fe8da121))
* admit reviewed DeepSWE contracts that omit the collect service ([8957b9a](https://github.com/filipgutica/pluginbench/commit/8957b9acae312c2ca9b973a2559d6e7a6025693d))
* admit reviewed tasks under any umask and parse Fallow's version line ([f169d76](https://github.com/filipgutica/pluginbench/commit/f169d76088e32c25050044f47f54d3f3cf988c47))
* an overlap verdict with no existing test passing is unknown, not a fail ([fd7ff9c](https://github.com/filipgutica/pluginbench/commit/fd7ff9cd51d31268660f3de0537d8fe831285518))
* check loads the saved measurement profiles the way a run does ([47dcd2b](https://github.com/filipgutica/pluginbench/commit/47dcd2ba6353ea91c22f11e4a522f8258097cc91))
* check measurement capacity for the containers that run at once ([b4b0b3f](https://github.com/filipgutica/pluginbench/commit/b4b0b3f8bbaa0af049c5f32a6e566bebe9cc8dda))
* classify a saved overlap fail again when compare or judge reads it ([06a60bb](https://github.com/filipgutica/pluginbench/commit/06a60bb6a96b2fb530b76e38a0ff9beecbf64be2))
* classify withheld results in status the same way as the report ([c97a069](https://github.com/filipgutica/pluginbench/commit/c97a0696b5af487bf9c3a473592c5f32011b77d1))
* close the run ledger when a resume fails before coding, and name the cache when a finished repeat is not cached ([f6e8d2b](https://github.com/filipgutica/pluginbench/commit/f6e8d2bb80ad365a9b3d5ff561cd09e5fabed8f1))
* compare refuses to gate what is not comparable ([454bbdc](https://github.com/filipgutica/pluginbench/commit/454bbdcb2a3c229320c229f78e2bc91cec87d1d7))
* **compare:** refuse incomparable runs and leave doubtful gates undetermined ([63ed7db](https://github.com/filipgutica/pluginbench/commit/63ed7db45ae26b46c88091f1cbf519b64ab27b98))
* count forked subagent usage from Codex 0.167.0 rollouts ([e9f5c8a](https://github.com/filipgutica/pluginbench/commit/e9f5c8aea057003f37d072916b53bbe442ba4137))
* decide lock ownership from this process, not the owner record ([4bdac81](https://github.com/filipgutica/pluginbench/commit/4bdac81680acdacc3b4b2756f0e1ef9f2b2e30af))
* decide whether coding is left after reconciliation, and finish without the vanilla cache ([da0b4af](https://github.com/filipgutica/pluginbench/commit/da0b4af314aa5c47a1fe6c40cc957b35a413dccf))
* default jobs to 2 and cap it at 4 ([f46b052](https://github.com/filipgutica/pluginbench/commit/f46b0527903c8fea85733bfcfc6e7e10a1beefa9))
* deny writes outside the granted roots in the Linux sandbox ([7fef526](https://github.com/filipgutica/pluginbench/commit/7fef52677fd0a7a6d1c180fe8d07cd1470be30ae))
* finish a run interrupted after its last attempt, and test stop in its own session ([5368489](https://github.com/filipgutica/pluginbench/commit/536848915f70ddef278f6dc5cab849c8efded467))
* grade an attempt whose workspace holds a symlink the agent left behind ([febdf03](https://github.com/filipgutica/pluginbench/commit/febdf03dc3dc1f5f26d3d2aedaa4ba2b9703430d))
* **judge:** refuse a tally when a requested judge never started ([4841a09](https://github.com/filipgutica/pluginbench/commit/4841a09978040b089bcb50d6a6a60e672df16013))
* keep a background run alive when its launcher's cgroup ends ([f566e3a](https://github.com/filipgutica/pluginbench/commit/f566e3a830a35d94050fc35db1fd810abe6d3994))
* keep a fail the receipt recorded unless the reward was 0 ([710fde9](https://github.com/filipgutica/pluginbench/commit/710fde9b35355e5e499686322151628c8184a0a9))
* keep a run going when a Harbor worker overruns its budget ([d5edaaf](https://github.com/filipgutica/pluginbench/commit/d5edaaff216bf093e93a9000de304bae45b9696f))
* keep a task's own git parameters, and keep git's error when source qualification fails ([2259438](https://github.com/filipgutica/pluginbench/commit/2259438359fd4e279df58bb025a0aee353fca3e2))
* keep cache lookups working when saved entries are partial, malformed or pruned ([9632e77](https://github.com/filipgutica/pluginbench/commit/9632e7767d91a3cfd03af97e7c489ef8353cef62))
* keep reasons for unmeasured tasks and print every missing-value note ([66fa85d](https://github.com/filipgutica/pluginbench/commit/66fa85dcecc32c31e014816c96927bcf8623bbc8))
* keep same-title JS test identities stable across snapshots ([8e365de](https://github.com/filipgutica/pluginbench/commit/8e365de5208d90d42d48aeaa33bdc29e7a95785b))
* keep saved runs and caches usable when Docker drifts or PluginBench is updated ([d5c81ac](https://github.com/filipgutica/pluginbench/commit/d5c81acfb3f39d348412e7e47eba6056d044d592))
* keep saved runs usable when Docker memory moves or PluginBench is updated ([29c5710](https://github.com/filipgutica/pluginbench/commit/29c5710363a7324e48c3731c092d6db56d71dde9))
* keep the during-collection observer check for profiles from an earlier version ([9474664](https://github.com/filipgutica/pluginbench/commit/9474664288e61a72fb98c3e5bfa93cd0c3bdf927))
* leave a mean gate undetermined when an attempt has no value ([ab3a096](https://github.com/filipgutica/pluginbench/commit/ab3a096047f80f1b5c637528bd50cc5d53feacdd))
* leave the decision to resume with run, and name only the command ([6e199cf](https://github.com/filipgutica/pluginbench/commit/6e199cfcf665663bac893e95e332f689e005ba85))
* let isolated Codex reviews start the code-mode host ([40ed0b8](https://github.com/filipgutica/pluginbench/commit/40ed0b8fae4123032369d3fd7c930a099f77f9f2))
* lift Mocha's hook timeout in the csstree per-test coverage run ([940c8cf](https://github.com/filipgutica/pluginbench/commit/940c8cf6aa060bc43315c6a9495a43852b48dfd5))
* load saved coverage profiles whose inline script is longer than a file name ([fd0de97](https://github.com/filipgutica/pluginbench/commit/fd0de97ec60b1031400138ba7c2472c2cdcde196))
* make earlier builds refuse a run that needs the supplied git identity ([83c793c](https://github.com/filipgutica/pluginbench/commit/83c793c4d4d787daa803c435fb4ce794bbc56a69))
* make status count receipts without totals and never disturb or misread a run ([5556c66](https://github.com/filipgutica/pluginbench/commit/5556c66edc412791b6a20ddd019b833ecf254183))
* measure a task that has no collector instead of refusing the run ([54f2986](https://github.com/filipgutica/pluginbench/commit/54f29867399db650c8d4bfe0a50af467d97115f9))
* measure line changes when an unchanged file is not UTF-8 ([a4dffbe](https://github.com/filipgutica/pluginbench/commit/a4dffbee423d4bcf72cb352e29156a25e31d4812))
* merge same-title JS tests into one per-test identity ([c2e4675](https://github.com/filipgutica/pluginbench/commit/c2e4675d4b8358268c2c004f0579948be50152f9))
* name the measurement profile and the next step when an observer refuses it ([6d82d5f](https://github.com/filipgutica/pluginbench/commit/6d82d5f471f67363eba34ee4e9c9338658cba6ed))
* name the whole missing treatment path, so an unfilled starter config shows its placeholder ([fa5c0fa](https://github.com/filipgutica/pluginbench/commit/fa5c0fab5021684df92828672c6e4b10fde82905))
* offer a resume only where run accepts it, and quote the command ([61675c6](https://github.com/filipgutica/pluginbench/commit/61675c6b553fbe9a1d5c6ea0b7c6403eeddd44bd))
* qualify oracle and nop through the paid export and patch path ([dfd64d0](https://github.com/filipgutica/pluginbench/commit/dfd64d0df7ddeb9c3892745f6620c75d53f4ee69))
* read Rust dep-info that C build scripts continue across lines ([f37ff0e](https://github.com/filipgutica/pluginbench/commit/f37ff0e968fedd3ff66f202bea29a07d96acbc63))
* record a stopped run as stopped, not failed, and lock review before planning ([6bd88d9](https://github.com/filipgutica/pluginbench/commit/6bd88d99bcb76e0f261a743a2e76a18ae03e8016))
* refuse a resume before coding when measurement or review would fail ([2dd3add](https://github.com/filipgutica/pluginbench/commit/2dd3add89f819e7166d938d26f14f9a41330c06f))
* refuse a run given twice to compare and list partly measured tasks with their reasons ([6f70154](https://github.com/filipgutica/pluginbench/commit/6f701543f679f91e151ee199c9e9e04e9a91068f))
* refuse resumes whose task runtime changed, and finish runs with nothing left to code ([c5aad14](https://github.com/filipgutica/pluginbench/commit/c5aad1479aa87608c70416b6a72d58d837d61524))
* register a held lock inside the block that releases it ([2ba1855](https://github.com/filipgutica/pluginbench/commit/2ba1855aba96180f7fa4cc69f9965744c38f087c))
* report a run that stopped during coding, and say that the report is partial ([9ea60af](https://github.com/filipgutica/pluginbench/commit/9ea60afa9c4bd394b0d18a68fab3c98b409dca64))
* resume a run whose measurement was killed ([76ef39e](https://github.com/filipgutica/pluginbench/commit/76ef39ec60190a146b75ce41a1a3775e6b3822d9))
* resume holds run.lock, and every held stop is delivered ([836ec5f](https://github.com/filipgutica/pluginbench/commit/836ec5f2ac3d99ccc5cc4b701b41c6456ba227e5))
* reuse prepared images and vanilla attempts after Docker or PluginBench changes ([e1b1e8c](https://github.com/filipgutica/pluginbench/commit/e1b1e8c85b85afaf609d5bdd6f31eabc6cb8620a))
* save evaluation settings and their binding as one unit ([25a3819](https://github.com/filipgutica/pluginbench/commit/25a38194697107552bffee1427e6d0a6a2ffeda2))
* say why measurement starts again after a kill ([bbbea86](https://github.com/filipgutica/pluginbench/commit/bbbea86c7938d78a11388af68fbabb29063cfb9b))
* say why the dead-code graph is incomplete ([0fd95ee](https://github.com/filipgutica/pluginbench/commit/0fd95ee363c7542e6cf46955da0358088c945378))
* show a killed run as interrupted and say how to resume it ([7ae7634](https://github.com/filipgutica/pluginbench/commit/7ae76340d47c31719938678d4380ddbaac2a02cc))
* show why source qualification failed instead of "docker start failed" ([28b6b1e](https://github.com/filipgutica/pluginbench/commit/28b6b1ee3ba85f3bd69ff4daf19930c0745bdc54))
* show why the commit probe failed instead of "docker start failed" ([5e190a3](https://github.com/filipgutica/pluginbench/commit/5e190a3aa9d2c354cbfcf36d5bb881e1777ee9b0))
* skip a measure that is broken on some tasks, and stop when a measure is ready on no task ([b201e41](https://github.com/filipgutica/pluginbench/commit/b201e41577b12548167a17cb4f28b1d38254c62a))
* skip a saved cache entry whose lock file cannot be opened ([7f2da0e](https://github.com/filipgutica/pluginbench/commit/7f2da0e988262b90ba04edd84d45925cb8d70400))
* skip unreadable or malformed saved cache entries, and count each measurement input's largest container ([0bcaa92](https://github.com/filipgutica/pluginbench/commit/0bcaa9289f3f0c1e7bdc9e2dcc586f1291aaa9a7))
* stop before writing preflight results when the run has moved ([f68b3e2](https://github.com/filipgutica/pluginbench/commit/f68b3e2bba01b30cba40163f3829e6501f00a6a0))
* stop containers a killed attempt left running when the run resumes ([ca084fa](https://github.com/filipgutica/pluginbench/commit/ca084fa2f489208f52ef795d8f69e3d9eab897f2))
* stop on Codex backend failures and keep background runs past their launcher ([01597a8](https://github.com/filipgutica/pluginbench/commit/01597a8c8d04a3ecaa3aa52f09cd61d1845180ae))
* stop the containers a killed attempt left running when the run resumes ([97058dd](https://github.com/filipgutica/pluginbench/commit/97058dddb18e47ef6aa8da722e8e53d506c09a3d))
* stop the run when a Codex session fails before its first model turn ([09eaa0f](https://github.com/filipgutica/pluginbench/commit/09eaa0fe75494810cb5b9d5aca7f44c101c4db47))
* supply a neutral git identity to tasks whose image has none ([008a33d](https://github.com/filipgutica/pluginbench/commit/008a33d7bbbed32c500a3469cdea6615de3fbd8d))
* survive kills during resume and never write to a moved run ([093f526](https://github.com/filipgutica/pluginbench/commit/093f5269dfcc7ec75f3143c49334e0dc4a50edfe))
* unblock Linux evaluations: modes, Fallow version, Oxc binding, coverage line 0 ([9c7ae3f](https://github.com/filipgutica/pluginbench/commit/9c7ae3f86361f77fa3bf220907ebef8cd8805852))
* write no per-test sidecar after a failed sampling run ([944a088](https://github.com/filipgutica/pluginbench/commit/944a088bd1d020bef7e25037166b020cde5d5181))


### Documentation

* align the docs site with the sibling tool pages ([af77f26](https://github.com/filipgutica/pluginbench/commit/af77f262503d2c338c59ef96166025a2fff4cd8f))
* build Astro documentation site in the shared tool frame ([1a8227d](https://github.com/filipgutica/pluginbench/commit/1a8227dbe4dac62aa7ba3d4d5decf04308c6d433))
* correct the csstree same-title group count ([4a54f5a](https://github.com/filipgutica/pluginbench/commit/4a54f5a8fd36aa8fd47f4649401e0d88cfe211e4))
* describe background runs, stop, and resume ([8926e8e](https://github.com/filipgutica/pluginbench/commit/8926e8e028b9fdb06941ca571a3885b627a61379))
* generate references and document reproducible evaluations ([cb044fe](https://github.com/filipgutica/pluginbench/commit/cb044feda94d194d0f1cbe09c2b4fdaba700e06c))
* generate the config reference and metrics glossary, and add a reproduce guide ([e3c7b1a](https://github.com/filipgutica/pluginbench/commit/e3c7b1abfc4280758f7f5845081f63d8513c3651))
* **judge:** say tally checks every requested judge ([7566a69](https://github.com/filipgutica/pluginbench/commit/7566a694ae866a2a98b53c85b063d435400a82eb))
* link the config reference, metrics, and reproduce guide from the README ([ddc9d82](https://github.com/filipgutica/pluginbench/commit/ddc9d825a0c4e08b6dcc4bbf78d871f57c3136a4))
* note AST remapping populations and readiness limit ([cbff228](https://github.com/filipgutica/pluginbench/commit/cbff2286028b8598d2e63a1610aadf9c8b3305ef))
* publish the docs site on the shared tool-site stack ([de2d23f](https://github.com/filipgutica/pluginbench/commit/de2d23f766ea8bb1b500bb55caea98600d995619))
* rewrite the README around install, first run, and limits ([7ce0419](https://github.com/filipgutica/pluginbench/commit/7ce0419745a04d4873c594e91629ad634588ad3d))
* say that resume stops containers a killed attempt left running ([a0abac1](https://github.com/filipgutica/pluginbench/commit/a0abac185180d26e9063af93ae581562cc1d0f45))
* say the default /tmp is read-only in the Linux sandbox ([097dbf0](https://github.com/filipgutica/pluginbench/commit/097dbf0104c65fda550cf485edb8f4ad79b7028a))
* show how to test instructions, skills, and plugins as treatments ([7714455](https://github.com/filipgutica/pluginbench/commit/77144558bf78262fc21fd5f4edde265ceb0f600c))
* **site:** render Markdown samples with the library code block ([64ee8dd](https://github.com/filipgutica/pluginbench/commit/64ee8dd0d9c3189d903fc9d970efa7a094fa98da))
* **site:** rewrite links inside tables too ([389b4bd](https://github.com/filipgutica/pluginbench/commit/389b4bde8466e5a052054fdcc96798fca6545286))
* **site:** wrap install commands, number repeated table names, detect shell continuations exactly ([a8354e1](https://github.com/filipgutica/pluginbench/commit/a8354e130b42a44606e88087275f8292abd04ce6))
* state cache precedence, the earlier-build guarantee and the resume checks as implemented ([119f583](https://github.com/filipgutica/pluginbench/commit/119f583bae80da5f46f9d87555923fb5321fdbbc))
* state how stop treats jobs 1, when broken measures block, and when the host sandbox is needed ([9353654](https://github.com/filipgutica/pluginbench/commit/93536541f292663580052f83b8b0e3c1b1df0737))
* state the guidance size limit and what skill and plugin packages may not contain ([7539b54](https://github.com/filipgutica/pluginbench/commit/7539b548d87edc5195e6305d6c0869b6d4606ca4))
* state the limits of best-effort caching and of the earlier-build refusal ([321c615](https://github.com/filipgutica/pluginbench/commit/321c615670ce649fd14f29bfeea1ac2d9f072f0a))
