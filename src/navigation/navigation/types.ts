/**
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import type { LatLng, Location } from '../../shared/types';
import type {
  AlternateRoutingStrategy,
  AudioGuidance,
  AudioGuidanceSettings,
  DrivingSide,
  Maneuver,
  NavState,
  RouteSegment,
  RouteStatus,
  RoutingStrategy,
  TimeAndDistance,
  TravelMode,
  Waypoint,
  TermsAndConditionsUIParams,
} from '../types';
import { NavigationSessionStatus } from '../types';

/**
 * Provides options for routing using a route token from the Routes API.
 *
 * Route tokens can be obtained from the Google Maps Routes API by setting
 * `X-Goog-FieldMask` to include `routes.routeToken` in the request.
 *
 * When using route token options, you should not provide routing options
 * as they are mutually exclusive.
 *
 * Pass the same waypoints that were used to request the route token. On iOS the
 * route token alone defines the destinations, and the waypoints are not sent to
 * the Navigation SDK.
 *
 * @deprecated Use {@link NavigationController.setDestinationsWithToken} instead.
 */
export interface RouteTokenOptions {
  /**
   * The route token string obtained from the Routes API.
   */
  routeToken: string;

  /**
   * The travel mode used when generating the route token.
   *
   * This must match the travel mode used to generate the route token. The
   * routing options encoded in the route token, including travel mode and
   * toll preferences, take precedence over client-side settings.
   */
  travelMode?: TravelMode;
}

/**
 * Options for setting destinations on the navigator.
 *
 * Either routingOptions or routeTokenOptions can be provided, but not both.
 */
export interface SetDestinationsOptions {
  /**
   * Options for calculating the route. Cannot be used with routeTokenOptions.
   */
  routingOptions?: RoutingOptions;

  /**
   * Options for displaying navigation elements like destination markers.
   */
  displayOptions?: DisplayOptions;

  /**
   * Options for using a pre-computed route token from the Routes API.
   * Cannot be used with routingOptions.
   *
   * @deprecated Use {@link NavigationController.setDestinationsWithToken} instead.
   */
  routeTokenOptions?: RouteTokenOptions;
}

/**
 * Options for replacing destinations with a route encoded in a route token.
 */
export interface SetDestinationsWithTokenOptions {
  /**
   * A route token from the Routes API or Route Optimization API.
   * Tokens support DRIVE or TWO_WHEELER routes. Destinations and routing
   * preferences, including travel mode, come from the token and take precedence
   * over supported client-side travel mode settings.
   */
  routeToken: string;

  /**
   * Optional client-side travel mode. Only TravelMode.DRIVING and
   * TravelMode.TWO_WHEELER are supported; other values reject with error code
   * `travelModeUnsupported` before changing the current route.
   *
   * On iOS, omitting this preserves the current client travel mode. If that mode
   * is unsupported (for example, after walking or cycling), the call rejects
   * with `travelModeUnsupported`; pass an explicit supported mode to switch.
   * On Android, omitting this uses the token's routing mode.
   *
   * A supported client travel mode does not override the mode encoded in the
   * route token.
   */
  travelMode?: TravelMode;

  /**
   * Route display options. Destination markers are shown by default, including
   * when displayOptions or showDestinationMarkers is omitted.
   */
  displayOptions?: DisplayOptions;
}

/**
 * Defines the options used by the Navigator for calculating a route to a destination.
 */
export interface RoutingOptions {
  /**
   * Specifies the type of transportation used to tailor the directions. The default is DRIVING.
   */
  travelMode?: TravelMode;
  /**
   * The routing strategy specifies how routes are ranked, which affects the route that is chosen
   * initially, and during re-routing. The default is DEFAULT_BEST.
   */
  routingStrategy?: RoutingStrategy;
  /**
   * Ranks routes by NavSDK's default cost model. This is the default routing strategy for
   * navigating.
   */
  alternateRoutesStrategy?: AlternateRoutingStrategy;
  /**
   * Configures whether to avoid ferries when generating a route to a destination.
   * If true, ferries are avoided.
   */
  avoidFerries?: boolean;
  /**
   * Configures whether to avoid toll roads when generating a route to a destination.
   * If true, toll roads are avoided.
   */
  avoidTolls?: boolean;
  /**
   * Configures whether to avoid highways and motorways when generating a route to a destination.
   * If true, highways and motorways are avoided.
   */
  avoidHighways?: boolean;
}

