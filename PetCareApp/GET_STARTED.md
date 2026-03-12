# 🎯 Pet Care App - Complete Setup Instructions

## Quick Start (Choose Your Path)

### Path A: I Want to Test It NOW ⚡
**Time: 2 minutes**

1. **Open Terminal/PowerShell**
   ```bash
   cd c:\Users\hitak\Downloads\apps\PetCareApp
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npx expo start
   ```

4. **Download Expo Go** on your phone (iOS/Android)

5. **Scan the QR code** that appears in terminal

**Done!** You can now test the app with simulated data.

---

### Path B: I Want Full Production Setup 🚀
**Time: 10-15 minutes**

Follow these steps in order:

#### Step 1: Install Node.js (if not installed)
- Download from: https://nodejs.org/
- Choose LTS version
- Verify: `node --version`

#### Step 2: Create Firebase Project

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Sign in with Google account

2. **Create New Project**
   - Click "Add project"
   - Name: "PetCareApp"
   - Disable Google Analytics (optional)
   - Click "Create project" → Wait for creation

3. **Enable Authentication**
   - Click "Authentication" in left sidebar
   - Click "Get started"
   - Enable "Email/Password" sign-in method
   - Click "Save"

4. **Create Firestore Database**
   - Click "Firestore Database"
   - Click "Create database"
   - Select "Start in test mode"
   - Choose any location
   - Click "Enable"

5. **Get Firebase Configuration**
   - Click gear icon (⚙️) next to "Project Overview"
   - Scroll to "Your apps" section
   - Click web icon (</>)
   - Register app: "PetCareApp Web"
   - Copy the `firebaseConfig` object

#### Step 3: Configure Firebase in Code

1. **Open File**: `src/services/firebase.js`

2. **Replace Lines 7-13** with your config:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_ACTUAL_API_KEY",
     authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_PROJECT_ID.appspot.com",
     messagingSenderId: "YOUR_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

#### Step 4: Install & Run

```bash
cd c:\Users\hitak\Downloads\apps\PetCareApp
npm install
npx expo start
```

#### Step 5: Test on Device

**Option 1: Physical Device (Recommended)**
- Install "Expo Go" from App Store (iOS) or Play Store (Android)
- Scan QR code from terminal

**Option 2: Emulator/Simulator**
- Android: Press `a` in terminal
- iOS (Mac only): Press `i` in terminal

---

## First Time User Guide

### Creating Your Account

1. Open app → Tap "Sign Up"
2. Enter:
   - Full Name
   - Email
   - Password (min 6 characters)
   - Confirm Password
3. Tap "Create Account"

### Adding Your First Pet

1. Go to **Profile** tab (paw icon at bottom)
2. Tap **+** button (top right)
3. Fill in:
   - Pet Name (e.g., "Buddy")
   - Pet Type (Dog/Cat/Bird)
   - Breed (e.g., "Golden Retriever")
   - Age (years)
   - Weight (kg)
   - Gender
4. Add Photo (optional):
   - Camera: Take new photo
   - Gallery: Choose existing
5. Tap "Add Pet"

### Using AI Disease Scanner

1. From **Home**, tap **"Scan Issue"**
2. Grant camera permissions when prompted
3. Options:
   - **Take Photo**: Point camera at pet issue, tap capture button
   - **Upload**: Tap gallery icon, choose photo
4. Review photo
5. Tap **"Analyze"**
6. View AI results with:
   - Detected issues
   - Confidence scores
   - Severity level
   - Suggested actions
7. Tap **"Find Nearby Vet"** if needed

### Checking Food Safety

1. Go to **Food** tab
2. Select pet type (Dog/Cat/Bird)
3. Browse tabs:
   - **Safe Foods**: Green checkmark
   - **Toxic Foods**: Red warning
4. Search specific foods using search bar
5. Tap any food for details
6. Tap 🔊 icon to hear info spoken aloud

### Finding Vets

1. Go to **Vets** tab
2. Use filters:
   - **All Vets**: Shows all veterinarians
   - **24/7 Emergency**: Only emergency vets
3. Search by name/specialty/location
4. For each vet you can:
   - **Call**: Direct phone call
   - **Directions**: Opens Google Maps
   - **Details**: Full information
5. In emergency, tap red emergency banner

---

## Troubleshooting Common Issues

### ❌ "Cannot find module" Error
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### ❌ "Firebase not configured" Error
**Problem:** Firebase credentials not set up

**Solution:**
1. Follow Step 2 above to create Firebase project
2. Update `src/services/firebase.js` with your config
3. Restart app

### ❌ Camera Not Working
**On Simulator:**
- Use gallery upload instead (simulators have limited camera support)

**On Physical Device:**
- Grant camera permissions when prompted
- Check device settings → App permissions

### ❌ Build Errors / Cache Issues
**Solution:**
```bash
npx expo start -c
```
The `-c` flag clears cache

### ❌ Port Already in Use
**Solution:**
```bash
npx expo start --port 19002
```

### ❌ Network Issues / Can't Connect
**Solution:**
1. Check internet connection
2. Try different network (WiFi/mobile data)
3. Restart Expo dev server
4. Check firewall settings

