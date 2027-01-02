# Changelog

## [4.3.1](https://github.com/mr-devboy/dtek-schedule/compare/v4.3.0...v4.3.1) (2027-01-02)


### Bug Fixes

* open shutdowns page in headed browser ([97a9d48](https://github.com/mr-devboy/dtek-schedule/commit/97a9d48e56f8c144f958f571bbdc03b3f2ca84ac))

## [4.3.0](https://github.com/mr-devboy/dtek-schedule/compare/v4.2.0...v4.3.0) (2027-01-02)


### Features

* load shutdowns page through tailscale exit node ([e20506d](https://github.com/mr-devboy/dtek-schedule/commit/e20506d1c2f1cd759d77f17e79669322d2e296d1))

## [4.2.0](https://github.com/mr-devboy/dtek-schedule/compare/v4.1.0...v4.2.0) (2026-12-30)


### Features

* show unknown time when the schedule is missing on the page ([14b1916](https://github.com/mr-devboy/dtek-schedule/commit/14b1916bdc392ebe6265c88f3612320afc6a23e9))


### Bug Fixes

* skip the run when the schedule is missing on the page ([17fe8ff](https://github.com/mr-devboy/dtek-schedule/commit/17fe8ff61d3f1908f32a0c6ea45af2137133c7ee))


### Code Refactoring

* read shutdowns data from the page instead of matching html ([0528ac8](https://github.com/mr-devboy/dtek-schedule/commit/0528ac8dba9fb235c051dd477b1e7215f97d75d1))

## [4.1.0](https://github.com/mr-devboy/dtek-schedule/compare/v4.0.1...v4.1.0) (2026-12-21)


### Features

* delete service message after pinning ([51b95ca](https://github.com/mr-devboy/dtek-schedule/commit/51b95cac5fb5c1dbba253004b97a07468e0aacf0))

## [4.0.1](https://github.com/mr-devboy/dtek-schedule/compare/v4.0.0...v4.0.1) (2026-12-18)


### Documentation

* align README wording for pinning and strikethrough ([ef03010](https://github.com/mr-devboy/dtek-schedule/commit/ef03010d40b39abbf60d2e97adfa570bcccf59c3))

## [4.0.0](https://github.com/mr-devboy/dtek-schedule/compare/v3.0.2...v4.0.0) (2026-12-18)


### ⚠ BREAKING CHANGES

* the bot pins each new schedule message and unpins its previous one, and Telegram adds a service message for every pin. Set the TELEGRAM_PIN_MESSAGE variable to false to turn pinning off.
* when the schedule changes, the bot sends a new message with outdated intervals struck through instead of replying to the previous one. The state file stores `schedule` instead of `body`, so the first run after the update sends a new message.

### Features

* pin the latest schedule message ([d2e7b56](https://github.com/mr-devboy/dtek-schedule/commit/d2e7b5676a7cde5c222d72bfde3105063d7be08b))
* strike through outdated intervals in a new message ([0d570b2](https://github.com/mr-devboy/dtek-schedule/commit/0d570b293cf9b0cd39df931c91230e75dd34cbfa))


### Code Refactoring

* extract messenger request and json file helpers ([735a69c](https://github.com/mr-devboy/dtek-schedule/commit/735a69c823f5c431a0bfd1286a37433e572728a3))
* split helpers into modules ([fc0e9bf](https://github.com/mr-devboy/dtek-schedule/commit/fc0e9bff63afcb0b2ec9ceda5c0bb8f1215dd2f1))

## [3.0.2](https://github.com/mr-devboy/dtek-schedule/compare/v3.0.1...v3.0.2) (2026-11-24)


### Continuous Integration

* stop creating deployments on schedule runs ([56b1cf4](https://github.com/mr-devboy/dtek-schedule/commit/56b1cf496b1a211607585bff94e916f1c782b3f9))

## [3.0.1](https://github.com/mr-devboy/dtek-schedule/compare/v3.0.0...v3.0.1) (2026-11-15)


### Bug Fixes

* bump playwright for ubuntu 26.04 runner support ([6b1f499](https://github.com/mr-devboy/dtek-schedule/commit/6b1f49916bd83ddce38ebf9879ef50e41626cbe4))

## [3.0.0](https://github.com/mr-devboy/dtek-schedule/compare/v2.3.0...v3.0.0) (2026-11-12)


### ⚠ BREAKING CHANGES

* the notification now contains today's and tomorrow's schedules with new section titles. The state file stores the schedule under `body` instead of `scheduleText`, so the first run after the update replies with a new message. Node.js 24 is required.

### Features

* add tomorrow's schedule to notification ([9e2bf71](https://github.com/mr-devboy/dtek-schedule/commit/9e2bf715de44043acff126ed997fa418be2b6a59))

## [2.3.0](https://github.com/mr-devboy/dtek-schedule/compare/v2.2.1...v2.3.0) (2026-10-25)


### Features

* support multiple addresses via TARGETS variable ([d130089](https://github.com/mr-devboy/dtek-schedule/commit/d130089f19856fae6f6b0a66606d17cd92e5d288))


### Documentation

* describe multiple addresses setup ([1e3f7aa](https://github.com/mr-devboy/dtek-schedule/commit/1e3f7aa5f111e71eff47366d638d0a4a394a51c7))


### Continuous Integration

* cache npm and Playwright browsers ([5907f9f](https://github.com/mr-devboy/dtek-schedule/commit/5907f9febd57aa76f4a25bdacbc2886c48f00ae9))

## [2.2.1](https://github.com/mr-devboy/dtek-schedule/compare/v2.2.0...v2.2.1) (2026-10-19)


### Bug Fixes

* keep last message on transient send errors ([92efeab](https://github.com/mr-devboy/dtek-schedule/commit/92efeab30b2713607ab89acf2ec84c5bb210d8e9))

## [2.2.0](https://github.com/mr-devboy/dtek-schedule/compare/v2.1.0...v2.2.0) (2026-10-06)


### Features

* allow triggering the workflow from an external cron ([e21246a](https://github.com/mr-devboy/dtek-schedule/commit/e21246ac6d7723395bae468d691178c6822d9a20))

## [2.1.0](https://github.com/mr-devboy/dtek-schedule/compare/v2.0.0...v2.1.0) (2026-10-05)


### Features

* extend silent night mode to 22:00-08:00 ([0cb1214](https://github.com/mr-devboy/dtek-schedule/commit/0cb1214098a553d61740d05af3c6e3769c1c81b2))

## [2.0.0](https://github.com/mr-devboy/dtek-schedule/compare/v1.1.1...v2.0.0) (2026-10-05)


### ⚠ BREAKING CHANGES

* the PAT secret is no longer used. Remove it from the repository secrets and revoke the token.
* bot state moved from the artifacts/ folder in main to the artifacts branch. The branch is created on the first run, which sends a new message. Bot commits "chore: update artifacts" no longer land in main.
* when the schedule changes during the day, the bot sends a new message (with a notification) as a reply to the previous one instead of editing a single message per day.

### Features

* replace timestamps emoji and drop seconds ([7c82aa6](https://github.com/mr-devboy/dtek-schedule/commit/7c82aa6b5276d3a842235964440444f8ddab3145))
* reply with a new message when the schedule changes ([6700b11](https://github.com/mr-devboy/dtek-schedule/commit/6700b11ff5e36f397644026a961c03234ce27243))
* store bot state in a separate artifacts branch ([e2ea131](https://github.com/mr-devboy/dtek-schedule/commit/e2ea1319dc9795eab562358165572c30be9c3008))


### Bug Fixes

* close the browser before retrying ([31dc16c](https://github.com/mr-devboy/dtek-schedule/commit/31dc16c5d5a1927f959827e305c3dc1b71af3a0b))
* correct the missing bot token error message ([e0d2705](https://github.com/mr-devboy/dtek-schedule/commit/e0d27059ba6ca60bd1ac0bc847cda4751d823af4))
* exit with non-zero code on failure ([8842841](https://github.com/mr-devboy/dtek-schedule/commit/8842841e5fed6ef3300f9d15c1478baeb13110ad))
* ignore "message is not modified" error ([6cf6431](https://github.com/mr-devboy/dtek-schedule/commit/6cf6431470d958d69ef34807b5f0799487382a00))
* limit shutdowns data retries ([5100b25](https://github.com/mr-devboy/dtek-schedule/commit/5100b25959433855cce2fa308365b08912903bfd))
* remove extra blank line and stray backslash from the message ([5323955](https://github.com/mr-devboy/dtek-schedule/commit/5323955487d06946fcf71da3388c0ec14f014a24))
* report the actual error when schedule generation fails ([f618bf7](https://github.com/mr-devboy/dtek-schedule/commit/f618bf734cb43e4151bc64c8bc1ac6ef747faae4))
* retry sending the same notification ([1fe5e38](https://github.com/mr-devboy/dtek-schedule/commit/1fe5e383f5fb5240133285c9147ddde4ead9a955))
* show a clear error when the group is not found ([ef43656](https://github.com/mr-devboy/dtek-schedule/commit/ef43656e2b5ef027d91fa6297d32452f0d72b517))
* skip the run when there is no schedule for today ([964beec](https://github.com/mr-devboy/dtek-schedule/commit/964beec90a6492f7f79a345543f85bc30185f977))
* use disable_notification for silent night mode ([2b59b0e](https://github.com/mr-devboy/dtek-schedule/commit/2b59b0e646e85d7b9ba178551bb6c301aff959a3))


### Documentation

* link releases in README ([be35642](https://github.com/mr-devboy/dtek-schedule/commit/be356420a776a78cc2cb2083518e37afdd22b178))
* remove yarn and multiple groups sections from README ([3b2ede0](https://github.com/mr-devboy/dtek-schedule/commit/3b2ede03ac7042fcba1af9c1493ccc0636505fc4))
* switch README to informal address and polish wording ([95978ab](https://github.com/mr-devboy/dtek-schedule/commit/95978ab9a9f2c4855576db8ef26fd1ff08069b3b))


### Continuous Integration

* add release-please ([5c287b0](https://github.com/mr-devboy/dtek-schedule/commit/5c287b08d34631b181904efc68a9a82d357344c4))
* keep scheduled workflow enabled via GitHub API ([3396564](https://github.com/mr-devboy/dtek-schedule/commit/339656421aacd41d98c1feb29fccdbfbe67ae7fa))
* replace PAT with GITHUB_TOKEN ([34a5355](https://github.com/mr-devboy/dtek-schedule/commit/34a53551461f54bdcf828bf897d0626674311744))
* use npm ci ([1ab5a4c](https://github.com/mr-devboy/dtek-schedule/commit/1ab5a4caf16bea17ed230b4311b5304be80b9bfa))