/**
 * Defines the options used by the Navigator for dislaying different elements.
 */
export interface DisplayOptions {
  /**
   * Configures whether destination markers are shown during navigation.
   * If true, destination markers are shown.
   */
  showDestinationMarkers?: boolean;
}

/**
 * Defines triggering thresholds for different severity levels of speed alerts, represented by
 * SpeedAlertSeverity.
 *
 * You can use this class to customize the speed alert triggering thresholds as a percentage for
 * both MINOR and MAJOR alerts, and to customize the time-based triggering threshold for MAJOR speed alert.
 *
 * The speed alerts that are triggered by thresholds from this SpeedAlertOptions have their UI
 * customized in SpeedometerUiOptions.
 */
export interface SpeedAlertOptions {
  majorSpeedAlertPercentThreshold: number;
  minorSpeedAlertPercentThreshold: number;
  /** The speed alert triggering threshold as a percentage. */
  severityUpgradeDurationSeconds: number;
}

/**
 * Defines options that can be used to customize the "Terms and conditions"
 * dialog for the Navigation sdk.
 */
export interface TermsAndConditionsDialogOptions {
  /** Title to be displayed in Terms of Services (TOS) dialog. */
  readonly title: string;
  /** The name of your company to be displayed in Terms of Services (TOS) dialog. */
  readonly companyName: string;
  /**
   * If true, only the driver awareness disclaimer is shown (Android only).
   * On iOS, this parameter is ignored.
   */
  readonly showOnlyDisclaimer?: boolean;
  /**
   * Optional UI customization parameters for the dialog appearance.
   * Supports all React Native color formats (ColorValue).
   */
  readonly uiParams?: TermsAndConditionsUIParams;
}

/**
 * Response returned by `continueToNextDestination()`.
 */
export interface ContinueToNextDestinationResponse {
  /** The waypoint guidance is now heading to, or null if there are no more waypoints left. */
  waypoint: Waypoint | null;
  /**
   * The route status indicating the result of routing to the next destination.
   * Only available on iOS. On Android this will be `undefined`.
   */
  routeStatus?: RouteStatus;
}

/**
 * An event fired upon arrival at a destination.
 */
export interface ArrivalEvent {
  /**
   * The destination reported by the Navigation SDK. For token routes, the
   * destination comes from the token rather than caller-provided waypoints.
   */
  waypoint: Waypoint;

  /** Whether this is the last waypoint to be visited in the route */
  isFinalDestination?: boolean;
}

/** Options to be used inside the Simulator. */
export interface LocationSimulationOptions {
  /** The speed the vehicle will be moving in the simulated route */
  readonly speedMultiplier: number;
}

/** Defines all callbacks to be emitted during navigation. */
export interface NavigationCallbacks {
  /**
   * Callback function invoked when guidance is started.
   */
  onStartGuidance?(): void;

  /**
   * Callback function invoked when the destination is reached.
   *
   * @param {ArrivalEvent} arrivalEvent - An object containing the arrival event data.
   */
  onArrival?(arrivalEvent: ArrivalEvent): void;

  /**
   * Callback function invoked when the location is changed.
   *
   * @param {Location} location - An object containing the location.
   */
  onLocationChanged?(location: Location): void;

  /**
   * Handles changes to raw location data and triggers a callback with the
   * changed data.
   *
   * @param location - An object containing the raw location data that has changed.
   */
  onRawLocationChanged?(location: Location): void;

  /**
   * A callback function that gets invoked when navigation information is ready.
   *
   */
  onNavigationReady?(): void;

  /**
   * Callback function invoked when the route is changed.
   */
  onRouteChanged?(): void;

  /**
   * Callback function invoked when rerouting is requested due to an
   * off-route event.
   */
  onReroutingRequestedByOffRoute?(): void;

  /**
   * Callback function invoked when traffic data is updated (Android only).
   */
  onTrafficUpdated?(): void;

  /**
   * Callback function when the remaining time or distance changes.
   *
   * @param timeAndDistance - The current time and distance to the destination.
   */
  onRemainingTimeOrDistanceChanged?(timeAndDistance: TimeAndDistance): void;

  /**
   * Callback function invoked when a turn-by-turn event occurs.
   *
   * @param turnByTurnEvent - An object containing the turn-by-turn event data.
   */
  onTurnByTurn?(turnByTurnEvents: TurnByTurnEvent[]): void;