---

## Development Workflow

### Making Changes

1. **Edit Code**: Modify any `.js` files in `src/` folder
2. **Auto Reload**: Changes appear instantly in app
3. **Check Logs**: Watch terminal for errors

### Testing Features

**Must Test:**
- ✅ User registration/login
- ✅ Add/edit/delete pet
- ✅ Camera/gallery for scanning
- ✅ AI scan results display
- ✅ Food guide navigation
- ✅ Vet directory calling
- ✅ Voice assistant playback

### Customization

**Change Colors:**
- Edit: `src/theme/colors.js`
- Modify primary, secondary, accent colors

**Add Diseases:**
- Edit: `src/data/diseases.js`
- Follow existing format

**Add Foods:**
- Edit: `src/data/foods.js`
- Add to safeFoods or toxicFoods sections

**Add Vets:**
- Edit: `src/data/vets.js`
- Include all required fields

---

## Building Production App

### When Ready to Publish

#### Android APK
```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure EAS
eas build:configure

# Build APK
eas build --platform android --profile preview
```

#### iOS App
```bash
# Build for iOS (requires Apple Developer account)
eas build --platform ios
```

#### Publishing to Stores
- **Google Play**: Upload APK
- **App Store**: Upload via Xcode

---

## Project Structure Reference

```
PetCareApp/
├── src/
│   ├── components/        # Reusable UI components
│   │   └── common/       # Button, Card, Input, etc.
│   ├── screens/          # All screen components
│   │   ├── auth/        # Login, Register
│   │   ├── home/        # Home dashboard
│   │   ├── profile/     # Pet management
│   │   ├── scanner/     # AI disease scanner
│   │   ├── vet/         # Vet directory
│   │   └── foodguide/   # Food safety guide
│   ├── services/         # Backend services
│   │   ├── firebase.js  # Firebase configuration
│   │   ├── tfjs/        # TensorFlow.js (AI)
│   │   └── speech.js    # Voice assistant
│   ├── context/          # React Context providers
│   │   ├── AuthContext.js
│   │   └── PetContext.js
│   ├── data/            # Static databases
│   │   ├── diseases.js
│   │   ├── foods.js
│   │   └── vets.js
│   ├── theme/           # Styling constants
│   │   ├── colors.js
│   │   ├── typography.js
│   │   └── spacing.js
│   └── navigation/      # App navigation
│       └── AppNavigator.js
├── assets/              # Images, fonts, models
├── App.js              # Main entry point
├── package.json        # Dependencies
└── Documentation files
```

---

## Key Files to Know

### Configuration
- `src/services/firebase.js` - Firebase setup
- `package.json` - Dependencies list
- `app.json` - Expo configuration

### Core Logic
- `src/context/AuthContext.js` - User authentication
- `src/context/PetContext.js` - Pet data management

### Data Sources
- `src/data/diseases.js` - Disease database
- `src/data/foods.js` - Food safety data
- `src/data/vets.js` - Veterinarian directory

### Main Screens
- `src/screens/home/HomeScreen.js` - Dashboard
- `src/screens/scanner/DiseaseScannerScreen.js` - AI scanner
- `src/screens/profile/PetListScreen.js` - Pet management

---

## Resources & Documentation

### Official Docs
- [Expo](https://docs.expo.dev/)
- [React Native](https://reactnative.dev/)
- [Firebase](https://firebase.google.com/docs)
- [TensorFlow.js](https://www.tensorflow.org/js)

### This Project Docs
- `README.md` - Full documentation
- `QUICKSTART.md` - Quick setup guide
- `IMPLEMENTATION_SUMMARY.md` - What's been built

---

## Success Checklist

Before considering app complete:

**Setup:**
- [ ] Node.js installed
- [ ] Firebase project created
- [ ] Dependencies installed
- [ ] App runs without errors

**Features:**
- [ ] User can register/login
- [ ] Can add/edit/delete pets
- [ ] AI scanner works (even if simulated)
- [ ] Food guide displays correctly
- [ ] Vet directory functional
- [ ] Voice assistant speaks

**Testing:**
- [ ] Tested on physical device
- [ ] All buttons respond
- [ ] Navigation works smoothly
- [ ] No console errors
- [ ] Photos upload correctly

**Polish:**
- [ ] UI looks good on all screens
- [ ] Loading states work
- [ ] Error messages helpful
- [ ] Empty states informative

---

## Need Help?

### Check These First:
1. Read error message carefully
2. Search in README.md
3. Check QUICKSTART.md
4. Review code comments

### Then Try:
1. Google the error message
2. Check Stack Overflow
3. Review Expo/Firebase docs
4. Ask in community forums

---

## Congratulations! 🎉

You now have a fully functional Pet Care App with:
- ✅ User authentication
- ✅ Pet profile management
- ✅ AI-powered disease scanning
- ✅ Comprehensive food guide
- ✅ Veterinary directory
- ✅ Voice assistance

**Next Steps:**
1. Test all features thoroughly
2. Customize design and branding
3. Add more sample data
4. Consider real ML model integration
5. Deploy to production!

**Happy Coding! 🐾**
