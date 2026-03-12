# 🚀 Quick Start Guide - Pet Care App

## Step-by-Step Setup (5 minutes)

### 1. Install Node.js
Download from: https://nodejs.org/

Verify installation:
```bash
node --version
npm --version
```

### 2. Clone/Navigate to Project
```bash
cd c:\Users\hitak\Downloads\apps\PetCareApp
```

### 3. Install Dependencies
```bash
npm install
```

This will install all required packages including:
- React Native + Expo
- Firebase
- TensorFlow.js
- Navigation libraries
- UI components

### 4. Set Up Firebase (Required for auth & data storage)

#### A. Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Enter project name: "PetCareApp"
4. Disable Google Analytics (optional)
5. Click "Create project"

#### B. Enable Authentication
1. In Firebase Console, click "Authentication" in left menu
2. Click "Get started"
3. Enable "Email/Password" sign-in method
4. Click "Save"

#### C. Create Firestore Database
1. Click "Firestore Database" in left menu
2. Click "Create database"
3. Start in **test mode** (for development)
4. Choose location (any is fine)
5. Click "Enable"

#### D. Get Firebase Config
1. Click project settings (gear icon)
2. Scroll to "Your apps" section
3. Click web icon (</>)
4. Register app as "PetCareApp Web"
5. Copy the `firebaseConfig` object

#### E. Update Firebase Config in Code
Open `src/services/firebase.js` and replace:

```javascript
const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_AUTH_DOMAIN",
  projectId: "PASTE_YOUR_PROJECT_ID",
  storageBucket: "PASTE_YOUR_STORAGE_BUCKET",
  messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID",
  appId: "PASTE_YOUR_APP_ID"
};
```

### 5. Start the Development Server
```bash
npx expo start
```

Or if npx doesn't work:
```bash
npm install -g expo-cli
expo start
```

### 6. Run on Device

You have three options:

#### Option A: Expo Go App (Recommended for Testing)
1. Download "Expo Go" from:
   - iOS: App Store
   - Android: Google Play Store
2. Scan QR code shown in terminal with Expo Go app

#### Option B: Android Emulator
Press `a` in the terminal or run:
```bash
expo start --android
```

#### Option C: iOS Simulator (Mac only)
Press `i` in the terminal or run:
```bash
expo start --ios
```

## First Time Usage

### Creating an Account
1. Open app
2. Tap "Sign Up"
3. Enter your details
4. Create account

### Adding Your First Pet
1. Go to Profile tab (paw icon)
2. Tap "+" button
3. Fill in pet information:
   - Name
   - Type (Dog/Cat/Bird)
   - Breed
   - Age
   - Weight
4. Add photo (optional)
5. Save

### Try the AI Scanner
1. From Home, tap "Scan Issue"
2. Grant camera permissions
3. Take a photo of your pet
4. Review results (simulated for MVP)

### Check Food Safety
1. Go to Food tab
2. Select your pet type
3. Browse safe/toxic foods
4. Search for specific foods

## Troubleshooting

### "Cannot find module" errors
```bash
rm -rf node_modules
npm install
```

### "Firebase not configured" error
Make sure you updated `src/services/firebase.js` with your actual Firebase config.

### Camera not working
- On physical device: Grant camera permissions when prompted
- On simulator: Use gallery upload instead

### Build cache issues
```bash
npx expo start -c
```

### Port already in use
```bash
npx expo start --port 19002
```

## Development Tips

### Hot Reload
Changes to your code automatically reload in the app. No need to restart!

### Debug Menu
Shake your device or press:
- iOS Simulator: Cmd + D
- Android Emulator: Cmd + M (Mac) or Ctrl + M (Windows)

### View Logs
Check the terminal where Expo is running for console logs.

## Next Steps

1. **Test All Features**: Login, add pets, scan, browse foods
2. **Customize**: Modify colors in `src/theme/colors.js`
3. **Add Data**: Edit diseases in `src/data/diseases.js`
4. **Build APK**: When ready, build for production

## Building Production App

### Android APK
```bash
eas build --platform android
```

### iOS App
```bash
eas build --platform ios
```

Note: You'll need an Expo account for building.

## Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Firebase Documentation](https://firebase.google.com/docs)

## Support

If you encounter issues:
1. Check this guide thoroughly
2. Search GitHub issues
3. Check Expo forums
4. Review Firebase documentation

---

**Happy Coding! 🐾**
