# Krishna Yadav — React Native portfolio

One Expo SDK 58 project for iPhone, iPad, Android phones and tablets, and desktop or mobile browsers. The web edition works on macOS, Windows, and Linux through the browser. The archived dist folder contains the exported website, ready to host at the root of a domain.

## Start on your Mac

Use Node 22.13 or later and npm. Open Terminal in the extracted KrishnaPortfolio folder.

    npm ci
    npm start

For a phone or tablet, connect it to the same Wi-Fi as your Mac. Open the QR code in Expo Go with SDK 58 support. Use the iOS Camera app or the Android Expo Go scanner. Allow local network access if prompted. Keep Metro running. If a network blocks local discovery, try a personal hotspot. For a browser, press w in the Expo terminal or run npm run web from the project folder.

## Native app builds

- Android Studio users can start an Android Virtual Device in Device Manager or connect a physical Android phone with USB debugging. With Java and the Android SDK configured for Expo SDK 58, run npm run android. Expo generates the android directory, compiles the debug app and launches it. Select a connected device with npx expo run:android --device.
- On macOS with Xcode and CocoaPods, run npm run ios to launch an iOS simulator. Use npx expo run:ios --device for an attached iPhone or iPad. Device signing uses your own Apple development team.
- This project uses dev.krishnayadav.portfolio as the suggested app identifier. Change ios.bundleIdentifier and android.package in app.json before your first store submission if needed.

## Publish the website

Live portfolio: https://krishnayadav-dev.netlify.app

1. For an immediate static deployment, upload the contents of dist to the root of your static host. index.html and the _expo, assets and profile.html entries must be served together. To serve it locally, run python3 -m http.server 8080 --directory dist and open http://localhost:8080.
2. For deployment from Git, commit the project plus package-lock.json. Configure the host to use Node 22.13+ and npm ci for installation, npm run build as the build command, and dist as the output directory.
3. Open the deployed HTTPS URL from a phone, tablet, and desktop. For the printable profile, open Recruiter summary then Printable profile.

## Update your portfolio

Edit src/portfolio.json for the headline, bio, roles, links, metrics, projects, skill groups and education. Replace assets/krishna.jpg to update the portrait. Edit src/ui.js to change the palettes. Run npm run build after content changes for the web deployment. Rebuild native apps to deliver bundled content changes.

- The footer uses the device's local calendar year. It refreshes after midnight and when the app returns to the foreground.
- Use YYYY-MM for employment dates and null for an ongoing role. Experience counts unique calendar months across roles, includes endpoint months, and excludes gaps. The current dataset treats the LTM role as ongoing.
- Achievement figures are historical figures from the résumé. Edit their recorded values when you have updated evidence.
- The printable profile is regenerated from the content file before start and build. On native devices the recruiter summary uses the system share sheet.

## Checks

    npm test
    npm run build
    npx expo export --platform android --platform ios --output-dir native-export

The automated tests cover calendar rollover, overlapping jobs, gaps, responsive breakpoints and project search. The web UI was checked at 390, 820 and 1280 pixels. Both native bundles were exported on Linux. Test native installation and device behavior on your own hardware.

## Official documentation

- https://docs.expo.dev/get-started/start-developing/
- https://docs.expo.dev/guides/local-app-development/
- https://docs.expo.dev/workflow/web/
