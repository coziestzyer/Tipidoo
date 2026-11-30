# Tipidoo app (no backend)

All data is sample data stored on the device (localStorage). Edit brands, menus and prices in www/menu.js (instructions at the top of that file). Logos go in www/assets/brands/ (see README.txt there)

## 1. Test on your PC (VS Code)
Open this folder in VS Code, install the "Live Server" extension, right-click www/index.html -> Open with Live Server.
Service workers work on localhost, so the install option appears in Chrome (address bar icon).

## 2. Install on a phone (easiest, no APK)
Upload the www folder to a free HTTPS host, e.g. Netlify Drop (app.netlify.com/drop) or GitHub Pages.
Open the link on the phone:
- Android Chrome: menu -> Install app
- iPhone Safari: Share -> Add to Home Screen
It opens full screen like a normal app and works offline.

## 3. Real Android APK (needs Android Studio + Node.js)
In this folder, in a terminal:
    npm init -y
    npm install @capacitor/core @capacitor/cli @capacitor/android
    npx cap add android
    npx cap sync
    npx cap open android
Android Studio opens; use Build > Build APK(s). Every time you edit www/, run: npx cap sync
(iOS builds need a Mac with Xcode.)
