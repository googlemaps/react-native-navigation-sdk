# Migration Guide

This document covers breaking changes and migration steps between major versions of `@googlemaps/react-native-navigation-sdk`.

## Table of Contents

- [Migrating from 0.19.x to 0.20.x](#migrating-from-019x-to-020x)
- [Migrating from 0.19.0 to 0.19.1](#migrating-from-0190-to-0191)
- [Migrating from 0.18.x to 0.19.x](#migrating-from-018x-to-019x)
- [Migrating from 0.17.x to 0.18.x](#migrating-from-017x-to-018x)
- [Migrating from 0.16.x to 0.17.x](#migrating-from-016x-to-017x)
- [Migrating from 0.13.x to 0.14.x](#migrating-from-013x-to-014x)

---

## Migrating from 0.19.x to 0.20.x

Version 0.20.0 types the `mapType` prop of `MapView` and `NavigationView` as
`MapType`, the enum of map tile types. The prop was typed as `MapViewType`,
the enum that distinguishes a plain map view from a navigation view. Native
code is unchanged and reads the value as a `MapType`.

### Pass a `MapType` to `mapType`

Code that passes a `MapViewType` to `mapType` no longer compiles. Replace it
with the `MapType` you want to display, or remove the prop to get
`MapType.NORMAL`.

Before:

```tsx
<NavigationView mapType={MapViewType.NAVIGATION} />
```

After:

```tsx
<NavigationView mapType={MapType.NORMAL} />
```

The old values were already rendered as tile types by their number, so these
replacements keep what the map displays:

| Before                   | After            |
| ------------------------ | ---------------- |
| `MapViewType.MAP`        | `MapType.NONE`   |
| `MapViewType.NAVIGATION` | `MapType.NORMAL` |

Casts added to pass a `MapType` through the old type, such as
`mapType={MapType.SATELLITE as unknown as MapViewType}`, can be removed.

### Android Navigation SDK 8.2.0

Version 0.20.0 upgrades the Android Navigation SDK from `8.1.0` to `8.2.0`.
The iOS Navigation SDK remains at `11.4.0`. For the upstream changes, see the
[Navigation SDK 8.2.0 release notes](https://developers.google.com/maps/documentation/navigation/android-sdk/release-notes#December_16_2026).

- The SDK merges the `BLUETOOTH_SCAN`, `BLUETOOTH`, and `BLUETOOTH_ADMIN`
  permissions into your app's manifest and, on Android 12 and later, asks for
  the **Nearby devices** permission when an active route passes tunnel
  beacons. To turn the feature off, set the `bluetoothLocationSnappingEnabled`
  prop to `false`; see
  [Bluetooth Location Snapping](./README.md#bluetooth-location-snapping).
- Remove keep rules for Navigation SDK issue 586824094 from your app's
  ProGuard file: 8.2.0 fixes the R8 startup crash and marker-tap issue, and
  the wrapper no longer ships rules for it.

---

## Migrating from 0.19.0 to 0.19.1

Version 0.19.1 upgrades the Android Navigation SDK from `8.0.0` to
`8.1.0`. The iOS Navigation SDK remains at `11.3.0`.

### Migrate route tokens

`SetDestinationsOptions.routeTokenOptions` and `RouteTokenOptions` are
deprecated and still work. Move token routing to `setDestinationsWithToken`.

Before:

```tsx
await navigationController.setDestinations(waypoints, {
  routeTokenOptions: { routeToken, travelMode: TravelMode.DRIVING },
  displayOptions: { showDestinationMarkers: false },
});
```

After:

```tsx
await navigationController.setDestinationsWithToken({
  routeToken,
  travelMode: TravelMode.DRIVING,
  displayOptions: { showDestinationMarkers: false },
});
```

- Drop the waypoints and `routingOptions`: the token supplies the destinations
  and routing preferences.
- Pass the travel mode the token was generated with. Modes other than
  `TravelMode.DRIVING` and `TravelMode.TWO_WHEELER` reject with error code
  `travelModeUnsupported`.
- Destination markers are shown when `displayOptions` is omitted.

See [Using Route Tokens](README.md#using-route-tokens) for the full behavior,
including the platform difference when `travelMode` is omitted.

### Rebuild both platforms

Rebuild Android, then run `pod install` in your iOS directory and rebuild iOS.

---

## Migrating from 0.18.x to 0.19.x

Version 0.19.0 upgrades the Android Navigation SDK from `7.9.0` to `8.0.0` and
the iOS Navigation SDK from `11.1.0` to `11.3.0`.

### Summary of Breaking Changes

| Platform | Change                                                                        |
| -------- | ----------------------------------------------------------------------------- |
| Both     | `showStopSigns` and `showTrafficLights` removed from `DisplayOptions`         |
| Android  | Android Navigation SDK upgraded to `8.0.0`, with new build requirements       |
| Android  | New `RouteStatus.ROUTING_TIMEOUT` route result                                |
| Android  | `MapType.TERRAIN` falls back to a normal map during navigation                |
| iOS      | iOS Navigation SDK upgraded to `11.3.0`; minimum iOS version raised to `17.0` |
| iOS      | Duplicate waypoints resolve with `RouteStatus.DUPLICATE_WAYPOINTS_ERROR`      |

### Both platforms

#### Display options

Remove `showStopSigns` and `showTrafficLights` from `DisplayOptions` passed to
`setDestination` or `setDestinations`. Stop signs and traffic lights are always
enabled during navigation when data is available; there is no replacement
option to hide them. Keep `showDestinationMarkers`, which remains supported.

#### Rebuild both platforms

Rebuild Android, then run `pod install` in your iOS directory and rebuild iOS.
The shared Codegen schema changed, so both platform rebuilds are required.

### Android

#### Build requirements

Use AGP **9.0.1+**, Gradle **9.1.0+**, Kotlin Gradle Plugin **2.3.0+**, and
JDK **17+**. React Native 0.87 already satisfies most requirements, including
AGP, but its bundled Kotlin plugin needs an override to **2.3.0+**.

#### Routing and maps

Handle the new **Android-only** `RouteStatus.ROUTING_TIMEOUT` in route-result
switches. It indicates a routing-backend timeout, distinct from `NETWORK_ERROR`
and `UNKNOWN`; the wrapper does not emit this status on iOS.

`MapType.TERRAIN` falls back to a normal map during navigation. Terrain remains
available for non-navigation maps.

#### Native integrations and release builds

- Replace `SupportNavigationFragment` with `NavigationFragment` in custom
  Android integrations; both use AndroidX fragments.
- Migrate native `setDestinations` calls to the callback overloads. The wrapper
  handles this internally; JavaScript destination methods still return promises.
- Android header text-size APIs and custom zoom in `setFollowingPerspective`
  are deprecated in SDK 8.0.0 but still work.
- If custom native code relies on Glide, its OkHttp integration, or
  `kotlin-reflect`, declare those dependencies explicitly: the Navigation SDK
  no longer supplies them transitively.
- The wrapper includes a consumer ProGuard rule that preserves the package of
  SDK 8's reflective protobuf registry loader, preventing a release-only
  `IllegalAccessException` caused by R8 repackaging.

#### Android Auto and Google Play

Android Auto integrations must use `androidx.car.app:app` and
`androidx.car.app:app-projected` **1.3.0+** for their consumer ProGuard rules.
Navigation SDK 8.0.0 no longer bundles those rules.

When publishing to Google Play, complete the
[Location Purpose Declaration](https://support.google.com/googleplay/android-developer/answer/17033915#play_console_declaration),
selecting **Navigation** and any additional precise-location use cases.

See the [Android Navigation SDK 8.0.0 release notes](https://developers.google.com/maps/documentation/navigation/android-sdk/release-notes#October_01_2026)
for upstream details.

### iOS

#### Deployment target

iOS Navigation SDK 11.3.0 requires iOS 17.0 or later. Set the platform in your
app's `ios/Podfile` to iOS 17 or later:

```ruby
platform :ios, '17'
```

Set `IPHONEOS_DEPLOYMENT_TARGET` to `17.0` or later for your app targets in Xcode.

#### Routing

- Route calculation with consecutive duplicate waypoints resolves with
  `RouteStatus.DUPLICATE_WAYPOINTS_ERROR`, matching Android, instead of
  `RouteStatus.UNKNOWN`.
- When `routeTokenOptions` is set, the route token alone defines the
  destinations; the waypoints passed to `setDestinations` are not sent to the
  Navigation SDK.
- Migrate native `setDestinations` calls in custom iOS integrations to the
  `completionHandler` methods; the `callback` methods are deprecated in SDK
  11.3.0. The wrapper handles this internally; JavaScript destination methods
  still return promises.

See the [iOS Navigation SDK release notes](https://developers.google.com/maps/documentation/navigation/ios-sdk/release-notes)
for upstream details.

## Migrating from 0.17.x to 0.18.x

Version 0.18.0 resolves the iOS Google Navigation SDK through Swift Package Manager and upgrades it to `11.0.0`.

### Summary of Breaking Changes

| Category    | Change                                                                                |
| ----------- | ------------------------------------------------------------------------------------- |
| Native SDKs | iOS Navigation SDK upgraded to `11.0.0` and resolved through Swift Package Manager   |
| iOS display | `showTrafficLights` and `showStopSigns` no longer affect iOS navigation views         |
| iOS maps    | `MapType.TERRAIN` is unavailable during active navigation on iOS                      |
| Events      | `TurnByTurnEvent` declares its payload fields; iOS emits it in every state            |

### What changed

Google Navigation is now resolved through Swift Package Manager during `pod install`, rather than through a CocoaPods `GoogleNavigation` dependency. CocoaPods continues to manage React Native autolinking and other pods, but it no longer fetches Google Navigation. Configure framework linkage in your app's Podfile according to your app's dependency requirements; the example app uses dynamic frameworks.

Navigation SDK 11 always displays traffic lights and stop signs during navigation. The deprecated `showTrafficLights` and `showStopSigns` display options have no effect on iOS, but continue to apply on Android. Terrain map type is no longer available during active navigation on iOS; `MapType.TERRAIN` remains available for non-navigation maps. Add an `NSMotionUsageDescription` entry to your app's `Info.plist` to prevent future motion sensor-related crashes.

### Turn-by-turn events

`TurnByTurnEvent` declares the fields that `setOnTurnByTurn` delivers, and its steps are typed as `StepInfo` with a `Maneuver` value. Code that constructs `TurnByTurnEvent` objects, such as test mocks, must provide `navState`, `routeChanged`, and `getRemainingSteps`, and each step must provide `maneuver` and `drivingSide`.

On iOS, turn-by-turn events are emitted in every navigation state, matching Android. Events received while `navState` is not `NavState.ENROUTE` have no `currentStep`, so check `navState` or `currentStep` before reading step data.

### Reinstall iOS pods

Reinstall pods after upgrading:

```bash
cd ios && pod install
```

### Release notes

For native SDK changes introduced upstream, review the [iOS Navigation SDK 11.0.0 release notes](https://developers.google.com/maps/documentation/navigation/ios-sdk/release-notes).

## Migrating from 0.16.x to 0.17.x

Version 0.17.0 upgrades the underlying Google Navigation SDKs and raises the minimum Android build toolchain requirements.

### Summary of Breaking Changes

| Category          | Change                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------- |
| React Native      | Minimum supported React Native version is now `0.87.0`                                 |
| Native SDKs       | Android Navigation SDK upgraded to `7.9.0`, iOS Navigation SDK upgraded to `10.15.0`   |
| Kotlin            | Kotlin Gradle Plugin `2.3.0+` is required; `2.3.21` is the tested version              |

### What changed

This release updates the native Navigation SDK dependencies to:

- **Android:** Google Maps Navigation SDK `7.9.0`
- **iOS:** Google Maps Navigation SDK `10.15.0`

There are no JavaScript API changes in this release. React Native `0.87.0` is required and its bundled Android Gradle Plugin (AGP) `9.2.1` is compatible with Navigation SDK `7.9.0`.

### Step 1: Update the Kotlin Gradle Plugin

Navigation SDK requires Kotlin Gradle Plugin `2.3.0+`. React Native `0.87.0` bundles Kotlin `2.2.0`, so Android projects must override it. This SDK is tested with Kotlin Gradle Plugin `2.3.21`.

> [!NOTE]
> Do not override the AGP version when using React Native `0.87.0`; it already supplies a compatible AGP version. Navigation SDK `7.9.0` also fixes the Cronet namespace collision that prevented builds with AGP `9.0.0+`.

#### Configure AGP 9 compatibility

React Native `0.87.0` uses AGP 9. Add these properties to `android/gradle.properties` so AGP uses the overridden Kotlin Gradle Plugin and retains the DSL used by React Native and its libraries:

```properties
android.builtInKotlin=false
android.newDsl=false
```

#### Root `android/build.gradle`

If your app uses a root `build.gradle` with a `buildscript` block, update only the Kotlin entries:

```diff
buildscript {
    ext {
-       kotlinVersion = "<old version>"
+       kotlinVersion = "2.3.21"
    }
    dependencies {
-       classpath("org.jetbrains.kotlin:kotlin-gradle-plugin")
+       classpath("org.jetbrains.kotlin:kotlin-gradle-plugin:2.3.21")
    }
}
```

#### Plugin DSL

If your project declares plugins in `settings.gradle`, set the Kotlin plugin version there instead:

```groovy
plugins {
  id("org.jetbrains.kotlin.android") version "2.3.21" apply false
}
```

### Step 2: Sync and rebuild Android

After updating the Kotlin Gradle Plugin:

```bash
cd android
./gradlew clean
```

Then rebuild your app.

If you run into dependency or build cache issues, reinstall dependencies and rebuild from scratch.

### Step 3: Reinstall iOS pods

The iOS SDK is upgraded to `10.15.0`, so after upgrading the package you should reinstall pods:

```bash
cd ios && pod install
```

### Release notes

For native SDK changes introduced upstream, review the official release notes:

- [Android Navigation SDK 7.9.0 release notes](https://developers.google.com/maps/documentation/navigation/android-sdk/release-notes)
- [iOS Navigation SDK 10.15.0 release notes](https://developers.google.com/maps/documentation/navigation/ios-sdk/release-notes)

### Troubleshooting

If Android builds start failing after upgrading, first verify:

1. Your project uses **React Native 0.87.0+**
2. Your project uses **Kotlin Gradle Plugin 2.3.0+** (`2.3.21` is tested)
3. You have not overridden React Native 0.87's bundled AGP version
4. You have refreshed Gradle dependencies and rebuilt the app

## Migrating from 0.13.x to 0.14.x

Version 0.14.0 introduces React Native's **New Architecture** (Fabric & TurboModules) as a requirement, dropping support for the legacy architecture. This release also includes breaking API changes and new features.

### Summary of Breaking Changes

| Category        | Change                                                                                              |
| --------------- | --------------------------------------------------------------------------------------------------- |
| Architecture    | New Architecture required (React Native 0.79+)                                                      |
| Native SDKs     | Android Navigation SDK 7.3.0, iOS Navigation SDK 10.7.0                                             |
| Navigation Init | Terms and Conditions dialog and session initialization are now separate methods                     |
| Navigation Init | `init()` now returns `NavigationSessionStatus` instead of throwing errors                           |
| Navigation Init | `onNavigationInitError` event removed; check `NavigationSessionStatus` return value instead         |
| Provider Props  | `termsAndConditionsDialogOptions` is now required on `NavigationProvider`                           |
| Event Listeners | Callback objects replaced with individual setter functions                                          |
| Route Status    | `onRouteStatusResult` callback is removed; use `await setDestination()` / `await setDestinations()` |
| View Props      | UI settings moved from controller methods to declarative view props                                 |
| View Callbacks  | `mapViewCallbacks` and `navigationViewCallbacks` props replaced with individual callback props      |
| Type Rename     | `Polygon.isGeodesic` renamed to `Polygon.geodesic` to match native SDKs                             |
| Color API       | All color properties now support React Native's `ColorValue` type for better color handling         |

### New Features

| Feature            | Description                                                                           |
| ------------------ | ------------------------------------------------------------------------------------- |
| Map Object Updates | `add*` methods now update existing objects when the same ID is passed (add or update) |
| Custom Object IDs  | Optionally provide your own IDs for map objects for easier state management           |
| ColorValue Support | All color properties accept `ColorValue` (strings, numbers, platform colors, etc.)    |

### Prerequisites

- **React Native 0.79 or higher** is required
- **New Architecture must be enabled** in your project

### Step 1: Enable New Architecture

#### Android

Update `android/gradle.properties`:

```diff
- newArchEnabled=false
+ newArchEnabled=true
```

#### iOS

Update `ios/Podfile`:

```diff
- ENV['RCT_NEW_ARCH_ENABLED'] = '0'
+ ENV['RCT_NEW_ARCH_ENABLED'] = '1'
```

Then reinstall pods:

```bash
cd ios && pod install
```

### Step 2: Update Navigation Initialization

The navigation initialization flow has been completely redesigned. Terms and Conditions dialog handling is now separate from session initialization, and the `init()` method now returns a status instead of throwing errors.

#### Key Changes

1. **`termsAndConditionsDialogOptions` is now required on `NavigationProvider`** - Configure your ToS dialog options at the provider level
2. **Separate methods for ToS and session initialization**:
   - `areTermsAccepted()` - Check if user has already accepted ToS
   - `showTermsAndConditionsDialog()` - Show ToS dialog (uses provider options, with optional override)
   - `init()` - Initialize navigation session (returns status, no longer throws)
   - `resetTermsAccepted()` - Reset ToS acceptance state
3. **`init()` returns `NavigationSessionStatus`** - Similar to how `setDestination()` returns `RouteStatus`
4. **`onNavigationReady` event is still available** but initialization success is determined by the return value
5. **`onNavigationInitError` event is removed** - Errors are returned as status values

#### Before (0.13.x)

```tsx
// App.tsx - Provider without ToS options
<NavigationProvider
  taskRemovedBehavior={TaskRemovedBehavior.CONTINUE_SERVICE}
>
  {children}
</NavigationProvider>

// Component - Initialization with try-catch
import { useNavigation } from '@googlemaps/react-native-navigation-sdk';

const { navigationController, setOnNavigationReady, setOnNavigationInitError } = useNavigation();

useEffect(() => {
  setOnNavigationReady(() => console.log('Navigation ready'));
  setOnNavigationInitError((errorCode) => console.error('Init error:', errorCode));
}, []);

const initNavigation = async () => {
  try {
    await navigationController.init({
      termsAndConditionsDialogTitle: 'Terms',
      termsAndConditionsDialogCompanyName: 'My Company',
      showOnlyDisclaimer: false,
    });
    // Success handled via onNavigationReady event
  } catch (error) {
    // Error handled via onNavigationInitError event
    console.error('Init failed', error);
  }
};
```

#### After (0.14.x)

```tsx
// App.tsx - Provider with ToS options (required)
import {
  NavigationProvider,
  TaskRemovedBehavior,
} from '@googlemaps/react-native-navigation-sdk';

<NavigationProvider
  termsAndConditionsDialogOptions={{
    title: 'Terms',
    companyName: 'My Company',
    showOnlyDisclaimer: false,
    // Optional UI customization (colors in hex format)
    uiParams: {
      backgroundColor: '#FFFFFF',
      titleColor: '#000000',
    },
  }}
  taskRemovedBehavior={TaskRemovedBehavior.CONTINUE_SERVICE}
>
  {children}
</NavigationProvider>

// Component - Initialization with status return
import { 
  useNavigation, 
  NavigationSessionStatus 
} from '@googlemaps/react-native-navigation-sdk';

const { navigationController, setOnNavigationReady } = useNavigation();

useEffect(() => {
  // onNavigationReady is still called on successful init
  setOnNavigationReady(() => console.log('Navigation ready'));
}, []);

const initNavigation = async () => {
  // Step 1: Show Terms and Conditions dialog
  const termsAccepted = await navigationController.showTermsAndConditionsDialog();
  
  if (!termsAccepted) {
    console.log('User declined terms');
    return;
  }

  // Step 2: Initialize navigation session
  const status = await navigationController.init();
  
  switch (status) {
    case NavigationSessionStatus.OK:
      console.log('Navigation initialized successfully');
      break;
    case NavigationSessionStatus.NOT_AUTHORIZED:
      console.error('API key not authorized');
      break;
    case NavigationSessionStatus.TERMS_NOT_ACCEPTED:
      console.error('Terms not accepted');
      break;
    case NavigationSessionStatus.LOCATION_PERMISSION_MISSING:
      console.error('Location permission required');
      break;
    case NavigationSessionStatus.NETWORK_ERROR:
      console.error('Network error');
      break;
    default:
      console.error('Unknown error:', status);
  }
};
```

#### NavigationSessionStatus Values

| Status                        | Description                                 |
| ----------------------------- | ------------------------------------------- |
| `OK`                          | Navigation session initialized successfully |
| `NOT_AUTHORIZED`              | API key is invalid or not authorized        |
| `TERMS_NOT_ACCEPTED`          | User has not accepted navigation terms      |
| `NETWORK_ERROR`               | Network connectivity issue                  |
| `LOCATION_PERMISSION_MISSING` | Location permission not granted             |
| `UNKNOWN_ERROR`               | Unknown error occurred                      |

#### Optional: Override ToS Dialog Options

You can override specific options when calling `showTermsAndConditionsDialog()`:

```tsx
// Use all provider options
const accepted = await navigationController.showTermsAndConditionsDialog();

// Override specific options
const accepted = await navigationController.showTermsAndConditionsDialog({
  showOnlyDisclaimer: true, // Override just this option
});
```

#### Optional: Check Terms Acceptance Status

```tsx
// Check if terms are already accepted
const alreadyAccepted = await navigationController.areTermsAccepted();

if (alreadyAccepted) {
  // Skip showing dialog, go straight to init
  const status = await navigationController.init();
} else {
  // Show dialog first
  const accepted = await navigationController.showTermsAndConditionsDialog();
  if (accepted) {
    const status = await navigationController.init();
  }
}
```

### Step 3: Update Event Listeners

The `addListeners`/`removeListeners` pattern with callback objects has been replaced with individual setter functions.

#### Before (0.13.x)

```tsx
import { useNavigation, type NavigationCallbacks } from '@googlemaps/react-native-navigation-sdk';

const { navigationController, addListeners, removeListeners } = useNavigation();

const navigationCallbacks: NavigationCallbacks = useMemo(() => ({
  onArrival: (event) => {
    if (event.isFinalDestination) {
      navigationController.stopGuidance();
    }
  },
  onRouteChanged: () => console.log('Route changed'),
  onNavigationReady: () => console.log('Navigation ready'),
}), [navigationController]);

useEffect(() => {
  addListeners(navigationCallbacks);
  return () => {
    removeListeners(navigationCallbacks);
  };
}, [navigationCallbacks, addListeners, removeListeners]);
```

#### After (0.14.x)

```tsx
import { useNavigation } from '@googlemaps/react-native-navigation-sdk';

const { 
  navigationController, 
  removeAllListeners,
  setOnArrival,
  setOnRouteChanged,
  setOnNavigationReady,
} = useNavigation();

useEffect(() => {
  setOnArrival((event) => {
    if (event.isFinalDestination) {
      navigationController.stopGuidance();
    }
  });
  setOnRouteChanged(() => console.log('Route changed'));
  setOnNavigationReady(() => console.log('Navigation ready'));

  // On cleanup, removeAllListeners() clears all at once.
  // Alternatively, clear individual listeners: setOnArrival(null)
  return () => removeAllListeners();
}, [
  navigationController,
  setOnArrival,
  setOnRouteChanged,
  setOnNavigationReady,
  removeAllListeners,
]);
```

> [!TIP]
> To clear a specific listener without affecting others, pass `null` to its setter: `setOnArrival(null)`. Use `removeAllListeners()` to clear all listeners at once.

#### Available Listener Setters

| Old Callback (NavigationCallbacks) | New Setter                                                                       |
| ---------------------------------- | -------------------------------------------------------------------------------- |
| `onArrival`                        | `setOnArrival`                                                                   |
| `onRouteChanged`                   | `setOnRouteChanged`                                                              |
| `onNavigationReady`                | `setOnNavigationReady`                                                           |
| `onNavigationInitError`            | **Removed** - Check `NavigationSessionStatus` return value from `init()` instead |
| `onLocationChanged`                | `setOnLocationChanged`                                                           |
| `onRawLocationChanged`             | `setOnRawLocationChanged`                                                        |
| `onRouteStatusResult`              | **Removed** - Use `await setDestination()` / `await setDestinations()` instead   |
| `onStartGuidance`                  | `setOnStartGuidance`                                                             |
| `onTrafficUpdated`                 | `setOnTrafficUpdated`                                                            |
| `onRemainingTimeOrDistanceChanged` | `setOnRemainingTimeOrDistanceChanged`                                            |
| `onTurnByTurn`                     | `setOnTurnByTurn`                                                                |
| `onReroutingRequestedByOffRoute`   | `setOnReroutingRequestedByOffRoute`                                              |

#### Handling Route Status

The `onRouteStatusResult` callback is no longer needed. Instead, `setDestination()` and `setDestinations()` now return a `Promise<RouteStatus>` that resolves with the route calculation result.

##### Before (0.13.x)

```tsx
const { navigationController, setOnRouteStatusResult } = useNavigation();

// Set up listener for route status
useEffect(() => {
  setOnRouteStatusResult((routeStatus) => {
    if (routeStatus === RouteStatus.OK) {
      console.log('Route created successfully');
    } else {
      console.log('Route creation failed:', routeStatus);
    }
  });
  return () => setOnRouteStatusResult(null);
}, [setOnRouteStatusResult]);

// Set destination without awaiting the result
const setRoute = () => {
  navigationController.setDestination(waypoint, { routingOptions });
};
```

##### After (0.14.x)

```tsx
import { RouteStatus } from '@googlemaps/react-native-navigation-sdk';

const { navigationController } = useNavigation();

// Await the route status directly from setDestination/setDestinations
const setRoute = async () => {
  const routeStatus = await navigationController.setDestination(waypoint, { routingOptions });
  
  if (routeStatus === RouteStatus.OK) {
    console.log('Route created successfully');
  } else {
    console.log('Route creation failed:', routeStatus);
  }
};
```

> [!TIP]
> The `RouteStatus` enum includes: `OK`, `NO_ROUTE_FOUND`, `NETWORK_ERROR`, `QUOTA_CHECK_FAILED`, `ROUTE_CANCELED`, `LOCATION_DISABLED`, `LOCATION_UNKNOWN`, `WAYPOINT_ERROR`, `DUPLICATE_WAYPOINTS_ERROR`, and `UNKNOWN`.

### Step 4: Update Auto Navigation Listeners

The same pattern applies to `useNavigationAuto`:

#### Before (0.13.x)

```tsx
const { mapViewAutoController, addListeners, removeListeners } = useNavigationAuto();

const autoCallbacks: NavigationAutoCallbacks = useMemo(() => ({
  onAutoScreenAvailabilityChanged: (available) => {
    setMapViewAutoAvailable(available);
  },
  onCustomNavigationAutoEvent: (event) => {
    console.log('Custom event:', event);
  },
}), []);

useEffect(() => {
  addListeners(autoCallbacks);
  return () => removeListeners(autoCallbacks);
}, [autoCallbacks, addListeners, removeListeners]);
```

#### After (0.14.x)

```tsx
const { 
  mapViewAutoController, 
  removeAllListeners,
  setOnAutoScreenAvailabilityChanged,
  setOnCustomNavigationAutoEvent,
} = useNavigationAuto();

useEffect(() => {
  setOnAutoScreenAvailabilityChanged((available) => {
    setMapViewAutoAvailable(available);
  });
  setOnCustomNavigationAutoEvent((event) => {
    console.log('Custom event:', event);
  });

  return () => removeAllListeners();
}, [
  setOnAutoScreenAvailabilityChanged,
  setOnCustomNavigationAutoEvent,
  removeAllListeners,
]);
```

> [!TIP]
> Individual listeners can be cleared by passing `null`: `setOnAutoScreenAvailabilityChanged(null)`

### Step 5: Replace Callback Props with Individual Callbacks

The `mapViewCallbacks` and `navigationViewCallbacks` props have been replaced with individual callback props on the view components.

#### Before (0.13.x)

```tsx
const mapViewCallbacks: MapViewCallbacks = {
  onMapReady: () => console.log('Map ready'),
  onMapClick: (latLng) => console.log('Map clicked', latLng),
  onMarkerClick: (marker) => console.log('Marker clicked', marker),
};

const navigationViewCallbacks: NavigationViewCallbacks = {
  onRecenterButtonClick: () => console.log('Recenter clicked'),
  onPromptVisibilityChanged: (visible) => console.log('Prompt visible:', visible),
};

<NavigationView
  navigationViewCallbacks={navigationViewCallbacks}
  mapViewCallbacks={mapViewCallbacks}
  onMapViewControllerCreated={setMapViewController}
  onNavigationViewControllerCreated={setNavigationViewController}
/>
```

#### After (0.14.x)

```tsx
<NavigationView
  onMapReady={() => console.log('Map ready')}
  onMapClick={(latLng) => console.log('Map clicked', latLng)}
  onMarkerClick={(marker) => console.log('Marker clicked', marker)}
  onRecenterButtonClick={() => console.log('Recenter clicked')}
  onPromptVisibilityChanged={(visible) => console.log('Prompt visible:', visible)}
  onMapViewControllerCreated={setMapViewController}
  onNavigationViewControllerCreated={setNavigationViewController}
/>
```

#### Callback Props Mapping

| Old Property                                        | New Prop                    |
| --------------------------------------------------- | --------------------------- |
| `mapViewCallbacks.onMapReady`                       | `onMapReady`                |
| `mapViewCallbacks.onMapClick`                       | `onMapClick`                |
| `mapViewCallbacks.onMarkerClick`                    | `onMarkerClick`             |
| `mapViewCallbacks.onPolylineClick`                  | `onPolylineClick`           |
| `mapViewCallbacks.onPolygonClick`                   | `onPolygonClick`            |
| `mapViewCallbacks.onCircleClick`                    | `onCircleClick`             |
| `mapViewCallbacks.onGroundOverlayClick`             | `onGroundOverlayClick`      |
| `mapViewCallbacks.onMarkerInfoWindowTapped`         | `onMarkerInfoWindowTapped`  |
| `navigationViewCallbacks.onRecenterButtonClick`     | `onRecenterButtonClick`     |
| `navigationViewCallbacks.onPromptVisibilityChanged` | `onPromptVisibilityChanged` |

### Step 6: Move UI Settings to View Props

Several UI settings that were previously set via controller methods are now declarative props on the view component. This aligns with React's declarative paradigm and enables better state management.

#### Before (0.13.x)

```tsx
// Settings were applied imperatively via controller methods
useEffect(() => {
  navigationViewController?.setSpeedometerEnabled(true);
  navigationViewController?.setSpeedLimitIconEnabled(true);
  navigationViewController?.setHeaderEnabled(true);
  navigationViewController?.setFooterEnabled(true);
  navigationViewController?.setRecenterButtonEnabled(true);
  navigationViewController?.setTrafficIncidentCardsEnabled(true);
  mapViewController?.setMyLocationEnabled(true);
  mapViewController?.setMyLocationButtonEnabled(true);
}, [navigationViewController, mapViewController]);
```

#### After (0.14.x)

```tsx
// Settings are now declarative props
const [speedometerEnabled, setSpeedometerEnabled] = useState(true);
const [myLocationEnabled, setMyLocationEnabled] = useState(true);

<NavigationView
  speedometerEnabled={speedometerEnabled}
  speedLimitIconEnabled={true}
  headerEnabled={true}
  footerEnabled={true}
  recenterButtonEnabled={true}
  trafficIncidentCardsEnabled={true}
  trafficPromptsEnabled={true}
  tripProgressBarEnabled={true}
  myLocationEnabled={myLocationEnabled}
  myLocationButtonEnabled={true}
  onMapViewControllerCreated={setMapViewController}
  onNavigationViewControllerCreated={setNavigationViewController}
/>
```

#### UI Props Now Available on Views

These props are available on both `NavigationView` and `MapView`:

| Prop                      | Type      | Default | Description                  |
| ------------------------- | --------- | ------- | ---------------------------- |
| `myLocationEnabled`       | `boolean` | `false` | Show my location indicator   |
| `myLocationButtonEnabled` | `boolean` | `true`  | Show my location button      |
| `compassEnabled`          | `boolean` | `true`  | Show compass                 |
| `mapToolbarEnabled`       | `boolean` | `true`  | Show map toolbar             |
| `indoorEnabled`           | `boolean` | `true`  | Enable indoor maps           |
| `trafficEnabled`          | `boolean` | `false` | Show traffic data            |
| `buildingsEnabled`        | `boolean` | `true`  | Show 3D buildings            |
| `zoomControlsEnabled`     | `boolean` | `false` | Show zoom controls (Android) |

These props are only available on `NavigationView`:

| Prop                          | Type      | Default | Description                   |
| ----------------------------- | --------- | ------- | ----------------------------- |
| `headerEnabled`               | `boolean` | `true`  | Show navigation header        |
| `footerEnabled`               | `boolean` | `true`  | Show navigation footer        |
| `speedometerEnabled`          | `boolean` | `false` | Show speedometer              |
| `speedLimitIconEnabled`       | `boolean` | `true`  | Show speed limit icon         |
| `tripProgressBarEnabled`      | `boolean` | `true`  | Show trip progress bar        |
| `recenterButtonEnabled`       | `boolean` | `true`  | Show recenter button          |
| `reportIncidentButtonEnabled` | `boolean` | `true`  | Show report incident button   |
| `trafficPromptsEnabled`       | `boolean` | `true`  | Enable traffic prompts        |
| `trafficIncidentCardsEnabled` | `boolean` | `true`  | Enable traffic incident cards |

### Step 7: Update Controller Method Calls

Some methods remain on the controllers but may have slightly different behavior. The following methods are still available on `NavigationViewController`:

```tsx
// These methods are still available on the controller
navigationViewController.setNavigationUIEnabled(true);
navigationViewController.setFollowingPerspective(CameraPerspective.TILTED);
navigationViewController.showRouteOverview();
```

### Step 8: Remove Deprecated Types

The following types have been removed and should no longer be imported:

```tsx
// Remove these imports
import type { 
  MapViewCallbacks,          // ❌ Removed
  NavigationViewCallbacks,   // ❌ Removed
  NavigationCallbacks,       // ❌ Removed  
  NavigationAutoCallbacks,   // ❌ Removed
  NavigationInitError,       // ❌ Removed - use NavigationSessionStatus instead
} from '@googlemaps/react-native-navigation-sdk';

// NavigationInitErrorCode is deprecated - use NavigationSessionStatus instead
import { 
  NavigationInitErrorCode,   // ⚠️ Deprecated
  NavigationSessionStatus,   // ✅ Use this instead
} from '@googlemaps/react-native-navigation-sdk';
```

### Complete Migration Example

Here's a complete before/after example showing the migration:

#### Before (0.13.x)

```tsx
import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  NavigationView,
  useNavigation,
  type MapViewCallbacks,
  type NavigationCallbacks,
  type NavigationViewCallbacks,
} from '@googlemaps/react-native-navigation-sdk';

const NavigationScreen = () => {
  const [mapViewController, setMapViewController] = useState(null);
  const [navViewController, setNavViewController] = useState(null);
  
  const { navigationController, addListeners, removeListeners } = useNavigation();

  const navigationCallbacks: NavigationCallbacks = useMemo(() => ({
    onArrival: (event) => console.log('Arrived', event),
    onRouteChanged: () => console.log('Route changed'),
  }), []);

  const mapViewCallbacks: MapViewCallbacks = useMemo(() => ({
    onMapReady: () => console.log('Map ready'),
    onMapClick: (latLng) => console.log('Clicked', latLng),
  }), []);

  const navigationViewCallbacks: NavigationViewCallbacks = {
    onRecenterButtonClick: () => console.log('Recenter'),
  };

  useEffect(() => {
    addListeners(navigationCallbacks);
    return () => removeListeners(navigationCallbacks);
  }, [navigationCallbacks, addListeners, removeListeners]);

  useEffect(() => {
    navViewController?.setSpeedometerEnabled(true);
    mapViewController?.setMyLocationEnabled(true);
  }, [navViewController, mapViewController]);

  return (
    <NavigationView
      mapViewCallbacks={mapViewCallbacks}
      navigationViewCallbacks={navigationViewCallbacks}
      onMapViewControllerCreated={setMapViewController}
      onNavigationViewControllerCreated={setNavViewController}
    />
  );
};
```

#### After (0.14.x)

```tsx
import React, { useEffect, useState, useCallback } from 'react';
import {
  NavigationView,
  useNavigation,
} from '@googlemaps/react-native-navigation-sdk';

const NavigationScreen = () => {
  const [mapViewController, setMapViewController] = useState(null);
  const [navViewController, setNavViewController] = useState(null);
  
  const { 
    navigationController, 
    removeAllListeners,
    setOnArrival,
    setOnRouteChanged,
  } = useNavigation();

  // Set up navigation listeners
  useEffect(() => {
    setOnArrival((event) => console.log('Arrived', event));
    setOnRouteChanged(() => console.log('Route changed'));
    return () => removeAllListeners();
  }, [setOnArrival, setOnRouteChanged, removeAllListeners]);

  // Callbacks are now regular functions passed directly as props
  const onMapReady = useCallback(() => console.log('Map ready'), []);
  const onMapClick = useCallback((latLng) => console.log('Clicked', latLng), []);
  const onRecenterButtonClick = useCallback(() => console.log('Recenter'), []);

  return (
    <NavigationView
      // UI settings are now props
      speedometerEnabled={true}
      myLocationEnabled={true}
      // Callbacks are individual props
      onMapReady={onMapReady}
      onMapClick={onMapClick}
      onRecenterButtonClick={onRecenterButtonClick}
      onMapViewControllerCreated={setMapViewController}
      onNavigationViewControllerCreated={setNavViewController}
    />
  );
};
```

### New Feature: Map Object Updates

Version 0.14.0 introduces the ability to **update map objects in place**. The `add*` methods now work as "add or update" operations - if you pass an ID that already exists on the map, the existing object is updated instead of creating a duplicate.

#### How It Works

Every map object (marker, polyline, polygon, circle, ground overlay) has an `id` property. When you call an `add*` method:

1. **Without an existing ID**: A new object is created with an auto-generated ID
2. **With an existing ID**: The existing object is updated with the new properties

The returned object always includes the `id`, which you can use for subsequent updates.

#### Updating Objects with Auto-Generated IDs

You can update objects even when using auto-generated IDs - just pass the `id` from the previously returned object:

```tsx
// Create a marker (ID is auto-generated)
const marker = await mapViewController.addMarker({
  position: { lat: 37.7749, lng: -122.4194 },
  title: 'Current Location',
});

console.log(marker.id); // Auto-generated ID, e.g., 'abc123'

// Later, update the same marker by passing its ID
const updatedMarker = await mapViewController.addMarker({
  id: marker.id, // Use the ID from the original marker
  position: { lat: 37.7849, lng: -122.4294 },
  title: 'Updated Location',
});

// The marker was updated in place, not duplicated
console.log(updatedMarker.id === marker.id); // true
```

#### Using Custom IDs

You can also provide your own custom IDs for easier state management:

```tsx
// Create a marker with a custom ID
const marker = await mapViewController.addMarker({
  id: 'user-location',
  position: { lat: 37.7749, lng: -122.4194 },
  title: 'Current Location',
});

console.log(marker.id); // 'user-location'

// Update using the same custom ID
const updatedMarker = await mapViewController.addMarker({
  id: 'user-location',
  position: { lat: 37.7849, lng: -122.4294 },
  title: 'Updated Location',
});
```

Custom IDs are useful when you want to:
- **Use meaningful identifiers** that match your application's data model
- **Simplify state management** by using predictable IDs
- **Update objects without storing references** to the returned objects

### Need Help?

If you encounter issues during migration:

1. Check the [example app](./example) for complete working examples
2. Review the [API Reference](./README.md#api-reference) for detailed prop documentation
3. [File an issue](https://github.com/googlemaps/react-native-navigation-sdk/issues) on GitHub
