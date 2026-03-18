
// app.config.js
import 'dotenv/config';

export default ({ config }) => ({
  ...config,
  android: {
    ...config.android,
    package: process.env.ANDROID_PACKAGE || config.android.package,
  },
  ios: {
    ...config.ios,
    bundleIdentifier: process.env.IOS_BUNDLE_ID || config.ios.bundleIdentifier,
  },
});