  /**
   * Allows developers to listen for relevant debug logs (Android only).
   *
   * @param message relevant log message
   */
  logDebugInfo?(message: string): void;
}

/**
 * An interface to send simulated locations to the Nav API, or run the Nav API along simulated
 * routes. For use during testing, debugging and demos.
 */
export interface Simulator {
  /**
   * Starts or resumes simulation along the current route with a specified speed multiplier.
   * Requires a successfully calculated route, including after continueToNextDestination.
   * @param speedMultiplier - Multiplier to speed up the simulation.
   */
  simulateLocationsAlongExistingRoute(options: LocationSimulationOptions): void;

  /**
   * Ends the currently running navigation simulation.
   */
  stopLocationSimulation(): void;

  /**
   * Resumes the location simulation in case it's been paused.
   *
   */
  resumeLocationSimulation(): void;

  /**
   * Pauses the location simulation if there's one running.
   *
   */
  pauseLocationSimulation(): void;

  /**
   * Sets the user's location on the map, provided a latitude and longitude.
   *
   * @param {LatLng} latLng - The geographic coordinates to set as the user's
   *                          location, containing latitude and longitude values.
   */
  simulateLocation(location: LatLng): void;
}

/**
 * Allows you to access Navigator methods.
 */
export interface NavigationController {
  /**
   * Checks if the Terms and Conditions have been accepted.
   *
   * @returns A promise resolving to a boolean indicating whether the terms have been accepted.
   */
  areTermsAccepted(): Promise<boolean>;

  /**
   * Shows the Terms and Conditions dialog to the user.
   *
   * Uses the options provided to NavigationProvider, with optional overrides.
   *
   * @param optionsOverride - Optional overrides for dialog options (title, company name, UI params).
   *                          If not provided, uses the options from NavigationProvider.
   * @returns A promise resolving to true if the user accepts the terms, false otherwise.
   *          If the terms have already been accepted, returns true without showing the dialog.
   */
  showTermsAndConditionsDialog(
    optionsOverride?: Partial<TermsAndConditionsDialogOptions>
  ): Promise<boolean>;

  /**
   * Resets the Terms and Conditions acceptance state.
   *
   * @throws Error if the navigation session is currently active.
   *         The session must be cleaned up before resetting terms acceptance.
   */
  resetTermsAccepted(): Promise<void>;

  /**
   * Initializes the navigation session.
   *
   * Successful initialization requires that a valid Maps API key has been defined,
   * and the user has accepted the navigation terms and conditions and granted
   * location permissions for the app.
   *
   * @returns A promise that resolves with a NavigationSessionStatus indicating the result:
   *   - `NavigationSessionStatus.OK` if initialization was successful.
   *   - `NavigationSessionStatus.NOT_AUTHORIZED` if the API key is invalid or not authorized.
   *   - `NavigationSessionStatus.TERMS_NOT_ACCEPTED` if the user has not accepted the ToS.
   *   - `NavigationSessionStatus.NETWORK_ERROR` if there is a network connectivity issue.
   *   - `NavigationSessionStatus.LOCATION_PERMISSION_MISSING` if location permission is not granted.
   *   - `NavigationSessionStatus.UNKNOWN_ERROR` for any other error.
   *
   * @example
   * ```typescript
   * const status = await navigationController.init();
   * switch (status) {
   *   case NavigationSessionStatus.OK:
   *     console.log('Navigation initialized successfully');
   *     break;
   *   case NavigationSessionStatus.TERMS_NOT_ACCEPTED:
   *     console.log('Please accept terms and conditions');
   *     break;
   *   case NavigationSessionStatus.LOCATION_PERMISSION_MISSING:
   *     console.log('Location permission required');
   *     break;
   *   default:
   *     console.log(`Init failed: ${status}`);
   * }
   * ```
   */
  init(): Promise<NavigationSessionStatus>;

  /**
   * Cleans up the navigation module, releasing any resources that were allocated.
   */
  cleanup(): Promise<void>;

  /**
   *
   * @returns the current route information.
   * If navigation is not running, this function returns an error message
   * and can be accessed using the 'error' key
   */
  getCurrentRouteSegment(): Promise<RouteSegment>;

  /**
   * Retrieves an array of route segments from the navigation view module.
   *
   * @returns A promise that resolves with an array of `RouteSegment` objects,
   * representing the segments of the current route.
   */
  getRouteSegments(): Promise<RouteSegment[]>;

