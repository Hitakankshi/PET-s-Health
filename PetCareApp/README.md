# 🐾 Smart Pet Care & Disease Scanner App

A comprehensive mobile application for pet health monitoring, disease detection, and care management using React Native + Expo.

## Features

### Core Modules (MVP)

1. **Pet Profile System** ✅
   - Create and manage multiple pet profiles
   - Store vaccination history and medical records
   - Track age, weight, and breed information

2. **AI Disease Scanner** ✅
   - Camera-based symptom scanning
   - AI-powered disease detection (simulated for MVP)
   - Instant results with confidence scores
   - Suggested actions and first aid steps

3. **Vet Consultation System** ✅
   - Directory of nearby veterinarians
   - 24/7 emergency vet finder
   - Direct call functionality
   - Map directions to clinics

4. **Smart Pet Food Guide** ✅
   - Safe foods database by pet type
   - Toxic foods warnings
   - Nutritional information
   - Serving suggestions

5. **Voice Assistant** ✅
   - Text-to-speech for results
   - Voice-guided navigation
   - Accessibility support

## Tech Stack

- **Framework**: React Native + Expo
- **Backend**: Firebase (Firestore + Auth)
- **AI/ML**: TensorFlow.js (simulated for MVP)
- **Navigation**: React Navigation
- **Voice**: Expo Speech
- **UI Components**: React Native Paper

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- A Firebase account (for backend services)

## Installation

### 1. Clone the repository
```bash
cd PetCareApp
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a Firestore Database
5. Get your Firebase configuration

### 4. Configure Firebase

Update `src/services/firebase.js` with your Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 5. Start the app
```bash
npx expo start
```

Then:
- Press `a` to open on Android
- Press `i` to open on iOS
- Scan QR code with Expo Go app

## Project Structure

```
PetCareApp/
├── src/
│   ├── components/     # Reusable UI components
│   ├── screens/        # Screen components
│   ├── navigation/     # Navigation configuration
│   ├── services/       # Backend services (Firebase, TF.js, Speech)
│   ├── context/        # React Context providers
│   ├── data/           # Static data files
│   ├── theme/          # Theme colors, typography, spacing
│   └── utils/          # Utility functions
├── assets/             # Images, fonts, models
└── App.js              # Entry point
```

## Screens

### Authentication
- Login
- Register

### Main App
- Home Dashboard
- Pet List / Add Pet / Pet Detail
- AI Disease Scanner
- Scan Results
- Vet Directory
- Food Guide
- Food Detail

## Usage Guide

### Adding a Pet
1. Go to Profile tab
2. Tap "+" button
3. Fill in pet details
4. Upload photo (optional)
5. Save

### Using AI Scanner
1. From Home, tap "Scan Issue"
2. Grant camera permissions
3. Take photo or upload from gallery
4. Review AI analysis
5. Follow suggested actions

### Finding Vets
1. Go to Vets tab
2. Filter by specialty or location
3. Call or get directions
4. Emergency vets highlighted

### Checking Food Safety
1. Go to Food tab
2. Select pet type
3. Browse safe/toxic foods
4. Search specific foods

## Firebase Setup

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/pets/{petId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Storage Rules

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Future Enhancements

- Real TensorFlow.js model integration
- Push notifications for reminders
- Health tracking graphs
- Multi-language support
- Offline mode improvements
- Chat with vets
- Appointment booking system
- Lost pet alerts
- Community features

## Troubleshooting

### Common Issues

**Camera not working:**
- Ensure permissions are granted
- Check device camera access

**Firebase connection errors:**
- Verify Firebase configuration
- Check internet connection
- Ensure Firestore is enabled

**Build errors:**
- Clear cache: `npx expo start -c`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Create an issue on GitHub
- Contact: support@petcareapp.com

## Acknowledgments

- Built with React Native and Expo
- Powered by Firebase
- AI detection simulated for MVP

---

**Note**: This is an MVP version. The AI disease detection uses simulated results for demonstration purposes. In production, this would integrate with a trained TensorFlow.js model for actual disease classification.
