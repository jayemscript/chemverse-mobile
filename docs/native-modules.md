# Expo Native Modules Install List

> Run each command one by one. Check for errors before moving to the next.
> After all installs are done, run `npm run build:android:dev` once to rebuild.

---

## 💾 Storage

### expo-secure-store
Persist sensitive data like tokens, API keys, and credentials securely.
```bash
npx expo install expo-secure-store
```

### @react-native-async-storage/async-storage
General purpose key-value storage. Good for non-sensitive data.
```bash
npx expo install @react-native-async-storage/async-storage
```

---

## 📷 Media & Camera

### expo-image-picker
Pick photos and videos from the device gallery or take new ones.
```bash
npx expo install expo-image-picker
```

### expo-camera
Full camera access — take photos, record video, scan barcodes.
```bash
npx expo install expo-camera
```

### expo-media-library
Read and write to the device photo/video library.
```bash
npx expo install expo-media-library
```

### expo-image
Performant image component with caching, blurhash, and transitions.
```bash
npx expo install expo-image
```

### expo-av
Audio and video playback and recording.
```bash
npx expo install expo-av
```

### expo-video
Modern video playback component (replaces expo-av video).
```bash
npx expo install expo-video
```

---

## 📁 Files & Documents

### expo-file-system
Read, write, delete, and manage files on the device filesystem.
```bash
npx expo install expo-file-system
```

### expo-document-picker
Let users pick any file type from their device storage.
```bash
npx expo install expo-document-picker
```

### expo-sharing
Share files with other apps via the native share sheet.
```bash
npx expo install expo-sharing
```

### expo-clipboard
Read from and write to the device clipboard.
```bash
npx expo install expo-clipboard
```

---

## 📍 Location & Maps

### expo-location
Access GPS, get current location, watch position updates.
```bash
npx expo install expo-location
```

### react-native-maps
Full-featured maps with markers, polygons, and overlays.
```bash
npx expo install react-native-maps
```

---

## 🔔 Notifications

### expo-notifications
Send and receive local and push notifications.
```bash
npx expo install expo-notifications
```

---

## 🔐 Auth & Security

### expo-local-authentication
Biometric auth — Face ID, fingerprint, PIN fallback.
```bash
npx expo install expo-local-authentication
```

### expo-crypto
Hashing (SHA, MD5) and random byte generation.
```bash
npx expo install expo-crypto
```

---

## 📱 Device & System

### expo-device
Get device info — model, OS version, device type.
```bash
npx expo install expo-device
```

### expo-application
App info — version, build number, install time.
```bash
npx expo install expo-application
```

### expo-constants
Access Expo config, app ownership, and device constants.
```bash
npx expo install expo-constants
```

### expo-network
Check network connectivity type (WiFi, cellular, offline).
```bash
npx expo install expo-network
```

### @react-native-community/netinfo
Detailed network state — connection type, reachability, speed.
```bash
npx expo install @react-native-community/netinfo
```

### expo-battery
Monitor battery level and charging state.
```bash
npx expo install expo-battery
```

### expo-brightness
Get and set screen brightness.
```bash
npx expo install expo-brightness
```

### expo-sensors
Access accelerometer, gyroscope, barometer, magnetometer.
```bash
npx expo install expo-sensors
```

---

## 🎨 UI & Animations

### react-native-reanimated
High-performance animations running on the UI thread.
```bash
npx expo install react-native-reanimated
```

### react-native-gesture-handler
Native gesture recognition — pan, pinch, swipe, tap.
```bash
npx expo install react-native-gesture-handler
```

### react-native-safe-area-context
Handle notches, home indicators, and safe area insets.
```bash
npx expo install react-native-safe-area-context
```

### react-native-screens
Native navigation screens for better performance.
```bash
npx expo install react-native-screens
```

### react-native-svg
Render SVG images and icons in React Native.
```bash
npx expo install react-native-svg
```

### expo-blur
Native blur view for iOS and Android.
```bash
npx expo install expo-blur
```

### expo-linear-gradient
Smooth gradient backgrounds and overlays.
```bash
npx expo install expo-linear-gradient
```

### expo-haptics
Trigger haptic feedback — impact, notification, selection.
```bash
npx expo install expo-haptics
```

---

## 🔤 Fonts & Splash

### expo-font
Load and use custom fonts in your app.
```bash
npx expo install expo-font
```

### expo-splash-screen
Control the splash screen — keep it visible while loading assets.
```bash
npx expo install expo-splash-screen
```

---

## 🌐 Web & Linking

### expo-web-browser
Open URLs in an in-app browser with OAuth support.
```bash
npx expo install expo-web-browser
```

### expo-linking
Deep linking — open your app from URLs and handle incoming links.
```bash
npx expo install expo-linking
```

### expo-system-ui
Control system UI — background color, root view appearance.
```bash
npx expo install expo-system-ui
```

### expo-status-bar
Control the status bar style and visibility.
```bash
npx expo install expo-status-bar
```

---

## 📬 Communication

### expo-sms
Send SMS messages via the native SMS app.
```bash
npx expo install expo-sms
```

### expo-mail-composer
Compose and send emails via the native mail app.
```bash
npx expo install expo-mail-composer
```

### expo-calendar
Read and write calendar events.
```bash
npx expo install expo-calendar
```

### expo-contacts
Access and manage device contacts.
```bash
npx expo install expo-contacts
```

### @react-native-community/datetimepicker
Native date and time picker for iOS and Android.
```bash
npx expo install @react-native-community/datetimepicker
```

---

## ✅ After All Installs

Rebuild your dev client to include all native modules:

```bash
npm run build:android:dev
```

Then start the dev server:

```bash
npx expo start
```