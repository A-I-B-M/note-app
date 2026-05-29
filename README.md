# Coppy - Secure & Auto-Saving Web Notepad

Coppy is a minimal, distraction-free, full-screen web notepad that automatically saves your notes to Firebase Firestore. It features dynamic URL routing, cross-device syncing, a dark/light mode toggle, and a master password lock screen to keep your notes private.

## ✨ Features
- **True Distraction-Free UI**: Full-screen text editor with a premium "neumorphic" glass-panel design.
- **Dynamic URL Notebooks**: Navigate to `yourwebsite.com/my-note` to instantly create and access a note called "my-note". No URL provided? It automatically generates a secure random ID for you.
- **Auto-Saving**: Simply stop typing for 1 second, and your note is silently and instantly saved to the cloud.
- **Passcode Protected**: The app requires a master key to unlock. Once unlocked, the browser remembers the session via local storage.
- **Light & Dark Mode**: Beautiful and accessible themes that remember your preference.

## 🚀 Setup & Installation

### 1. Firebase Setup
1. Go to your [Firebase Console](https://console.firebase.google.com/).
2. Create a new Web App project.
3. Enable **Firestore Database** (start in test mode or configure your security rules).
4. Get your Firebase Configuration object.

### 2. Configure the App
Open `app.js` and paste your Firebase configuration on line 17:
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

*Optional: Change the master access key in `app.js` (around line 54):*
```javascript
const SECRET_KEY = "your-custom-password"; 
```

### 3. Deploying to Firebase Hosting
This app uses Firebase Hosting's "Single Page App" URL rewriting (configured in `firebase.json`) to allow the dynamic URL feature.

1. Install Firebase CLI globally (if you haven't):
   ```bash
   npm install -g firebase-tools
   ```
2. Log in and initialize the project:
   ```bash
   npx firebase-tools login
   npx firebase-tools init hosting
   ```
   * *Select your project.*
   * *Set public directory to `.`*
   * *Do NOT overwrite `firebase.json` or `index.html` if prompted.*
3. Deploy:
   ```bash
   npx firebase-tools deploy
   ```

## 🛠 Tech Stack
- HTML5 / Vanilla CSS3 (CSS Variables, Flexbox, Grid)
- Vanilla JavaScript (ES6 Modules)
- Firebase Firestore (Cloud Database)
- Firebase Hosting (Static Deployment & URL Rewriting)
