# Changelog

## [0.20.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.19.2...v0.20.0) (2026-12-17)


### ⚠ BREAKING CHANGES

* The `mapType` prop on `MapView` and `NavigationView` now expects `MapType` instead of `MapViewType`. Passing a `MapViewType` will fail to compile. Update your code to pass a `MapType` value instead. See MIGRATING.md for upgrade instructions.

### Features

* **android:** open the app when the navigation notification is tapped ([#741](https://github.com/googlemaps/react-native-navigation-sdk/issues/741)) ([fd3b32c](https://github.com/googlemaps/react-native-navigation-sdk/commit/fd3b32c2a96c9597649d811e65cea47023b49a94))


### Bug Fixes

* type mapType prop as MapType ([#734](https://github.com/googlemaps/react-native-navigation-sdk/issues/734)) ([cb00481](https://github.com/googlemaps/react-native-navigation-sdk/commit/cb004814a38d032a3b0bbe2cb280311bfa8e4c8d))

## [0.19.2](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.19.1...v0.19.2) (2026-12-10)


### Features

* upgrade iOS SDK to 11.4.0 ([#733](https://github.com/googlemaps/react-native-navigation-sdk/issues/733)) ([b371bfd](https://github.com/googlemaps/react-native-navigation-sdk/commit/b371bfdb643e9302c2dab3fdc33464837dcf5aa1))


### Bug Fixes

* complete R8 keep rules for Nav SDK 8.1.0 ([#732](https://github.com/googlemaps/react-native-navigation-sdk/issues/732)) ([fc9d07c](https://github.com/googlemaps/react-native-navigation-sdk/commit/fc9d07ce41dd9ef31f2ce58221f166ec8861fc03))

## [0.19.1](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.19.0...v0.19.1) (2026-11-13)


### Features

* add Expo config plugin ([#709](https://github.com/googlemaps/react-native-navigation-sdk/issues/709)) ([1ce1b2f](https://github.com/googlemaps/react-native-navigation-sdk/commit/1ce1b2fe1676760ea55edeefe1c4ca4760a37e1a))
* add token routing and Android SDK 8.1.0 ([#712](https://github.com/googlemaps/react-native-navigation-sdk/issues/712)) ([7d0a2a5](https://github.com/googlemaps/react-native-navigation-sdk/commit/7d0a2a555cd579f6bb2836555cc06822e6d7f8b0))

## [0.19.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.18.0...v0.19.0) (2026-11-05)


### ⚠ BREAKING CHANGES

* Raise the minimum iOS version to 17.0 for iOS Navigation SDK 11.3.0. On iOS, duplicate waypoints resolve with `RouteStatus.DUPLICATE_WAYPOINTS_ERROR` instead of `RouteStatus.UNKNOWN`, and waypoints are not sent to the SDK when `routeTokenOptions` is set. See `MIGRATING.md` for upgrade instructions.
* Remove `DisplayOptions.showStopSigns` and `showTrafficLights` on both platforms. Remove these fields from destination options. Add handling for the new `RouteStatus.ROUTING_TIMEOUT` result. Android terrain maps now fall back to normal maps during navigation. See `MIGRATING.md` for upgrade instructions and build requirements.

### Features

* upgrade Android Navigation SDK to 8.0.0 ([#688](https://github.com/googlemaps/react-native-navigation-sdk/issues/688)) ([cedbdc1](https://github.com/googlemaps/react-native-navigation-sdk/commit/cedbdc1e1681c51f105f6bfa84e7b3dd17c1a538))
* upgrade ios Navigation SDK to 11.3.0 ([#697](https://github.com/googlemaps/react-native-navigation-sdk/issues/697)) ([aed33ea](https://github.com/googlemaps/react-native-navigation-sdk/commit/aed33ea05048b51ffbd059717dd05b7adc8f5fce))

## [0.18.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.17.3...v0.18.0) (2026-10-16)


### ⚠ BREAKING CHANGES

* expose turn-by-turn event payloads ([#678](https://github.com/googlemaps/react-native-navigation-sdk/issues/678))

### Features

* expose turn-by-turn event payloads ([#678](https://github.com/googlemaps/react-native-navigation-sdk/issues/678)) ([b50240a](https://github.com/googlemaps/react-native-navigation-sdk/commit/b50240a05c9d0554b8ddaa442dd5eb46721d9625))


### Bug Fixes

* **android:** drop the unused kotlin-android plugin ([#644](https://github.com/googlemaps/react-native-navigation-sdk/issues/644)) ([b5c8bb6](https://github.com/googlemaps/react-native-navigation-sdk/commit/b5c8bb6eef91e45ae0f46f3cbb458f83a002821f))

## [0.17.3](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.17.2...v0.17.3) (2026-09-18)


### Bug Fixes

* **ios:** apply the travel mode to the navigation session ([#656](https://github.com/googlemaps/react-native-navigation-sdk/issues/656)) ([e1e923c](https://github.com/googlemaps/react-native-navigation-sdk/commit/e1e923cf483f847d9a83ff533cf2dfab2fd06bb9))
* preferred heading int conversion ([#657](https://github.com/googlemaps/react-native-navigation-sdk/issues/657)) ([f3597b9](https://github.com/googlemaps/react-native-navigation-sdk/commit/f3597b9d62d1e23c8ebbfc8044818089a5389a43))

## [0.17.2](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.17.1...v0.17.2) (2026-09-15)


### Features

* add support for audio guidance settings ([#643](https://github.com/googlemaps/react-native-navigation-sdk/issues/643)) ([af5bdda](https://github.com/googlemaps/react-native-navigation-sdk/commit/af5bddafb911f5fbe89130c4c162ac2004d3333a))
* android auto improvements ([#626](https://github.com/googlemaps/react-native-navigation-sdk/issues/626)) ([4f4c400](https://github.com/googlemaps/react-native-navigation-sdk/commit/4f4c400fa72100f67c883437dad7d798841827ab))
* upgrade ios sdk to 11.1.0 ([#650](https://github.com/googlemaps/react-native-navigation-sdk/issues/650)) ([6bac610](https://github.com/googlemaps/react-native-navigation-sdk/commit/6bac610352447367d53d42cb843a30028098cb30))


### Bug Fixes

* avoid npe by checking map controller state in nav view module ([#651](https://github.com/googlemaps/react-native-navigation-sdk/issues/651)) ([19171a8](https://github.com/googlemaps/react-native-navigation-sdk/commit/19171a8e90e98f82c5c44eea1a527ceed9908655))
* call Navigator#cleanup() during cleanup on Android to release location updates ([#635](https://github.com/googlemaps/react-native-navigation-sdk/issues/635)) ([036c83e](https://github.com/googlemaps/react-native-navigation-sdk/commit/036c83ec9bb0d8b4054d90ffd378b8f8297601d1))
* resolve Android 16 KB page-size compatibility warning ([#652](https://github.com/googlemaps/react-native-navigation-sdk/issues/652)) ([95f5137](https://github.com/googlemaps/react-native-navigation-sdk/commit/95f51373097f9e6897287f4dd1a0119cc7b75a26))

## [0.17.1](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.17.0...v0.17.1) (2026-08-31)


### Features

* migration to SPM only and iOS SDK update to 11.0.0 ([#637](https://github.com/googlemaps/react-native-navigation-sdk/issues/637)) ([e84c074](https://github.com/googlemaps/react-native-navigation-sdk/commit/e84c0745c98c83f20600768fe2e0535681c1ebfb))

## [0.17.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.16.3...v0.17.0) (2026-08-25)


### ⚠ BREAKING CHANGES

* upgrade android sdk to 7.9.0 and ios sdk to 10.15.0 ([#621](https://github.com/googlemaps/react-native-navigation-sdk/issues/621)) — minimum supported React Native version is now `0.87.0`, and Kotlin Gradle Plugin `2.3.0+` (`2.3.21` tested) is now required. See [MIGRATING.md](./MIGRATING.md#migrating-from-016x-to-017x) for upgrade steps.
* correct pixels for android auto padding ([#630](https://github.com/googlemaps/react-native-navigation-sdk/issues/630))
* unify map padding to use density-independent pixels ([#628](https://github.com/googlemaps/react-native-navigation-sdk/issues/628))

### Features

* unify map padding to use density-independent pixels ([#628](https://github.com/googlemaps/react-native-navigation-sdk/issues/628)) ([fcf583f](https://github.com/googlemaps/react-native-navigation-sdk/commit/fcf583f0cd69b48bb36436c5bc1eecfbadf3d464))
* upgrade android sdk to 7.9.0 and ios sdk to 10.15.0 ([#621](https://github.com/googlemaps/react-native-navigation-sdk/issues/621)) ([846e27f](https://github.com/googlemaps/react-native-navigation-sdk/commit/846e27fec7ca386b70484d7187712707b0bfce8a))


### Bug Fixes

* correct pixels for android auto padding ([#630](https://github.com/googlemaps/react-native-navigation-sdk/issues/630)) ([b8ec4ff](https://github.com/googlemaps/react-native-navigation-sdk/commit/b8ec4ff7a599aedc4b00e4dd28ee846fdaacf35c))
* remove NavView fragment via the FragmentManager it is attached to ([#625](https://github.com/googlemaps/react-native-navigation-sdk/issues/625)) ([8c264b5](https://github.com/googlemaps/react-native-navigation-sdk/commit/8c264b57dd684085161396e8eb379f7aadb717ef))
* tear down iOS NavView on Fabric invalidate so the map releases location ([#632](https://github.com/googlemaps/react-native-navigation-sdk/issues/632)) ([651416e](https://github.com/googlemaps/react-native-navigation-sdk/commit/651416e76d54a1b9e2a53b39915ef6b1fcedeb1e))

## [0.16.3](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.16.2...v0.16.3) (2026-06-12)


### Bug Fixes

* enable android turn by turn events on background ([#613](https://github.com/googlemaps/react-native-navigation-sdk/issues/613)) ([90f5fb5](https://github.com/googlemaps/react-native-navigation-sdk/commit/90f5fb50e568e58e0adb59d8f188ae8517ca6d75))

## [0.16.2](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.16.1...v0.16.2) (2026-06-10)


### Features

* add marker rotation anchor support ([#608](https://github.com/googlemaps/react-native-navigation-sdk/issues/608)) ([4372c96](https://github.com/googlemaps/react-native-navigation-sdk/commit/4372c96c24a6019bc80fdd50d74155997f93b3f2))

## [0.16.1](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.16.0...v0.16.1) (2026-05-25)


### Features

* upgrade Android SDK to 7.6.1 ([#601](https://github.com/googlemaps/react-native-navigation-sdk/issues/601)) ([fee8ad9](https://github.com/googlemaps/react-native-navigation-sdk/commit/fee8ad927fd244ae3abd55f9b3f58c8d450cb6be))
* upgrade iOS SDK to 10.13.0 ([#602](https://github.com/googlemaps/react-native-navigation-sdk/issues/602)) ([6ec3ab6](https://github.com/googlemaps/react-native-navigation-sdk/commit/6ec3ab6c89929d506236cfc34e114ecdc48051b7))

## [0.16.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.15.3...v0.16.0) (2026-05-25)


### ⚠ BREAKING CHANGES

* speedLimitIconEnabled and speedometerEnabled prop value now defaults to false to match the platform SDK implementations.

### Bug Fixes

* change the fabric codegen defaults to match the native SDKs ([#596](https://github.com/googlemaps/react-native-navigation-sdk/issues/596)) ([420a5fe](https://github.com/googlemaps/react-native-navigation-sdk/commit/420a5fe2952eab5243f2f97a9f119826e418e054))

## [0.15.3](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.15.2...v0.15.3) (2026-05-19)


### Bug Fixes

* prop handling on native Android implementation ([#592](https://github.com/googlemaps/react-native-navigation-sdk/issues/592)) ([931f23c](https://github.com/googlemaps/react-native-navigation-sdk/commit/931f23c456c4368f201b5bc7cce885fb27bf0e1d))

## [0.15.2](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.15.1...v0.15.2) (2026-05-03)


### Features

* internal usage attribution ID ([#581](https://github.com/googlemaps/react-native-navigation-sdk/issues/581)) ([c754ade](https://github.com/googlemaps/react-native-navigation-sdk/commit/c754ade4ffbf78ecc6ef80407195b871cb12203c))

## [0.15.1](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.15.0...v0.15.1) (2026-04-21)


### Bug Fixes

* stop navinfo forwarding on cleanup ([#566](https://github.com/googlemaps/react-native-navigation-sdk/issues/566)) ([436716c](https://github.com/googlemaps/react-native-navigation-sdk/commit/436716cafefb8ef4acfb5a5a9bc37bf84b0da32f))

## [0.15.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.14.3...v0.15.0) (2026-04-21)


### ⚠ BREAKING CHANGES

* continueToNextDestination() now returns ContinueToNextDestinationResponse containing waypoint and routeStatus
* mapStyle prop on Android now expects the JSON styling string directly, matching iOS behavior. Previously Android incorrectly expected a URL to a JSON style file.

### Features

* upgrade Nav SDKs to Android 7.6.0 and iOS 10.12.0 ([#571](https://github.com/googlemaps/react-native-navigation-sdk/issues/571)) ([8292ae1](https://github.com/googlemaps/react-native-navigation-sdk/commit/8292ae145a11c47f6a8b33dbeac564cc28a00c43))


### Bug Fixes

* cross platform mapStyle prop handling ([#565](https://github.com/googlemaps/react-native-navigation-sdk/issues/565)) ([54c25c6](https://github.com/googlemaps/react-native-navigation-sdk/commit/54c25c6595c00d27a5f1d45e6a1732fb8bd7e013))
* prevent crash on min/max zoom changes and fix zoom on navigation ([#572](https://github.com/googlemaps/react-native-navigation-sdk/issues/572)) ([92cecf8](https://github.com/googlemaps/react-native-navigation-sdk/commit/92cecf8def251ad9fff9fc6ab5ec7e45e0e52350))
* prevent crash when tapping marker without snippet on iOS ([#568](https://github.com/googlemaps/react-native-navigation-sdk/issues/568)) ([72069ca](https://github.com/googlemaps/react-native-navigation-sdk/commit/72069caf99a8ef7c8a4c2851e468145d1c645232))
* resolve race condition in location listener causing NullPointerException ([#569](https://github.com/googlemaps/react-native-navigation-sdk/issues/569)) ([11f79ae](https://github.com/googlemaps/react-native-navigation-sdk/commit/11f79aee13d2a89179ea2ecad79614d7b3fad7ae))

## [0.14.3](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.14.2...v0.14.3) (2026-04-08)


### Features

* upgrade Navigation SDK for Android to 7.5.0 ([#557](https://github.com/googlemaps/react-native-navigation-sdk/issues/557)) ([f472ed3](https://github.com/googlemaps/react-native-navigation-sdk/commit/f472ed379d73b31d6c6990030ecc59e08ede8652))

## [0.14.2](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.14.1...v0.14.2) (2026-03-13)


### Features

* upgrade iOS Nav SDK to 10.10.0 and Android to 7.4.0 ([#543](https://github.com/googlemaps/react-native-navigation-sdk/issues/543)) ([1231c36](https://github.com/googlemaps/react-native-navigation-sdk/commit/1231c361ac7416c06fe0b00ac1067b5d901ece03))

## [0.14.1](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.14.0...v0.14.1) (2026-02-15)


### Bug Fixes

* release build crash with NoSuchMethodError for getNavInfoLiveData ([#536](https://github.com/googlemaps/react-native-navigation-sdk/issues/536)) ([d56c96b](https://github.com/googlemaps/react-native-navigation-sdk/commit/d56c96b112f5946e8764362bac875fc516b5ceb1))

## [0.14.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.13.0...v0.14.0) (2026-02-11)


### ⚠ BREAKING CHANGES

* **Legacy Architecture Removed:** Support for the legacy React Native architecture has been removed. ([#439](https://github.com/googlemaps/react-native-navigation-sdk/issues/439))
* **View Event Handlers as Props:** Instead of using `mapViewCallbacks` and `navigationViewCallbacks` wrapper objects, event handlers are now passed directly as first-class view props. ([#439](https://github.com/googlemaps/react-native-navigation-sdk/issues/439))
* **View Flags as Props:** View flags have been moved from `viewControllers` to view props. For example, the `headerEnabled` state can now be managed directly via a view prop, instead of calling `navigationViewController.setHeaderEnabled(value)`. ([#439](https://github.com/googlemaps/react-native-navigation-sdk/issues/439))
* **Listener Configuration:** Migrate from configuring listeners via one combined setter call to setting each listener via its own dedicated setter. ([#439](https://github.com/googlemaps/react-native-navigation-sdk/issues/439))
* **Minimum Kotlin Version:** Updated the minimum Kotlin version to 2.2.10. Recommended Android Gradle Plugin (AGP) is now 8.10.0 and Gradle is now 8.11.1. ([#439](https://github.com/googlemaps/react-native-navigation-sdk/issues/439))
* **Minimum React Native Version:** Support for React Native versions below 0.79.x has been dropped. ([#439](https://github.com/googlemaps/react-native-navigation-sdk/issues/439))

### Features

* **New Architecture Support:** Adds support for the new React Native architecture using codegen to generate the native interop layer for TurboModules and Fabric views. ([#439](https://github.com/googlemaps/react-native-navigation-sdk/issues/439)) ([355f16a](https://github.com/googlemaps/react-native-navigation-sdk/commit/355f16a6b22ea3957eadf49a1cde100318e32734))
* **Android SDK Upgrade:** Upgraded Android Navigation SDK from `7.1.0` to `7.3.0`. ([#439](https://github.com/googlemaps/react-native-navigation-sdk/issues/439))
* **iOS SDK Upgrade:** Upgraded iOS Navigation SDK from `10.6.0` to `10.7.0`. ([#439](https://github.com/googlemaps/react-native-navigation-sdk/issues/439))

## [0.13.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.12.2...v0.13.0) (2026-01-22)


### ⚠ BREAKING CHANGES

* Updates setDestinations call signature. DisplayOptions, RoutingOptions and RouteTokenOptions are now optional named parameters.

### Features

* support route tokens ([#528](https://github.com/googlemaps/react-native-navigation-sdk/issues/528)) ([bcf3679](https://github.com/googlemaps/react-native-navigation-sdk/commit/bcf367940382aa412931be6351c2ffcace446640))

## [0.12.2](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.12.1...v0.12.2) (2026-01-16)


### Bug Fixes

* view lifecycle handling ([#524](https://github.com/googlemaps/react-native-navigation-sdk/issues/524)) ([2f3d862](https://github.com/googlemaps/react-native-navigation-sdk/commit/2f3d862a2c44be1d92155b0ccc84f307bc5b1dab))

## [0.12.1](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.12.0...v0.12.1) (2025-12-15)


### Bug Fixes

* setReportIncidentButtonEnabled for Android ([#520](https://github.com/googlemaps/react-native-navigation-sdk/issues/520)) ([832e62a](https://github.com/googlemaps/react-native-navigation-sdk/commit/832e62a7b198ce881f1b953c9f50d29e299d01cc))

## [0.12.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.11.0...v0.12.0) (2025-12-02)


### ⚠ BREAKING CHANGES

* iOS header_dir changed to ReactNativeGoogleMapsNavigation for direct imports.
* `no_destinations` error string on iOS is changed to `NO_DESTINATIONS`, matching other error code formats and Android implementation

### Features

* support for setting map color schema ([#500](https://github.com/googlemaps/react-native-navigation-sdk/issues/500)) ([6e0cd58](https://github.com/googlemaps/react-native-navigation-sdk/commit/6e0cd587a1a7ce5cefa1e6a592fd74e16a3983d7))
* support mapId ([#495](https://github.com/googlemaps/react-native-navigation-sdk/issues/495)) ([d639fe4](https://github.com/googlemaps/react-native-navigation-sdk/commit/d639fe4e5f5a9d4a70908a542cb9d0887a41f280))
* upgrade Android SDK to version 7.2.0 ([#506](https://github.com/googlemaps/react-native-navigation-sdk/issues/506)) ([3032359](https://github.com/googlemaps/react-native-navigation-sdk/commit/3032359e9085a0adbf2a62de52a4c1cf3f3c431d))
* upgrade iOS SDK to version 10.6.0 ([#507](https://github.com/googlemaps/react-native-navigation-sdk/issues/507)) ([1f17d25](https://github.com/googlemaps/react-native-navigation-sdk/commit/1f17d25f7c16b1c696b1ed4923da6aa656e97dd1))


### Bug Fixes

* android view invalidation mechanism ([#505](https://github.com/googlemaps/react-native-navigation-sdk/issues/505)) ([4f770c9](https://github.com/googlemaps/react-native-navigation-sdk/commit/4f770c9c32d61eff19e8b490be172db90d170b7e))
* iOS navigation session attachment and detachment ([#497](https://github.com/googlemaps/react-native-navigation-sdk/issues/497)) ([cc0aae1](https://github.com/googlemaps/react-native-navigation-sdk/commit/cc0aae12c6294e667b5f561f4f81342ee90143fa))
* navigation session error handling ([#502](https://github.com/googlemaps/react-native-navigation-sdk/issues/502)) ([a8ddabb](https://github.com/googlemaps/react-native-navigation-sdk/commit/a8ddabbf082c30a00350ace2dda3371d34cf15c7))
* re-expose public iOS header files ([#509](https://github.com/googlemaps/react-native-navigation-sdk/issues/509)) ([00c4635](https://github.com/googlemaps/react-native-navigation-sdk/commit/00c4635436aed7b1c425077074ea4bb649379c9a))
* resolve map view initialization timing issue ([#504](https://github.com/googlemaps/react-native-navigation-sdk/issues/504)) ([3c46f4d](https://github.com/googlemaps/react-native-navigation-sdk/commit/3c46f4d2d16553b4529a3fa6efba1fb929cc8ca0))


### Miscellaneous Chores

* breaking change on re-expose public iOS header files ([#511](https://github.com/googlemaps/react-native-navigation-sdk/issues/511)) ([e04d42a](https://github.com/googlemaps/react-native-navigation-sdk/commit/e04d42aa2172ca851fba0e7a642c5c4cf2b612d6))

## [0.11.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.10.3...v0.11.0) (2025-10-13)


### ⚠ BREAKING CHANGES

* upgrade Android SDK to 7.0.0 ([#481](https://github.com/googlemaps/react-native-navigation-sdk/issues/481))

### Features

* upgrade Android SDK to 7.0.0 ([#481](https://github.com/googlemaps/react-native-navigation-sdk/issues/481)) ([d22ed47](https://github.com/googlemaps/react-native-navigation-sdk/commit/d22ed4726c86672e16c542d50078fc03d97bb508))

## [0.10.3](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.10.2...v0.10.3) (2025-09-19)


### Bug Fixes

* view lifecycle issue ([#473](https://github.com/googlemaps/react-native-navigation-sdk/issues/473)) ([2922fc6](https://github.com/googlemaps/react-native-navigation-sdk/commit/2922fc644b6847526bc9661f425a25b019d1d523))

## [0.10.2](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.10.1...v0.10.2) (2025-09-11)


### Bug Fixes

* pin react-test-renderer version to fix npm install issues ([#471](https://github.com/googlemaps/react-native-navigation-sdk/issues/471)) ([e3f0f81](https://github.com/googlemaps/react-native-navigation-sdk/commit/e3f0f81f632eb9b3c5ceb374abbc2ae7dc2382a5))

## [0.10.1](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.10.0...v0.10.1) (2025-09-10)


### Features

* support latest rn versions ([#467](https://github.com/googlemaps/react-native-navigation-sdk/issues/467)) ([2b69764](https://github.com/googlemaps/react-native-navigation-sdk/commit/2b69764462c97a34ec14228410c4de7e189d2ee3))
* upgrade to latest iOS SDK 10.3.0 ([#470](https://github.com/googlemaps/react-native-navigation-sdk/issues/470)) ([85f678a](https://github.com/googlemaps/react-native-navigation-sdk/commit/85f678abd858e1e6f5fd1cb0f1d3fb54dd36d13b))

## [0.10.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.9.3...v0.10.0) (2025-08-11)


### ⚠ BREAKING CHANGES

* upgrade to latest sdks ([#459](https://github.com/googlemaps/react-native-navigation-sdk/issues/459))

### Features

* upgrade to latest sdks ([#459](https://github.com/googlemaps/react-native-navigation-sdk/issues/459)) ([a413055](https://github.com/googlemaps/react-native-navigation-sdk/commit/a413055af5ac52a6d122756fc278d6d7d6354764))

## [0.9.3](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.9.2...v0.9.3) (2025-03-31)


### Features

* update ios nav sdk to 9.3.0 and android to 6.0.2 ([#403](https://github.com/googlemaps/react-native-navigation-sdk/issues/403)) ([18ce410](https://github.com/googlemaps/react-native-navigation-sdk/commit/18ce410f32738fb233c89658810aecd5e17b0be9))
* update Navigation SDK for Android to version 6.1.0 ([5496a21](https://github.com/googlemaps/react-native-navigation-sdk/commit/5496a21e43f1c2e456234ef25d1a2c7694e815d3))

## [0.9.2](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.9.1...v0.9.2) (2024-12-17)


### Features

* add display options to navigation ([#370](https://github.com/googlemaps/react-native-navigation-sdk/issues/370)) ([a6fa22e](https://github.com/googlemaps/react-native-navigation-sdk/commit/a6fa22e7c5514fc25aa25ca95f625bf08bd31731))
* add map padding ([#373](https://github.com/googlemaps/react-native-navigation-sdk/issues/373)) ([bf50530](https://github.com/googlemaps/react-native-navigation-sdk/commit/bf50530fc36991e321f6b18d6551dbf5b09d3b51))


### Miscellaneous Chores

* small logic improvements to example app ([#371](https://github.com/googlemaps/react-native-navigation-sdk/issues/371)) ([17f5458](https://github.com/googlemaps/react-native-navigation-sdk/commit/17f545832cfce5c512ddd11828f7a1e4ce1eb140))

## [0.9.1](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.9.0...v0.9.1) (2024-11-29)


### Bug Fixes

* android auto service binding fix ([#360](https://github.com/googlemaps/react-native-navigation-sdk/issues/360)) ([5f0b2a8](https://github.com/googlemaps/react-native-navigation-sdk/commit/5f0b2a82103ccb2f2a8901c2a7fa5ac324b19a8c))
* fix android set zoom gestures function ([#367](https://github.com/googlemaps/react-native-navigation-sdk/issues/367)) ([7b836d6](https://github.com/googlemaps/react-native-navigation-sdk/commit/7b836d6562dc202fd1e65093d438cb17345cb6d7))

## [0.9.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.8.1...v0.9.0) (2024-11-22)


### ⚠ BREAKING CHANGES

* create bitmapdescriptor from asset on android ([#347](https://github.com/googlemaps/react-native-navigation-sdk/issues/347))

### Bug Fixes

* create bitmapdescriptor from asset on android ([#347](https://github.com/googlemaps/react-native-navigation-sdk/issues/347)) ([fb9da83](https://github.com/googlemaps/react-native-navigation-sdk/commit/fb9da83b03fa8cd57c89fe917bd351dbf8c1a4d9))
* documentation for MarkerOptions imgPath parameter ([#352](https://github.com/googlemaps/react-native-navigation-sdk/issues/352)) ([20c83d6](https://github.com/googlemaps/react-native-navigation-sdk/commit/20c83d6f732cad94c53ddba1384f058eada972c5))

## [0.8.1](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.8.0...v0.8.1) (2024-11-01)


### Bug Fixes

* onMarkerClick and onMarkerInfoWindowTapped on Android ([#322](https://github.com/googlemaps/react-native-navigation-sdk/issues/322)) ([1c461be](https://github.com/googlemaps/react-native-navigation-sdk/commit/1c461becf544837cb6ecc20d435125b017a248ec))

## [0.8.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.7.0...v0.8.0) (2024-10-24)


### Features

* support navigation disposal on app exit on android ([#308](https://github.com/googlemaps/react-native-navigation-sdk/issues/308)) ([6c6123b](https://github.com/googlemaps/react-native-navigation-sdk/commit/6c6123b208ccbd7779aab1b7b8e0c9afd4da2d00))
* update navigation sdk versions (iOS -&gt; 9.1.2, Android -> 6.0.0) and min iOS version to 15 ([#306](https://github.com/googlemaps/react-native-navigation-sdk/issues/306)) ([cdd7b68](https://github.com/googlemaps/react-native-navigation-sdk/commit/cdd7b686e630b85f7945aee2a4a5802d2045e96a))


### Bug Fixes

* enable navigation map on carplay ([#315](https://github.com/googlemaps/react-native-navigation-sdk/issues/315)) ([aa56cbe](https://github.com/googlemaps/react-native-navigation-sdk/commit/aa56cbe8ee8ee955fb11c05fe55be4d6415a536d))
* handle navigation listeners on NavigationProvider mount and unmount ([#294](https://github.com/googlemaps/react-native-navigation-sdk/issues/294)) ([6674a4f](https://github.com/googlemaps/react-native-navigation-sdk/commit/6674a4fbf95f7939d7ebd5a99672fea9eeef5e22))
* handle taskRemovedBehaviourValue on iOS ([#314](https://github.com/googlemaps/react-native-navigation-sdk/issues/314)) ([2e1137e](https://github.com/googlemaps/react-native-navigation-sdk/commit/2e1137e62bd94500de709cdaafab4169fedc49d8))

## [0.7.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.6.1...v0.7.0) (2024-10-15)


### Features

* add carplay and android auto support ([#255](https://github.com/googlemaps/react-native-navigation-sdk/issues/255)) ([933209a](https://github.com/googlemaps/react-native-navigation-sdk/commit/933209a9c2fe97077b664aa3ee26b09e29d29d98))

## [0.6.1](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.6.0...v0.6.1) (2024-09-27)


### Bug Fixes

* enable remaining time distance listener on ios ([#276](https://github.com/googlemaps/react-native-navigation-sdk/issues/276)) ([9364d0e](https://github.com/googlemaps/react-native-navigation-sdk/commit/9364d0e5d390ba64de9caef151baf72bbab9522b))

## [0.6.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.5.1...v0.6.0) (2024-09-13)


### Features

* support map view without navigation ([#259](https://github.com/googlemaps/react-native-navigation-sdk/issues/259)) ([15fd94b](https://github.com/googlemaps/react-native-navigation-sdk/commit/15fd94bf61e232980144978be36e69a2cabe6e47))

## [0.5.1](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.5.0...v0.5.1) (2024-09-10)


### Bug Fixes

* apply styling options for iOS navigation view ([#248](https://github.com/googlemaps/react-native-navigation-sdk/issues/248)) ([32dd6b3](https://github.com/googlemaps/react-native-navigation-sdk/commit/32dd6b3ced3ab7e07cec85d22b5b053028e645b6))
* ensure EventDispatcher always receives non-null data from NavViewEvent ([#256](https://github.com/googlemaps/react-native-navigation-sdk/issues/256)) ([0ee4e8a](https://github.com/googlemaps/react-native-navigation-sdk/commit/0ee4e8a5b687bc947f7420afc018484df10b0c21))
* marker click events on android ([#257](https://github.com/googlemaps/react-native-navigation-sdk/issues/257)) ([a3ee9ae](https://github.com/googlemaps/react-native-navigation-sdk/commit/a3ee9ae29939bba0b42f6a34b8ba7c84e2d93efe))

## [0.5.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.4.3...v0.5.0) (2024-09-05)


### ⚠ BREAKING CHANGES

* The height and width properties have been removed from NavigationView in favor of an optional style property.

### Features

* view callback and layout functionality improvements ([#239](https://github.com/googlemaps/react-native-navigation-sdk/issues/239)) ([d24855b](https://github.com/googlemaps/react-native-navigation-sdk/commit/d24855b9b391f41fedc46137267c2d947c57ca16))


### Miscellaneous Chores

* release 0.5.0 ([e46648b](https://github.com/googlemaps/react-native-navigation-sdk/commit/e46648b2ffb71503608ec8cb704a03e7c43840f1))

## [0.4.3](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.4.2...v0.4.3) (2024-08-19)


### Miscellaneous Chores

* release 0.4.3 ([6f0b74f](https://github.com/googlemaps/react-native-navigation-sdk/commit/6f0b74f3ae9d3a830f2055090fc1a88691109d9d))

## [0.4.2](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.4.1...v0.4.2) (2024-08-06)


### Bug Fixes

* setFollowingPerspective functionality for iOS ([#222](https://github.com/googlemaps/react-native-navigation-sdk/issues/222)) ([ea85603](https://github.com/googlemaps/react-native-navigation-sdk/commit/ea85603daad5dc247fa390103ba3638ab9d43aaf))

## [0.4.1](https://github.com/googlemaps/react-native-navigation-sdk/compare/v0.4.0...v0.4.1) (2024-08-05)


### Bug Fixes

* ci and packaging issues ([#220](https://github.com/googlemaps/react-native-navigation-sdk/issues/220)) ([df7a9f1](https://github.com/googlemaps/react-native-navigation-sdk/commit/df7a9f12a31f77d223655bef6f05bb4b89d636a4))
* simulate location ([#219](https://github.com/googlemaps/react-native-navigation-sdk/issues/219)) ([e2b39c3](https://github.com/googlemaps/react-native-navigation-sdk/commit/e2b39c3b62136a07c26aa671949c969c9aa1e3d1))

## [0.4.0](https://github.com/googlemaps/react-native-navigation-sdk/compare/0.4.0-beta...v0.4.0) (2024-07-30)


### Miscellaneous Chores

* update release-please.yml ([#213](https://github.com/googlemaps/react-native-navigation-sdk/issues/213)) ([f8c679c](https://github.com/googlemaps/react-native-navigation-sdk/commit/f8c679c19c1dee99123cf52b4686782a61cff7f2))
