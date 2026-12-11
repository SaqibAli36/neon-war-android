# NEON WAR — Android Cloud Build

This project packages the supplied NEON WAR game as an Android app using Capacitor.
It does not require Flask or Android Studio on your computer.

## Build an APK on GitHub

1. Create a GitHub repository named `neon-war-android`.
2. Extract this ZIP on your computer.
3. In the new GitHub repository, choose **Add file → Upload files**.
4. Upload the contents INSIDE this folder (including `.github`, `scripts`, `www`,
   `package.json`, and `capacitor.config.json`) to the repository root.
5. Commit the upload to the `main` branch.
6. Open the repository's **Actions** tab.
7. Select **Build NEON WAR Android APK** and open the latest successful run.
8. Under **Artifacts**, download `neon-war-debug-apk` and extract it.
9. Install `app-debug.apk` on your Android phone.

The workflow uses a GitHub-hosted cloud runner. Three.js is copied into the app,
so the game does not need to fetch its 3D engine from a CDN when it starts.

## Notes

- The app launches in landscape orientation.
- This workflow creates a debug APK for device testing.
- A signed Android App Bundle (AAB) and Play Console release signing are a
  separate next step. Do not publish this debug APK to Google Play.
- The app requires Android 7.0 (API 24) or newer with a compatible WebView.
