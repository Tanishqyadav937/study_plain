# 🚀 Quick Authentication Setup (5 Minutes)

## Step 1: Create Firebase Project (2 min)

1. Go to https://console.firebase.google.com/
2. Click **"Add project"**
3. Name: `studyflow`
4. Disable Google Analytics
5. Click **"Create project"**

---

## Step 2: Enable Authentication (1 min)

1. Click **"Authentication"** → **"Get started"**
2. Click **"Email/Password"** → Enable → Save
3. Click **"Google"** → Enable → Select support email → Save

---

## Step 3: Create Firestore (1 min)

1. Click **"Firestore Database"** → **"Create database"**
2. Select **"Start in production mode"**
3. Choose location (closest to you)
4. Click **"Enable"**

---

## Step 4: Set Security Rules (30 sec)

1. Go to **"Rules"** tab
2. Paste this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click **"Publish"**

---

## Step 5: Get Config (1 min)

1. Click **⚙️ (Settings)** → **"Project settings"**
2. Scroll to **"Your apps"**
3. Click **Web icon** (`</>`)
4. Register app: `StudyFlow Web`
5. Copy the `firebaseConfig` values

---

## Step 6: Update .env (30 sec)

Open `.env` and add:

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=studyflow-xxxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=studyflow-xxxxx
VITE_FIREBASE_STORAGE_BUCKET=studyflow-xxxxx.appspot.com
VITE_FIREBASE_MESSAGING_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

---

## Step 7: Test! (1 min)

```bash
npm run dev
```

1. Go to http://localhost:5173
2. Click **"Sign Up"**
3. Create account
4. ✅ Done!

---

## ✅ That's It!

Your authentication is now working! 🎉

**What you can do now:**
- ✅ Sign up with email
- ✅ Sign in with Google
- ✅ Reset password
- ✅ Verify email
- ✅ Sync data across devices

---

## 🐛 Quick Troubleshooting

**Error: "configuration-not-found"**
→ Check all 6 env variables are set

**Google Sign-In not working**
→ Make sure you enabled it in Step 2

**Can't save data**
→ Check security rules in Step 4

---

## 📚 More Help

- Detailed guide: `FIREBASE_SETUP.md`
- Features: `AUTH_FEATURES.md`
- Issues: `TROUBLESHOOTING.md`

Happy coding! 🚀