  /**
   *
   * @returns the current time and distance information.
   * If navigation is not running, this function returns an error message
   * and can be accessed using the 'error' key
   */
  getCurrentTimeAndDistance(): Promise<TimeAndDistance>;

  /**
   *
   * @returns the current traveled path list.
   * If navigation is not running, this function returns an error message
   * and can be accessed using the 'error' key
   */
  getTraveledPath(): Promise<LatLng[]>;

  /**
   * Asynchronously retrieves the version of the Navigation SDK.
   *
   * @returns A promise that resolves to a string indicating the SDK version.
   */
  getNavSDKVersion(): Promise<string>;

  /**
   * Set a single destination on the map using a provided waypoint.
   *
   * @param waypoint - A Waypoint object, defining a destination or stopover point
   *                   with specific attributes, such as place ID, title, and
   *                   coordinates (latitude and longitude).
   * @param options - Optional destination options including routing, display, or route token settings.
   *                  Note: routingOptions and routeTokenOptions are mutually exclusive.
   * @returns A promise that resolves with the RouteStatus indicating the result of route calculation.
   *          It rejects with error code `noRouteStatus` when the Navigation SDK returns no route status.
   */
  setDestination(
    waypoint: Waypoint,
    options?: SetDestinationsOptions
  ): Promise<RouteStatus>;

  /**
   * Set the destinations on the map using the provided waypoints.
   *
   * @param waypoints - A list of Waypoint objects, each defining a destination
   *                    or stopover point with specific attributes.
   * @param options - Optional destination options including routing, display, or route token settings.
   *                  Note: routingOptions and routeTokenOptions are mutually exclusive.
   * @returns A promise that resolves with the RouteStatus indicating the result of route calculation.
   *          It rejects with error code `noRouteStatus` when the Navigation SDK returns no route status.
   */
  setDestinations(
    waypoints: Waypoint[],
    options?: SetDestinationsOptions
  ): Promise<RouteStatus>;

  /**
   * Replaces the current destinations with a route encoded in a route token.
   * Call after navigation initialization. Destinations and routing preferences,
   * including travel mode, come from the token; a supported client travel mode
   * does not override the token's mode.
   *
   * @param options - Route token, optional client travel mode, and optional display
   *                  options. Only TravelMode.DRIVING and TravelMode.TWO_WHEELER
   *                  are supported. On iOS, an omitted travelMode preserves the
   *                  current client mode; pass a supported mode explicitly after
   *                  walking or cycling. On Android, omission uses token routing.
   *                  Destination markers are shown by default.
   * @returns The SDK's route calculation status. A successful status does not
   *          guarantee exact replay when the starting location or road conditions change.
   *          Rejects if navigation is unavailable, with `travelModeUnsupported`
   *          before changing routes if an explicit travelMode is unsupported
   *          (or the inherited iOS client mode is unsupported), with `noRouteStatus`
   *          if the SDK returns no route status, or when the native call fails.
   */
  setDestinationsWithToken(
    options: SetDestinationsWithTokenOptions
  ): Promise<RouteStatus>;

  /**
   * Proceeds to the next destination or waypoint within a predefined route.
   * Assumes that there is an ongoing route with multiple waypoints.
   *
   * @returns A promise that resolves with a `ContinueToNextDestinationResponse` containing
   *          the next waypoint (or null if no more waypoints) and, on iOS, the route status.
   */
  continueToNextDestination(): Promise<ContinueToNextDestinationResponse>;

  /**
   * Clears all previously set destinations or waypoints from the map, effectively
   * removing any predefined routes.
   */
  clearDestinations(): Promise<void>;

  /**
   * Initiates the guidance mode on the map, typically starting the navigation
   * towards a previously set destination or following a predefined route.
   */
  startGuidance(): Promise<void>;

  /**
   * Stops the ongoing guidance navigation, if active.
   */
  stopGuidance(): Promise<void>;

  /**
   * Enable or disable reporting of abnormal terminations.
   *
   * @param enabled - Indicates whether to enable (true) or disable (false) reporting
   *               of abnormal terminations.
   */
  setAbnormalTerminatingReportingEnabled(enabled: boolean): void;

  /**
   * Set the configuration for the minor/major speed alerts.
   *
   * @param alertOptions - Configuration for speed alert severity levels.
   */
  setSpeedAlertOptions(speed: SpeedAlertOptions | null): void;

  /**
   * @deprecated Use setAudioGuidanceSettings instead.
   */
  setAudioGuidanceType(index: AudioGuidance): Promise<void>;

