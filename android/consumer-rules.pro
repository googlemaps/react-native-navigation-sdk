# Copyright 2026 Google LLC
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#     https://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

# Keep NavInfoReceivingService and its static methods - accessed from Android Auto at runtime
-keep class com.google.android.react.navsdk.NavInfoReceivingService {
    public static *;
}

# Navigation SDK issue 586824094: under R8, apps can crash at startup with an
# IllegalAccessException, or marker taps can stop reaching OnMarkerClickListener
# after the first launch. These obfuscated names match only Navigation SDK 8.1.0,
# and rules for any other version have no effect and produce no warning: replace
# or remove them whenever the navigation dependency in build.gradle changes.
# https://developers.google.com/maps/documentation/navigation/android-sdk/release-notes#r8-keep-rules
-keep class com.google.android.libraries.navigation.internal.anr.av { *; }
-keepnames class * extends com.google.android.libraries.navigation.internal.anr.ba
