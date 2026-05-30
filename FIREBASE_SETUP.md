## Firebase Setup Guide for StudyFlow

This guide will help you set up Firebase Authentication and Firestore for the StudyFlow app.

---

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: `studyflow` (or your preferred name)
4. Disable Google Analytics (optional, not needed for this app)
5. Click **"Create project"**

---

## Step 2: Register Your Web App

1. In your Firebase project dashboard, click the **Web icon** (`</>`)
2. Register app with nickname: `StudyFlow Web`
3. **Don't** check "Firebase Hosting" (not needed)
4. Click **"Register app"**
5. Copy the `firebaseConfig` object (you'll need this later)
6. Click **"Continue to console"**

---

## Step 3: Enable Authentication

### Enable Email/Password Authentication:
1. In Firebase Console, go to **Build** → **Authentication**
2. Click **"Get started"**
3. Go to **"Sign-in method"** tab
4. Click on **"Email/Password"**
5. **Enable** the first toggle (Email/Password)
6. Click **"Save"**

### Enable Google Sign-In:
1. Still in **"Sign-in method"** tab
2. Click on **"Google"**
3. **Enable** the toggle
4. Select a **Project support email** from dropdown
5. Click **"Save"**

---

## Step 4: Set Up Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click **"Create database"**
3. Select **"Start in production mode"** (we'll add rules next)
4. Choose a location (select closest to your users)
5. Click **"Enable"**

### Set Firestore Security Rules:
1. Go to **"Rules"** tab in Firestore
2. Replace the rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click **"Publish"**

---

## Step 5: Configure Your App

1. Open your `.env` file in the project root
2. Add your Firebase configuration:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Where to find these values:
1. Go to Firebase Console → Project Settings (gear icon)
2. Scroll down to **"Your apps"** section
3. Find your web app
4. Copy each value from the `firebaseConfig` object

**Example:**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",           // → VITE_FIREBASE_API_KEY
  authDomain: "studyflow.firebaseapp.com",  // → VITE_FIREBASE_AUTH_DOMAIN
  projectId: "studyflow",         // → VITE_FIREBASE_PROJECT_ID
  storageBucket: "studyflow.appspot.com",   // → VITE_FIREBASE_STORAGE_BUCKET
  messagingSenderId: "123456789", // → VITE_FIREBASE_MESSAGING_ID
  appId: "1:123456789:web:abc123" // → VITE_FIREBASE_APP_ID
};
```

---

## Step 6: Configure Authorized Domains

For Google Sign-In to work:

1. Go to **Authentication** → **Settings** → **Authorized domains**
2. Add your domains:
   - `localhost` (already added by default)
   - Your production domain (if deploying)

---

## Step 7: Test Your Setup

1. **Start the dev server:**
   ```bash
   npm run dev
   ```

2. **Test Sign Up:**
   - Go to http://localhost:5173
   - Click "Sign Up"
   - Fill in the form
   - Click "Create Account"
   - Check your email for verification

3. **Test Google Sign-In:**
   - Click "Sign up with Google"
   - Select your Google account
   - Should redirect to app

4. **Test Login:**
   - Log out
   - Click "Log In"
   - Enter your credentials
   - Should redirect to app

5. **Verify Firestore:**
   - Go to Firebase Console → Firestore Database
   - You should see a `users` collection
   - Click on your user document
   - Should see: `displayName`, `email`, `grade`, `createdAt`

---

## Troubleshooting

### Error: "Firebase: Error (auth/configuration-not-found)"
**Solution:** Make sure all Firebase environment variables are set in `.env`

### Error: "Firebase: Error (auth/unauthorized-domain)"
**Solution:** Add your domain to Authorized domains in Firebase Console

### Google Sign-In popup blocked
**Solution:** Allow popups for localhost in your browser settings

### Email verification not sending
**Solution:** 
1. Check Firebase Console → Authentication → Templates
2. Make sure email templates are enabled
3. Check spam folder

### Firestore permission denied
**Solution:** Make sure you published the security rules in Step 4

---

## Firebase Console Quick Links

- **Authentication Users:** https://console.firebase.google.com/project/YOUR_PROJECT/authentication/users
- **Firestore Data:** https://console.firebase.google.com/project/YOUR_PROJECT/firestore/data
- **Project Settings:** https://console.firebase.google.com/project/YOUR_PROJECT/settings/general

---

## Security Best Practices

1. ✅ **Never commit `.env` to git** (already in `.gitignore`)
2. ✅ **Use Firestore security rules** (already configured)
3. ✅ **Validate user input** (already implemented)
4. ✅ **Use environment variables** (already implemented)
5. ✅ **Enable email verification** (already implemented)

---

## What's Stored in Firestore

### Collection: `users/{userId}`
```javascript
{
  displayName: "John Doe",
  email: "john@example.com",
  grade: "Grade 10",
  createdAt: "2024-01-15T10:30:00.000Z",
  tasks: [
    {
      id: 1234567890,
      subject: "Maths",
      name: "Complete homework",
      done: false
    }
  ],
  sessions: 5
}
```

---

## Next Steps

After Firebase is set up:

1. ✅ Users can sign up with email/password
2. ✅ Users can sign in with Google
3. ✅ Email verification is sent automatically
4. ✅ User data persists across devices
5. ✅ Tasks and sessions sync to Firestore
6. ✅ Protected routes work correctly

Your StudyFlow app is now fully functional with authentication! 🎉