  /**
   * Sets the voice guidance mode, vibration, and Bluetooth-audio behavior.
   *
   * @param settings - The audio guidance settings to apply on Android and iOS.
   */
  setAudioGuidanceSettings(settings: AudioGuidanceSettings): Promise<void>;

  /**
   * Disables location updates by the library. This should be
   * called once no longer needed to save battery.
   */
  stopUpdatingLocation(): void;

  /**
   * Allows the library to start tracking location and providing updates.
   */
  startUpdatingLocation(): void;

  /**
   * Enables location updates when the application is on the background.
   * Only available in iOS, it's a NO-OP for Android.
   *
   * @param isEnabled - Determines whether the updates should be enabled or disabled.
   */
  setBackgroundLocationUpdatesEnabled(isEnabled: boolean): void;

  /**
   * Enables or disables turn-by-turn logging.
   *
   * @param isEnabled - Determines whether the turn-by-turn logging should be enabled or disabled.
   */
  setTurnByTurnLoggingEnabled(isEnabled: boolean): void;

  /**
   * Simulator to be used in navigation.
   */
  readonly simulator: Simulator;
}

/**
 * Defines how application should behave when a application task is removed.
 */
export enum TaskRemovedBehavior {
  /** The default state, indicating that navigation guidance, location updates, and notification should persist after user removes the application task. */
  CONTINUE_SERVICE = 0,
  /** Indicates that navigation guidance, location updates, and notification should shut down immediately when the user removes the application task. */
  QUIT_SERVICE,
}

/**
 * Options for the navigation foreground-service notification (Android only).
 */
export interface AndroidNotificationOptions {
  /**
   * If true, tapping the navigation notification opens the app with its
   * launch intent. Defaults to false, where tapping the notification does
   * nothing.
   */
  openAppOnTap?: boolean;
}

/**
 * Information about a single step along the navigation route.
 *
 * Fields that the Navigation SDK does not provide for a step are omitted from
 * the payload, so every optional field has to be checked before use.
 */
export interface StepInfo {
  /**
   * The full text of the instruction for this step, for example
   * "Turn left onto Lean Ave."
   */
  instruction?: string;

  /**
   * The full road name for this step, containing all information for the road
   * including direction, for example "Exit 9A / North First Street".
   */
  fullRoadName?: string;

  /**
   * The shortened version of the road name, which may leave out identifying
   * information such as direction or the name of an exit, for example
   * "Exit 9A".
   */
  simpleRoadName?: string;

  /** The navigation action to take for this step. */
  maneuver: Maneuver;

  /** Whether this step is on a drive-on-right or drive-on-left route. */
  drivingSide: DrivingSide;

  /** The index of the step in the list of all steps in the route, starting at 0. */
  stepNumber?: number;

  /** The total distance of this step. This value does not change. */
  distanceFromPrevStepMeters?: number;

  /** The estimated time it takes to complete this step. This value does not change. */
  timeFromPrevStepSeconds?: number;

  /** Exit number of this step, for steps that leave a turnpike or freeway. */
  exitNumber?: string;

  /**
   * The counted number of the exit to take relative to the location where the
   * roundabout was entered. Only set for roundabouts.
   */
  roundaboutTurnNumber?: number;
}

/**
 * Defines the turn-by-turn event data.
 */
export interface TurnByTurnEvent {
  /** The current state of navigation. */
  navState: NavState;

  /**
   * Whether the route has changed since the previous event. A route change may
   * be caused by a reroute, the addition or removal of a waypoint, the user
   * selecting or driving onto an alternate route, or a traffic update.
   */
  routeChanged: boolean;

  /** The estimated remaining distance along the route to the current step. */
  distanceToCurrentStepMeters?: number;

  /** The estimated remaining time along the route to the current step. */
  timeToCurrentStepSeconds?: number;

  /** The estimated remaining distance to the next destination. */
  distanceToNextDestinationMeters?: number;

  /** The estimated remaining time to the next destination. */
  timeToNextDestinationSeconds?: number;

  /** The estimated remaining distance to the final destination. */
  distanceToFinalDestinationMeters?: number;

  /** The estimated remaining time to the final destination. */
  timeToFinalDestinationSeconds?: number;

  /** Information about the upcoming maneuver step. Only set while navState is {@link NavState.ENROUTE}. */
  currentStep?: StepInfo;

  /** The remaining steps after the current step. */
  getRemainingSteps: StepInfo[];
}
