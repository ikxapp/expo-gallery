<div align="center">

# Expo Gallery

**English** · [简体中文](README_zh.md)

22 demos of Expo SDK modules in one Expo Router app: images, SF Symbols, blur, gradients, Liquid Glass, haptics, device info, battery, sensors, camera and QR scanning, image picker, speech, location, SQLite, files, Keychain, crypto and more.<br/>
Each screen uses one module the way an app would, with its permission prompts, events and native views.<br/>
Builds and runs on iPhone from Windows, Linux or macOS with [KXBuild](https://github.com/kxbuild/kxbuild).

<img src="docs/screenshots/home.png" width="280" alt="Expo Gallery on iPhone" />

</div>

## What's inside

| Group | Demo | Module |
|---|---|---|
| **Interface** | Image: `contentFit`, blurhash placeholder, transitions, cache | `expo-image` |
| | SF Symbols: rendering modes and symbol animations | `expo-symbols` |
| | Blur: `BlurView` tints and intensity | `expo-blur` |
| | Linear Gradient: directions, stops, gradient buttons, fades | `expo-linear-gradient` |
| | Glass Effect: Liquid Glass views (iOS 26) | `expo-glass-effect` |
| | Haptics: impact, notification and selection feedback | `expo-haptics` |
| **Device** | Device & App: model, OS, memory, app config | `expo-device`, `expo-constants` |
| | Battery: level, charging state, Low Power Mode | `expo-battery` |
| | Brightness: read and set the screen brightness | `expo-brightness` |
| | Network: connection type, reachability, IP address | `expo-network` |
| | Localization: locales, region, calendar, time zone, `Intl` formatting | `expo-localization` |
| | Sensors: accelerometer, gyroscope, magnetometer, barometer | `expo-sensors` |
| **Media & Location** | Camera: preview, photos, torch, QR and barcode scanning | `expo-camera` |
| | Image Picker: pick several, crop, or shoot a photo | `expo-image-picker` |
| | Speech: text to speech in several languages | `expo-speech` |
| | Location: position, reverse geocoding, compass | `expo-location` |
| **Data** | SQLite: a to-do list that survives restarts | `expo-sqlite` |
| | File System: write, read, list, share and delete files | `expo-file-system`, `expo-sharing` |
| | Secure Store: Keychain-backed key / value storage | `expo-secure-store` |
| | Crypto: MD5 / SHA hashes, UUIDs, random bytes | `expo-crypto` |
| | Clipboard: copy and paste | `expo-clipboard` |
| | Web Browser: in-app Safari and the share sheet | `expo-web-browser`, `expo-sharing` |

Navigation is Expo Router with native tabs and a native stack (large titles, search bar in the header). The app follows the system light / dark mode.

<img src="docs/screenshots/demos.png" alt="Demo screens" />

## Run it on an iPhone

You need Node.js, KXBuild installed ([install guide](https://github.com/kxbuild/kxbuild#-install)) and [signing](https://github.com/kxbuild/kxbuild#-signing) set up.

```shell
git clone https://github.com/kxbuild/expo-gallery.git
cd expo-gallery
npm install

# First build only: generate the iOS project (expo prebuild) and install its pods
kxbuild doctor .
cd ios
pod install
cd ..

# Build Release (JavaScript bundled into the app), install on the USB-connected iPhone and launch it
kxbuild run ios/ExpoGallery.xcworkspace -s ExpoGallery -c Release
```

The `ios/` folder is generated from `app.json` and is not checked in. After changing `app.json` or adding a module with native code, run `kxbuild doctor .` and `pod install` again.

The bundle identifier is `com.kxbuild.expogallery`. If your provisioning profile does not cover it, change `ios.bundleIdentifier` in `app.json` before the first `kxbuild doctor .`.

To open one demo right away, pass its id as a launch argument, for example `--args "-demo camera"`. The ids are in [src/demos/index.ts](src/demos/index.ts).

### Fast Refresh in VS Code

Install the KXBuild extension, open this folder, pick the iPhone in the KXBuild view and press F5. The Debug build loads JavaScript from the Expo dev server over the USB cable; save a file and the change appears on the phone right away.

## Project layout

```
app.json                     app name, bundle id, permission texts, config plugins
src/app/                     Expo Router routes
  _layout.tsx                native tabs: Modules and About
  (modules)/index.tsx        searchable module list
  (modules)/[id].tsx         one demo per route
  about.tsx
src/demos/                   the demos, grouped by file; index.ts lists them
src/components/kit.tsx       Page, Section, Info, Button, PermissionGate
```

To add a demo, `npx expo install` the module, write a component in `src/demos/`, add it to `groups` in `src/demos/index.ts`, and add its config plugin to `app.json` if it has one.

## Related repositories

- [**KXBuild**](https://github.com/kxbuild/kxbuild): build, run and publish iOS apps from Windows, Linux or macOS, on the command line or in VS Code
- [SwiftUI Gallery](https://github.com/kxbuild/swift-gallery): 15 SwiftUI demos: controls, lists, animation, gestures, Swift Charts, MapKit, SwiftData
- [UIKit Gallery (Objective-C)](https://github.com/kxbuild/objc-gallery): 14 UIKit demos in Objective-C, every view built in code
- [Flutter Gallery](https://github.com/kxbuild/flutter-gallery): Material and Cupertino widgets plus four complete sample apps
- [React Native Gallery](https://github.com/kxbuild/react-native-gallery): 16 demos of React Native's built-in components and APIs
- [Godot Gallery](https://github.com/kxbuild/godot-gallery): 10 Godot 4 demos exported to iOS
- [Unity Gallery](https://github.com/kxbuild/unity-gallery): 10 Unity 6 demos exported to iOS
- [KXBuild App Templates](https://github.com/kxbuild/kxbuild-app-templates): Project and target templates for `kxbuild project create` and `add-target`

## License

Apache 2.0. See [LICENSE](LICENSE); code taken from the Expo app template keeps its MIT notice in [NOTICE](NOTICE). Expo is a trademark of 650 Industries, Inc.
