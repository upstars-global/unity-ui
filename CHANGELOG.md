## [1.35.0](https://github.com/upstars-global/unity-ui/compare/v1.34.0...v1.35.0) (2026-12-23)

### 🚀 Features

* **linear-progress:** UN-3477 move progress bar styles to tailwi… ([#54](https://github.com/upstars-global/unity-ui/issues/54))
 ([4976273](https://github.com/upstars-global/unity-ui/commit/497627369d052eb4437a552e5f9383ac405b75bf))



    * feat(linear-progress): UN-3477 move progress bar styles to tailwind preset

    - Replace theme.ts/theme.generated.ts token classes with a tailwind component preset (preset.ts and generated presets for alpa and king)

    - Add gradient-gr-1 gradient token and color preset entry

    - Remove linearProgress from AppConfig, themes and component wiring; UiProgressBar now uses ui-progress-bar class names

    - Update linear-progress story spacing and add fullscreen layout

    * feat(linear-progress): UN-3477 adjust progress track color to neutral-200 with opacity

## [1.34.0](https://github.com/upstars-global/unity-ui/compare/v1.33.0...v1.34.0) (2026-12-17)

### 🚀 Features

* UN-3470 add stepper and modal stepper header ([#53](https://github.com/upstars-global/unity-ui/issues/53))
 ([e873878](https://github.com/upstars-global/unity-ui/commit/e8738788eefc670f17fc588cf120fbcac9d42098))



    * feat: UN-3470 add stepper and modal stepper header

    - Add UiStepper component with theme presets for alpa and king

    - Add UiModalHeaderStepper with back/close actions and stepper progress

    - Export new components and types from the package entry and modal index

    - Add modal story variant and stepper stories

    - Add unit tests for UiStepper and UiModalHeaderStepper

    * feat: UN-3470 add stepper and modal stepper header

    - Add UiStepper component with theme presets for alpa and king

    - Add UiModalHeaderStepper with back/close actions and stepper progress

    - Export new components and types from the package entry and modal index

    - Add modal story variant and stepper stories

    - Add unit tests for UiStepper and UiModalHeaderStepper

    * feat: UN-3470 add modal stepper header body and theme stepper spacing

    - Wrap title/subtitle and stepper in a new `__body` column container in the modal stepper header

    - Move `UiStepper` from below the header row into the header body

    - Adjust stepper default background opacity from 60 to 70 across alpa theme

## [1.33.0](https://github.com/upstars-global/unity-ui/compare/v1.32.0...v1.33.0) (2026-12-10)

### 🚀 Features

* UN-3468 migrate to preset-based styling and add counter ([#52](https://github.com/upstars-global/unity-ui/issues/52))
 ([e62968c](https://github.com/upstars-global/unity-ui/commit/e62968c3aa6cbaf8b992891d52e2a726e04e6906))



    * feat: UN-3468 migrate to preset-based styling and add counter

    - Replace theme-based badge and timer styling with generated Tailwind presets and CSS tokens

    - Add UiCounter component with max capping and tests

    - Badge: add type/state props, leading/trailing icons; timer: add elevated variant, icon, and per-digit layout

    - Timer: show days without seconds above 24h, and tick once per minute while far from expiry

    - Timer: move expired label into the leading label and drop the custom labels prop

    * feat: UN-3468 migrate to preset-based styling and add counter

    - Replace theme-based badge and timer styling with generated Tailwind presets and CSS tokens

    - Add UiCounter component with max capping and tests

    - Badge: add type/state props, leading/trailing icons; timer: add elevated variant, icon, and per-digit layout

    - Timer: show days without seconds above 24h, and tick once per minute while far from expiry

    - Timer: move expired label into the leading label and drop the custom labels prop

    * feat: UN-3468 migrate to preset-based styling and add counter

    - Replace theme-based badge and timer styling with generated Tailwind presets and CSS tokens

    - Add UiCounter component with max capping and tests

    - Badge: add type/state props, leading/trailing icons; timer: add elevated variant, icon, and per-digit layout

    - Timer: show days without seconds above 24h, and tick once per minute while far from expiry

    - Timer: move expired label into the leading label and drop the custom labels prop

    * feat: UN-3468 restyle pending badges and format timer text

    - Change pending badge colors to brand primary with 10% opacity background.

    - Remove padding and border radius from secondary badges.

    - Drop units from timer text in formatTimerText.

    * fix: UN-3468 derive timer units from total milliseconds

    * feat: UN-3468 rename timer and badge standart variant to standard

    - Rename the timer variant `filled` to `standard` in types, component, preset, stories, and generated themes

    - Rename badge CSS tokens and preset keys from `standart` to `standard` across alpa and king themes

    - Change the UiTimer default variant from `filled` to `standard`

    * feat: UN-3468 rename timer dot phase finish to active

## [1.32.0](https://github.com/upstars-global/unity-ui/compare/v1.31.0...v1.32.0) (2026-11-27)

### 🚀 Features

* UN-3466 DS. Modal header, footer and scroll fade ([#50](https://github.com/upstars-global/unity-ui/issues/50))
 ([41c7325](https://github.com/upstars-global/unity-ui/commit/41c7325915dc2172f0885d00102d713d2f7053e4))



    * feat: UN-3466 DS. Modal header, footer and scroll fade

    - Add UiModalHeaderDefault and UiModalFooterDefault components with presets

    - Replace theme-based modal styles with Tailwind presets and CSS tokens

    - Add scroll fade with useScrollFade composable and hideScrollFade option

    - Support hug width, footer types and header slots in ModalCommonSlot

    - Generate per-theme preset files for modal header and footer

    - Ignore knowledge/ directory and add codebase-memory-mcp dependency

    * fix: UN-3466 DS. Modal background uses component token

    * fix: UN-3466 DS. Modal background moves to component token

    - Remove page surface background from modal header and footer presets

    - Wrap modal background token values in rgb() across components and themes

    * feat: UN-3466 DS. Modal header closes its own modal by name

    - Pass modal name from ModalCommonSlot and the story content to UiModalHeaderDefault

    - Close button calls modalApi.close with the modal name before emitting close

    - Add optional modalName prop with docs; without it the topmost modal is closed

    * feat: UN-3466 DS. Modal header title applies subtitle text style

    * feat: UN-3466 DS. Modal header title applies subtitle text style

    * feat: UN-3466 DS. Modal backdrop blocks text selection, content stays selectable

    - Backdrop disables user selection, callout menu and tap highlight

    - Modal content explicitly re-enables text selection and default callout

    - Applied to alpa, king and base modal presets

    * feat: UN-3466 DS. Modal can open with custom props

    - Pass props through Modal.show({ props }) and spread them onto the modal component

    - Make title optional so components can render their own header

    - Add a generic type parameter for typed props

    - Add a story example that passes a note prop

    * feat: UN-3466 DS. Modal scroll fade uses background gradient, scrollable overscroll lock

    - Replace fade pseudo-element mask with a background gradient using the modal background token

    - Apply overscroll-behavior contain only when the scroller overflows

    - Move header close and title color to the secondary foreground token across themes

    * feat: UN-3466 DS. Modal backdrop blurs behind it, background moves to neutral token

    - Adds backdrop blur(6px) to the modal backdrop in base preset and the alpa and king generated presets

    - Alpa backdrop background switches to the neutral-500 token at 0.6 alpha, and the page overlay token drops from 80% to 60%

    * feat: UN-3466 DS. Modal story adds sections content variant and full screen button example

    - Add 'sections' content variant with titled text blocks to the modal story content

    - Add 'Full screen + button' playground example using the sections variant with a single primary button

    - Let playground footer be overridden via overrides.footer

    - Hide status badges for the sections variant

    * feat: UN-3466 DS. Modal box gets shadow, generated presets match

    - Adds box shadow to modal container in base preset

    - Propagates shadow to alpa and king generated presets, using theme-specific shadow values

    - Reindents the `@screen md` block in both generated presets

## [1.30.0](https://github.com/upstars-global/unity-ui/compare/v1.29.1...v1.30.0) (2026-11-17)

### 🚀 Features

* UN-3185 DS. Carousel ([#45](https://github.com/upstars-global/unity-ui/issues/45))
 ([18a45ca](https://github.com/upstars-global/unity-ui/commit/18a45cae8a6db34aa6d148a989d7ab509737e12b))



    * feat: UN-3185 DS. Carousel

## [1.29.1](https://github.com/upstars-global/unity-ui/compare/v1.29.0...v1.29.1) (2026-11-05)

### 🐛 Bug Fixes

* UN-3311 fix line height buttons ([#49](https://github.com/upstars-global/unity-ui/issues/49))
 ([be1db1c](https://github.com/upstars-global/unity-ui/commit/be1db1ca4b85ff2892b881f59b24f82094e2b8a9))



    * fix: UN-3311 fix line height buttons

    * fix: UN-3311 fix line height buttons

## [1.29.0](https://github.com/upstars-global/unity-ui/compare/v1.28.0...v1.29.0) (2026-10-29)

### 🚀 Features

* UN-3186 DS. Containers ([#41](https://github.com/upstars-global/unity-ui/issues/41))
 ([7fb0ba6](https://github.com/upstars-global/unity-ui/commit/7fb0ba613d8c9059bd7051b14cc48a55fb19193b))



    * feat: UN-3186 DS. Containers

## [1.28.0](https://github.com/upstars-global/unity-ui/compare/v1.27.1...v1.28.0) (2026-10-27)

### 🚀 Features

* UN-3209 DS. Buttons update ([#46](https://github.com/upstars-global/unity-ui/issues/46))
 ([00a13a0](https://github.com/upstars-global/unity-ui/commit/00a13a061d07f6da4cec857eda5d1838c8dc23b1))



    * feat: UN-3209 DS. Buttons update

## [1.27.1](https://github.com/upstars-global/unity-ui/compare/v1.27.0...v1.27.1) (2026-10-07)

### 🐛 Bug Fixes

* title fontweight
 ([627ebef](https://github.com/upstars-global/unity-ui/commit/627ebef2a0b47a9a415ba4d1f04a66dc266d5170))



    fix: title fontweight
* title fontweight
 ([ad45f40](https://github.com/upstars-global/unity-ui/commit/ad45f40123670b774ad2d68d450eb941534b2a8f))

## [1.27.0](https://github.com/upstars-global/unity-ui/compare/v1.26.0...v1.27.0) (2026-10-06)

### 🐛 Bug Fixes

* image size
 ([1521cff](https://github.com/upstars-global/unity-ui/commit/1521cff53d156a4ff84adf01475156f46db44e26))


* styles
 ([dc6b5de](https://github.com/upstars-global/unity-ui/commit/dc6b5de42db39224f48e6738b4893f9d713d32ea))



### 🚀 Features

* **UN-3129:** SMCNotification component
 ([542ccd8](https://github.com/upstars-global/unity-ui/commit/542ccd831eced05f92b8e53460e32a7a0ab0c410))



### 🔧 Maintenance

* generate presets
 ([e9031da](https://github.com/upstars-global/unity-ui/commit/e9031dab75cbf74707f6875643dc6a6a1a9b7949))

## [1.26.0](https://github.com/upstars-global/unity-ui/compare/v1.25.4...v1.26.0) (2026-09-24)

### 🚀 Features

* UN-3184 update input and select component ([#40](https://github.com/upstars-global/unity-ui/issues/40))
 ([58539c7](https://github.com/upstars-global/unity-ui/commit/58539c7d9fabc8dc3bf388a9e7b1a46f5c0ea639))



    * feat: UN-3184 update input and select component

    * feat: UN-3184 update input and select component

    * feat: UN-3184 update input and select component

    * feat: UN-3184 update input and select component

    * feat: UN-3184 update input and select component

    * feat: UN-3184 update input and select component

## [1.25.4](https://github.com/upstars-global/unity-ui/compare/v1.25.3...v1.25.4) (2026-09-22)

### 🔧 Maintenance

* UN-3232 test approve flow ([#43](https://github.com/upstars-global/unity-ui/issues/43))
 ([e173b81](https://github.com/upstars-global/unity-ui/commit/e173b8143b6d370cb56051a63f1b4b46e3497622))



    * chore: text approve flow

    * chore: text approve flow

    * chore: text approve flow

    * chore: text approve flow

    * chore: text approve flow

    * chore: UN-3232 add figma connect

## [1.25.3](https://github.com/upstars-global/unity-ui/compare/v1.25.2...v1.25.3) (2026-09-16)

### 🐛 Bug Fixes

* UN-3182 change color naming ([#39](https://github.com/upstars-global/unity-ui/issues/39))
 ([88edd4b](https://github.com/upstars-global/unity-ui/commit/88edd4b8ba2433e80edaa89e323956006c2e5494))



    * fix: UN-3182 change color naming

    * fix: UN-3182 change color naming

## [1.25.2](https://github.com/upstars-global/unity-ui/compare/v1.25.1...v1.25.2) (2026-09-11)

### 🐛 Bug Fixes

* UN-3047 fix install plugin
 ([768a312](https://github.com/upstars-global/unity-ui/commit/768a3123fc6e1ffa6fad1d49cca0475a3b2cc1e2))

## [1.25.1](https://github.com/upstars-global/unity-ui/compare/v1.25.0...v1.25.1) (2026-08-14)

### 🐛 Bug Fixes

* UN-3069 fix button icon size ([#38](https://github.com/upstars-global/unity-ui/issues/38))
 ([5d5d3c7](https://github.com/upstars-global/unity-ui/commit/5d5d3c7e56078f18c457de60af5890238d352213))

## [1.25.0](https://github.com/upstars-global/unity-ui/compare/v1.24.0...v1.25.0) (2026-08-14)

### 🚀 Features

* UN-2993 Structure and optimize tailwind config ([#36](https://github.com/upstars-global/unity-ui/issues/36))
 ([5dacd1f](https://github.com/upstars-global/unity-ui/commit/5dacd1f3ca3317bc1b9ea990014d9b477de28bb6))



    * feat: UN-2993 Structure and optimize tailwind config

    * feat: UN-2993 Structure and optimize tailwind config

## [1.24.0](https://github.com/upstars-global/unity-ui/compare/v1.23.2...v1.24.0) (2026-08-07)

### 🚀 Features

* UN-2222 Create FeSelect component ([#32](https://github.com/upstars-global/unity-ui/issues/32))
 ([da34c94](https://github.com/upstars-global/unity-ui/commit/da34c94724c9df8f9c5df19368361595df069b4a))



    * feat: UN-2222 Create FeSelect component

## [1.23.2](https://github.com/upstars-global/unity-ui/compare/v1.23.1...v1.23.2) (2026-08-06)

### 🐛 Bug Fixes

* UN-3008 fix tooltip arrow ([#34](https://github.com/upstars-global/unity-ui/issues/34))
 ([552e4ec](https://github.com/upstars-global/unity-ui/commit/552e4ecf4a49b5e52a14e66b9e9343363e249448))



    * fix: UN-3008 fix tooltip arrow

## [1.23.1](https://github.com/upstars-global/unity-ui/compare/v1.23.0...v1.23.1) (2026-08-05)

### 🐛 Bug Fixes

* UN-2964 optimize button theme ([#35](https://github.com/upstars-global/unity-ui/issues/35))
 ([e54880e](https://github.com/upstars-global/unity-ui/commit/e54880e9214a791b95b2e8f97a4446302d698834))



    * fix: UN-2964 optimize button theme

    * fix: UN-2964 optimize button theme

## [1.23.0](https://github.com/upstars-global/unity-ui/compare/v1.22.0...v1.23.0) (2026-08-03)

### 🚀 Features

* UN-3002 add font-family load ([#33](https://github.com/upstars-global/unity-ui/issues/33))
 ([6a77c82](https://github.com/upstars-global/unity-ui/commit/6a77c8298b2bf011eda4d65494affb9fdb0fa46b))

## [1.22.0](https://github.com/upstars-global/unity-ui/compare/v1.21.0...v1.22.0) (2026-07-24)

### 🚀 Features

* UN-2226 Create FeSwitch component ([#31](https://github.com/upstars-global/unity-ui/issues/31))
 ([9f13b1f](https://github.com/upstars-global/unity-ui/commit/9f13b1f303159625007d6ef1742550d3dabca500))

## [1.21.0](https://github.com/upstars-global/unity-ui/compare/v1.20.0...v1.21.0) (2026-07-22)

### 🚀 Features

* UN-2952 button updates ([#30](https://github.com/upstars-global/unity-ui/issues/30))
 ([055d211](https://github.com/upstars-global/unity-ui/commit/055d211c25f83842436417456129a0f8c4396c70))



    * feat: UN-2952 button updates

## [1.20.0](https://github.com/upstars-global/unity-ui/compare/v1.19.0...v1.20.0) (2026-07-16)

### 🚀 Features

* UN-2227 Create FeRadioBox component ([#29](https://github.com/upstars-global/unity-ui/issues/29))
 ([6e3702a](https://github.com/upstars-global/unity-ui/commit/6e3702ac968d771d99806fea3dde21e422d9d7e0))

## [1.19.0](https://github.com/upstars-global/unity-ui/compare/v1.18.0...v1.19.0) (2026-07-10)

### 🚀 Features

* UN-2225 Create FeCheckbox component ([#28](https://github.com/upstars-global/unity-ui/issues/28))
 ([4441daf](https://github.com/upstars-global/unity-ui/commit/4441daf1e4b0eb7a134578a9ccf3bf266c76f8e1))



    * feat: UN-2225 Create FeCheckbox component

    * feat: UN-2225 Create FeCheckbox component

    * feat: UN-2225 Create FeCheckbox component

## [1.17.0](https://github.com/upstars-global/unity-ui/compare/v1.16.1...v1.17.0) (2026-06-26)

### 🚀 Features

* UN-2190 update tailwind config for implement colors and typography ([#25](https://github.com/upstars-global/unity-ui/issues/25))
 ([e64d43a](https://github.com/upstars-global/unity-ui/commit/e64d43a8f717e3d706fba723800ea05c77a0d25f))



    * feat: UN-2190 update tailwind config for implement colors and typography

    * feat: UN-2190 update tailwind config for implement colors and typography

    * feat: UN-2190 update tailwind config for implement colors and typography

    * fix: UN-2857 Fix Ui/Ux bugs after review by design

    * feat: UN-2190 update tailwind config for implement colors and typography

    * feat: UN-2190 update tailwind config for implement colors and typography

    * feat: UN-2190 update tailwind config for implement colors and typography

## [1.16.1](https://github.com/upstars-global/unity-ui/compare/v1.16.0...v1.16.1) (2026-06-18)

### 🐛 Bug Fixes

* UN-2857 Fix Ui/Ux bugs after review by design ([#26](https://github.com/upstars-global/unity-ui/issues/26))
 ([7004b4f](https://github.com/upstars-global/unity-ui/commit/7004b4f26c70185b050488d6b772f7efa4a3d41a))



    * fix: UN-2857 Fix Ui/Ux bugs after review by design

## [1.16.0](https://github.com/upstars-global/unity-ui/compare/v1.15.1...v1.16.0) (2026-06-12)

### 🚀 Features

* UN-2207 Reusable Modal Component ([#22](https://github.com/upstars-global/unity-ui/issues/22))
 ([31203a1](https://github.com/upstars-global/unity-ui/commit/31203a1dec3760d2c82acd7b3bb5a15936d1000f))



    * feat: UN-2207 Reusable Modal Component
* UN-2223 Create FeTextarea component ([#24](https://github.com/upstars-global/unity-ui/issues/24))
 ([067b852](https://github.com/upstars-global/unity-ui/commit/067b852ffae6d2cfd1912d8b2385271c2581bae7))



    * feat: UN-2221 Create FeInput component

## [1.15.0](https://github.com/upstars-global/unity-ui/compare/v1.14.0...v1.15.0) (2026-05-11)

### 🚀 Features

* UN-2308 Migrate FeCard components ([#20](https://github.com/upstars-global/unity-ui/issues/20))
 ([e50e9cb](https://github.com/upstars-global/unity-ui/commit/e50e9cbf68d3f36fc2814bf7d54052869fc8d1ef))

## [1.14.0](https://github.com/upstars-global/unity-ui/compare/v1.13.1...v1.14.0) (2026-04-22)

### 🚀 Features

* UN-2284 Migrate ProgressBar Component ([#19](https://github.com/upstars-global/unity-ui/issues/19))
 ([fa0283e](https://github.com/upstars-global/unity-ui/commit/fa0283e31629ca7fa9e2366f08c0bd92d35b2d39))



    * feat: UN-2284 Migrate ProgressBar Component

## [1.13.1](https://github.com/upstars-global/unity-ui/compare/v1.13.0...v1.13.1) (2026-04-21)

### ⏪ Reverts

* Revert "feat: UN-2284 Migrate ProgressBar Component"
 ([e5f14c1](https://github.com/upstars-global/unity-ui/commit/e5f14c180d7c7f1d22ba2bb8d24c53441ae2feef))



    This reverts commit 61ad80bf3ff370532551054219413d679e341b27.

## [1.13.0](https://github.com/upstars-global/unity-ui/compare/v1.12.0...v1.13.0) (2026-04-21)

### 🚀 Features

* UN-2284 Migrate ProgressBar Component
 ([61ad80b](https://github.com/upstars-global/unity-ui/commit/61ad80bf3ff370532551054219413d679e341b27))

## [1.12.0](https://github.com/upstars-global/unity-ui/compare/v1.11.0...v1.12.0) (2026-04-21)

### 🚀 Features

* UN-2598 Migrate Notifications component ([#17](https://github.com/upstars-global/unity-ui/issues/17))
 ([460ab27](https://github.com/upstars-global/unity-ui/commit/460ab27b20dd1a18abca3f90232edababd6c592c))



    * feat: UN-2598 Migrate Notifications component

## [1.11.0](https://github.com/upstars-global/unity-ui/compare/v1.10.0...v1.11.0) (2026-04-20)

### 🚀 Features

* UN-2285 Migrate ProgressBarRadial Component ([#18](https://github.com/upstars-global/unity-ui/issues/18))
 ([fcd5dca](https://github.com/upstars-global/unity-ui/commit/fcd5dca5a885d82f435291b504b4f24dc1bea105))



    * feat: UN-2285 Migrate ProgressBarRadial Component

## [1.10.0](https://github.com/upstars-global/unity-ui/compare/v1.9.0...v1.10.0) (2026-04-08)

### 🚀 Features

* UN-2258 Create FeAccordion component ([#15](https://github.com/upstars-global/unity-ui/issues/15))
 ([e626cfa](https://github.com/upstars-global/unity-ui/commit/e626cfa88a77aeac4d07a79702cbf3086cfdd1ef))



    * feat: UN-2258 Create FeAccordion component

## [1.9.0](https://github.com/upstars-global/unity-ui/compare/v1.8.0...v1.9.0) (2026-04-06)

### 🚀 Features

* UN-2208 Reusable Tooltip Component ([#14](https://github.com/upstars-global/unity-ui/issues/14))
 ([c6facbe](https://github.com/upstars-global/unity-ui/commit/c6facbeaba40e36c95360f5526749812035963f7))



    * feat: UN-2208 Reusable Tooltip Component

    * feat: UN-2208 fix colors

## [1.8.0](https://github.com/upstars-global/unity-ui/compare/v1.7.1...v1.8.0) (2026-04-06)

### 🚀 Features

* UN-2291 Migrate Timer Component ([#16](https://github.com/upstars-global/unity-ui/issues/16))
 ([a778f5c](https://github.com/upstars-global/unity-ui/commit/a778f5c2070a962c35746ce1812a11cd20e10095))



    * frat: UN-2291 Migrate Timer Component

## [1.7.1](https://github.com/upstars-global/unity-ui/compare/v1.7.0...v1.7.1) (2026-04-06)

### ⏪ Reverts

* Revert "feat: UN-2258 Create FeAccordion component"
 ([f4bea93](https://github.com/upstars-global/unity-ui/commit/f4bea9351841d3bde4d06524ecd688356717a8c3))



    This reverts commit 619b3e9c4487772b157acafd7db8f9691b2c6b35.

## [1.7.0](https://github.com/upstars-global/unity-ui/compare/v1.6.0...v1.7.0) (2026-04-06)

### 🚀 Features

* UN-2258 Create FeAccordion component
 ([619b3e9](https://github.com/upstars-global/unity-ui/commit/619b3e9c4487772b157acafd7db8f9691b2c6b35))

## [1.6.0](https://github.com/upstars-global/unity-ui/compare/v1.5.0...v1.6.0) (2026-03-27)

### 🚀 Features

* UN-2547 Create reusable Badges component
 ([c1f757c](https://github.com/upstars-global/unity-ui/commit/c1f757cdd338eecbbd7705a34c3f1ce9903c111d))


* UN-2547 Create reusable Badges component
 ([2697eaf](https://github.com/upstars-global/unity-ui/commit/2697eaf171dd4d4b57c907377c71e3e622a5533b))


* UN-2547 Create reusable Badges component
 ([ed073ba](https://github.com/upstars-global/unity-ui/commit/ed073ba8a14ad1c8ca7aa9a68da442e5cd2599c8))


* UN-2547 Create reusable Badges component
 ([54ad060](https://github.com/upstars-global/unity-ui/commit/54ad060c77de8d1e029a84effaf3e67e82c12569))


* UN-2547 Create reusable Badges component
 ([9cc1af7](https://github.com/upstars-global/unity-ui/commit/9cc1af7cd4efa1a3fd846fa244ef48966b7e07a8))


* UN-2547 Create reusable Badges component
 ([b743307](https://github.com/upstars-global/unity-ui/commit/b7433071b09027800b63e396fc663af1024aa2de))

## [1.5.0](https://github.com/upstars-global/unity-ui/compare/v1.4.0...v1.5.0) (2026-03-27)

### 🚀 Features

* UN-2189 4-Create reusable button component, UN-2192 7-Create reusable Link component
 ([f609976](https://github.com/upstars-global/unity-ui/commit/f609976fb4558ced9388d8ab3d9036e249d22fa7))


* UN-2189 4-Create reusable button component, UN-2192 7-Create reusable Link component
 ([9908a3b](https://github.com/upstars-global/unity-ui/commit/9908a3b379f91cc13170a48fa1ef429d258cb932))


* UN-2189 4-Create reusable button component, UN-2192 7-Create reusable Link component
 ([528039e](https://github.com/upstars-global/unity-ui/commit/528039ebfa254a3d5c56de905e3364a0b213279f))


* UN-2189 4-Create reusable button component, UN-2192 7-Create reusable Link component
 ([696052e](https://github.com/upstars-global/unity-ui/commit/696052ea8b0c4187c54a8b1981a9ae319d724d6f))


* UN-2189 4-Create reusable button component, UN-2192 7-Create reusable Link component
 ([3704638](https://github.com/upstars-global/unity-ui/commit/3704638485b25af2b04d63857092c35901bfa4f7))


* UN-2189 4-Create reusable button component, UN-2192 7-Create reusable Link component
 ([1905892](https://github.com/upstars-global/unity-ui/commit/19058925346e39a27f1456ffda1d935bb30744c5))


* UN-2189 4-Create reusable button component, UN-2192 7-Create reusable Link component
 ([80e7c1d](https://github.com/upstars-global/unity-ui/commit/80e7c1de28cb166624b5c6d90dd9c2810ef6fa09))

## [1.4.0](https://github.com/upstars-global/unity-ui/compare/v1.3.0...v1.4.0) (2026-03-20)

### 🚀 Features

* UN-2471 config themes for using in products
 ([03d968d](https://github.com/upstars-global/unity-ui/commit/03d968d75f26c91a0769abc10626b21c7b3429a1))

## [1.3.0](https://github.com/upstars-global/unity-ui/compare/v1.2.0...v1.3.0) (2026-03-13)

### 🚀 Features

* UN-2188 add icon component
 ([ae14c6a](https://github.com/upstars-global/unity-ui/commit/ae14c6a353f7233df8b65f22fb90806ce0ccf834))


* UN-2188 add icon component
 ([63c003a](https://github.com/upstars-global/unity-ui/commit/63c003a4cf4bbb74b4dfd414063b7ed2dfb56169))



### 📖 Documentation

* add installation instructions for dependent projects (local and GitLab CI)
 ([33e1183](https://github.com/upstars-global/unity-ui/commit/33e1183e182d88bfb95ba152de40e07b33cde36a))

## [1.2.0](https://github.com/upstars-global/unity-ui/compare/v1.1.1...v1.2.0) (2026-03-06)

### 🚀 Features

* UN-2185 Define base variables
 ([8d8d687](https://github.com/upstars-global/unity-ui/commit/8d8d6870c6ef020851e7e9109253b199eea52dee))


* UN-2185 Define base variables
 ([89aaebf](https://github.com/upstars-global/unity-ui/commit/89aaebfaf311ae6e00b50dc4b806077cebc7e4da))

## [1.1.1](https://github.com/upstars-global/unity-ui/compare/v1.1.0...v1.1.1) (2026-03-06)

### 🐛 Bug Fixes

* test semantic release
 ([b4881be](https://github.com/upstars-global/unity-ui/commit/b4881be3a06ed76744508fdbbd187703fa1601fc))



### 🔧 Maintenance

* add changelog template and update release configuration for versioning
 ([5171548](https://github.com/upstars-global/unity-ui/commit/5171548006ab49349a5041c09ceb40615dcbd1ca))


* add changelog template and update release configuration for versioning
 ([4105858](https://github.com/upstars-global/unity-ui/commit/4105858ffa7c90117dcef8dfc64430689bc6fb96))


* Add GitHub Actions workflow for package publishing ([#7](https://github.com/upstars-global/unity-ui/issues/7))
 ([20f2ee1](https://github.com/upstars-global/unity-ui/commit/20f2ee1141603c67229d12cd55eab5fbe06c4568))



    * Add GitHub Actions workflow for package publishing

    - Set up `.github/workflows/publish-github-packages.yml` for publishing to GitHub Packages.

    - Introduced empty root entry (`index.ts`) for modular imports.

    - Added basic test coverage in `index.test.ts` to verify root entry behavior.

    - Updated dependencies in `yarn.lock`.

    - Introduced themes `king` and `alpa` with respective Tailwind CSS imports.

    * Configure build system and prepare package for publishing

    - Added `vite-plugin-dts` for TypeScript declarations.

    - Updated Vite config to support multiple entry points and library builds.

    - Updated `package.json` with metadata, export map, and prepublish script.

    - Renamed package to `@upstars/ui-kit` and bumped version to `0.1.0`.

    - Updated README with usage, development, and release instructions.

    * Update Chromatic CI workflow to include `public-package` branch

    * Support per-component entry points and exports

    - Updated Vite config to dynamically collect and define component-level entry points from `src/components`.

    - Extended `package.json` export map to include `./components/*` for individual component exports.

    - Updated README with information on `<ComponentName>` publishing structure.

    * Migrate package and workflows to `@upstars-global`, enable `semantic-release`, and streamline publishing

    * Remove `public-package` branch from release workflow triggers
* **release:** 1.1.1 [skip ci]
 ([2834b51](https://github.com/upstars-global/unity-ui/commit/2834b51e72ef4a98d80257297a6f5a83f5bf1d4c))


* remove redundant @octokit/auth-app installation step in release workflow and update dependencies
 ([2a8c175](https://github.com/upstars-global/unity-ui/commit/2a8c175af97735a4dba43f5438ee50829e523717))


* rename package to `@upstars-global/unity-ui` and update references
 ([b6a2374](https://github.com/upstars-global/unity-ui/commit/b6a237443510f52356a5956ec7bda59ac0d7a342))

## [1.1.1](https://github.com/upstars-global/unity-ui/compare/v1.1.0...v1.1.1) (2026-03-06)

### 🐛 Bug Fixes

* test semantic release
 ([b4881be](https://github.com/upstars-global/unity-ui/commit/b4881be3a06ed76744508fdbbd187703fa1601fc))



### 🔧 Maintenance

* add changelog template and update release configuration for versioning
 ([5171548](https://github.com/upstars-global/unity-ui/commit/5171548006ab49349a5041c09ceb40615dcbd1ca))


* add changelog template and update release configuration for versioning
 ([4105858](https://github.com/upstars-global/unity-ui/commit/4105858ffa7c90117dcef8dfc64430689bc6fb96))


* Add GitHub Actions workflow for package publishing ([#7](https://github.com/upstars-global/unity-ui/issues/7))
 ([20f2ee1](https://github.com/upstars-global/unity-ui/commit/20f2ee1141603c67229d12cd55eab5fbe06c4568))



    * Add GitHub Actions workflow for package publishing

    - Set up `.github/workflows/publish-github-packages.yml` for publishing to GitHub Packages.

    - Introduced empty root entry (`index.ts`) for modular imports.

    - Added basic test coverage in `index.test.ts` to verify root entry behavior.

    - Updated dependencies in `yarn.lock`.

    - Introduced themes `king` and `alpa` with respective Tailwind CSS imports.

    * Configure build system and prepare package for publishing

    - Added `vite-plugin-dts` for TypeScript declarations.

    - Updated Vite config to support multiple entry points and library builds.

    - Updated `package.json` with metadata, export map, and prepublish script.

    - Renamed package to `@upstars/ui-kit` and bumped version to `0.1.0`.

    - Updated README with usage, development, and release instructions.

    * Update Chromatic CI workflow to include `public-package` branch

    * Support per-component entry points and exports

    - Updated Vite config to dynamically collect and define component-level entry points from `src/components`.

    - Extended `package.json` export map to include `./components/*` for individual component exports.

    - Updated README with information on `<ComponentName>` publishing structure.

    * Migrate package and workflows to `@upstars-global`, enable `semantic-release`, and streamline publishing

    * Remove `public-package` branch from release workflow triggers
* remove redundant @octokit/auth-app installation step in release workflow and update dependencies
 ([2a8c175](https://github.com/upstars-global/unity-ui/commit/2a8c175af97735a4dba43f5438ee50829e523717))
