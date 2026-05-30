# 🔄 Authentication Flow Diagram

## Visual Guide to StudyFlow Authentication

---

## 📱 User Journey Map

```
┌─────────────────────────────────────────────────────────────┐
│                    STUDYFLOW APP FLOW                        │
└─────────────────────────────────────────────────────────────┘

┌──────────────┐
│   Browser    │
│  Opens App   │
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│  Auth Check      │
│  (AuthContext)   │
└──────┬───────────┘
       │
       ├─── Not Logged In ──────────────────────────┐
       │                                            │
       ▼                                            ▼
┌──────────────────┐                    ┌──────────────────┐
│ Welcome Screen   │                    │  Protected App   │
│   (/)            │                    │   (/app/*)       │
│                  │                    │                  │
│ • StudyFlow Logo │                    │ • Redirect to /  │
│ • Sign Up Button │                    └──────────────────┘
│ • Log In Button  │
└──────┬───────────┘
       │
       ├─── Click Sign Up ────┐
       │                      │
       ▼                      ▼
┌──────────────────┐   ┌──────────────────┐
│  Signup Screen   │   │  Login Screen    │
│   (/signup)      │   │   (/login)       │
└──────┬───────────┘   └──────┬───────────┘
       │                      │
       ├─── Email/Password ───┤
       │                      │
       ▼                      ▼
┌──────────────────────────────────────┐
│      Firebase Authentication         │
│                                      │
│  • Create Account / Sign In          │
│  • Send Verification Email           │
│  • Save User Data to Firestore       │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│         Logged In Successfully        │
│                                      │
│  • Auth State Updated                │
│  • User Data Loaded                  │
│  • Redirect to /app                  │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│          Main App (/app)             │
│                                      │
│  • Verification Banner (if needed)   │
│  • User Avatar (top right)           │
│  • Home Dashboard                    │
│  • All Features Unlocked             │
└──────────────────────────────────────┘
```

---

## 🔐 Sign Up Flow (Email/Password)

```
User Action                Firebase Action              App State
───────────                ───────────────              ─────────

1. Fill Form
   • Name
   • Email
   • Grade
   • Password
   • Confirm Password
                                                        Validate Form
                                                        ↓
2. Click "Create Account"
                          ──→ createUserWithEmailAndPassword()
                                                        Loading...
                          ←── User Created
                                                        ↓
                          ──→ updateProfile(displayName)
                                                        ↓
                          ──→ sendEmailVerification()
                                                        ↓
                          ──→ setDoc(Firestore)
                              • Save user data
                              • Save grade
                              • Save timestamp
                                                        ↓
                          ←── Success
                                                        Redirect to /app
                                                        ↓
3. See Verification Banner
   "Please verify your email"
                                                        Poll every 10s
                          ──→ user.reload()
                          ←── Check emailVerified
                                                        ↓
4. Click Email Link
                          ──→ Verify Email
                          ←── Email Verified
                                                        Banner Disappears
```

---

## 🔓 Login Flow (Email/Password)

```
User Action                Firebase Action              App State
───────────                ───────────────              ─────────

1. Enter Credentials
   • Email
   • Password
                                                        Validate Form
                                                        ↓
2. Click "Log In"
                          ──→ signInWithEmailAndPassword()
                                                        Loading...
                          ←── User Authenticated
                                                        ↓
                          ──→ getDoc(Firestore)
                              • Load user data
                              • Load tasks
                              • Load sessions
                                                        ↓
                          ←── Data Loaded
                                                        Redirect to /app
                                                        ↓
3. App Loaded
   • Tasks displayed
   • Sessions count shown
   • All data synced
```

---

## 🔵 Google Sign-In Flow

```
User Action                Firebase Action              App State
───────────                ───────────────              ─────────

1. Click "Sign in with Google"
                                                        Open Popup
                                                        ↓
2. Select Google Account
                          ──→ signInWithPopup(GoogleAuthProvider)
                                                        Loading...
                          ←── User Authenticated
                                                        ↓
                          ──→ Check if new user
                              ├─ New: setDoc(Firestore)
                              └─ Existing: getDoc(Firestore)
                                                        ↓
                          ←── Data Ready
                                                        Redirect to /app
                                                        ↓
3. App Loaded
   • No email verification needed
   • All data synced
```

---

## 🔄 Data Sync Flow

```
User Action                Firestore Action             Local State
───────────                ────────────────             ───────────

1. Add Task
   "Complete Math Homework"
                                                        Update Local State
                                                        ↓
                          ──→ updateDoc(users/{uid})
                              tasks: [...tasks, newTask]
                                                        ↓
                          ←── Success
                                                        Task Added

2. Complete Task
   Check checkbox
                                                        Update Local State
                                                        ↓
                          ──→ updateDoc(users/{uid})
                              tasks: [updated tasks]
                                                        ↓
                          ←── Success
                                                        Task Completed

3. Complete Focus Session
   Timer reaches 0:00
                                                        Increment Sessions
                                                        ↓
                          ──→ updateDoc(users/{uid})
                              sessions: sessions + 1
                                                        ↓
                          ←── Success
                                                        Session Saved

4. Login on Another Device
                          ──→ getDoc(users/{uid})
                          ←── All Data
                                                        Load Tasks
                                                        Load Sessions
                                                        ↓
                                                        Data Synced!
```

---

## 🔒 Protected Route Flow

```
User Navigates to /app/*
        ↓
┌───────────────────┐
│  ProtectedRoute   │
│   Component       │
└────────┬──────────┘
         │
         ├─── Check Auth State
         │
         ├─── Loading? ──→ Show Spinner
         │
         ├─── Not Logged In? ──→ Redirect to /
         │
         └─── Logged In? ──→ Render Children
                              ↓
                        ┌─────────────┐
                        │  Main App   │
                        │  Rendered   │
                        └─────────────┘
```

---

## 📧 Email Verification Flow

```
After Signup
     ↓
┌────────────────────────┐
│ sendEmailVerification()│
└────────┬───────────────┘
         │
         ▼
┌────────────────────────┐
│  Email Sent to Inbox   │
└────────┬───────────────┘
         │
         ▼
┌────────────────────────┐
│  Verification Banner   │
│  Shows in App          │
│                        │
│  Poll every 10 seconds │
│  user.reload()         │
└────────┬───────────────┘
         │
         ├─── User Clicks Email Link
         │
         ▼
┌────────────────────────┐
│  Email Verified        │
└────────┬───────────────┘
         │
         ▼
┌────────────────────────┐
│  Banner Disappears     │
│  emailVerified = true  │
└────────────────────────┘
```

---

## 🔑 Password Reset Flow

```
User Action                Firebase Action              App State
───────────                ───────────────              ─────────

1. Click "Forgot password?"
                                                        Show Input
                                                        ↓
2. Enter Email
                                                        Validate Email
                                                        ↓
3. Click Send
                          ──→ sendPasswordResetEmail()
                                                        Loading...
                          ←── Email Sent
                                                        Show Success
                                                        ↓
4. Check Email Inbox
                                                        ↓
5. Click Reset Link
                          ──→ Open Firebase Page
                                                        ↓
6. Enter New Password
                          ──→ Update Password
                          ←── Success
                                                        ↓
7. Return to App
   Log in with new password
```

---

## 👤 User Profile Flow

```
Click Avatar
     ↓
┌────────────────────────┐
│  Dropdown Opens        │
│                        │
│  • User Initials       │
│  • Display Name        │
│  • Email               │
│  • Grade Badge         │
│  • Log Out Button      │
└────────┬───────────────┘
         │
         ├─── Click Log Out
         │
         ▼
┌────────────────────────┐
│  signOut()             │
└────────┬───────────────┘
         │
         ▼
┌────────────────────────┐
│  Auth State Cleared    │
│  Redirect to /         │
└────────────────────────┘
```

---

## 🎯 Complete User Journey

```
┌─────────────────────────────────────────────────────────────┐
│                    COMPLETE FLOW                             │
└─────────────────────────────────────────────────────────────┘

Day 1: New User
───────────────
1. Visit app → Welcome Screen
2. Click "Sign Up"
3. Fill form (name, email, grade, password)
4. Click "Create Account"
5. Email verification sent
6. Redirected to /app
7. See verification banner
8. Check email → Click verify link
9. Banner disappears
10. Start using app!

Day 2: Returning User
──────────────────────
1. Visit app → Welcome Screen
2. Click "Log In"
3. Enter email + password
4. Click "Log In"
5. Redirected to /app
6. All data loaded from Firestore
7. Continue studying!

Day 3: Different Device
───────────────────────
1. Visit app on phone
2. Log in with same account
3. All tasks and sessions appear
4. Add new task on phone
5. Open laptop
6. New task appears automatically
7. Data synced across devices!
```

---

## 🔐 Security Flow

```
Every Request to Firestore
         ↓
┌────────────────────────┐
│  Security Rules Check  │
└────────┬───────────────┘
         │
         ├─── Is user authenticated?
         │    ├─ No → Deny
         │    └─ Yes → Continue
         │
         ├─── Is user accessing own data?
         │    ├─ No → Deny
         │    └─ Yes → Continue
         │
         └─── Allow read/write
                    ↓
              ┌─────────┐
              │ Success │
              └─────────┘
```

---

## 📊 State Management Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    STATE HIERARCHY                           │
└─────────────────────────────────────────────────────────────┘

App.jsx
  └─ AuthProvider (AuthContext)
      ├─ user (Firebase Auth User)
      ├─ loading (boolean)
      └─ Provides to all children
           │
           ├─ WelcomeScreen (public)
           ├─ LoginScreen (public)
           ├─ SignupScreen (public)
           │
           └─ ProtectedRoute
                └─ MainApp
                    ├─ tasks (array)
                    ├─ sessions (number)
                    ├─ userGrade (string)
                    │
                    └─ Provides to all screens
                        ├─ HomeScreen
                        ├─ StudyPlannerScreen
                        ├─ FocusTimerScreen
                        ├─ ProgressScreen
                        └─ StudyTipsScreen
```

---

## 🎨 Component Hierarchy

```
App
 ├─ AuthProvider
 │   └─ Router
 │       ├─ WelcomeScreen (/)
 │       ├─ LoginScreen (/login)
 │       ├─ SignupScreen (/signup)
 │       └─ ProtectedRoute (/app/*)
 │           └─ MainApp
 │               ├─ VerificationBanner
 │               ├─ Header
 │               │   ├─ Logo
 │               │   └─ UserAvatar
 │               │       └─ Dropdown
 │               └─ Routes
 │                   ├─ HomeScreen
 │                   │   └─ StatCards
 │                   ├─ StudyPlannerScreen
 │                   │   └─ TaskItems
 │                   ├─ FocusTimerScreen
 │                   │   └─ CircularRing
 │                   ├─ ProgressScreen
 │                   │   └─ CircularRing
 │                   └─ StudyTipsScreen
```

---

## ✅ Success Indicators

```
✅ User sees Welcome Screen
✅ Can click Sign Up
✅ Form validates correctly
✅ Account created successfully
✅ Email verification sent
✅ Redirected to /app
✅ Verification banner shows
✅ User avatar displays
✅ Can add tasks
✅ Tasks sync to Firestore
✅ Can complete focus session
✅ Sessions sync to Firestore
✅ Can log out
✅ Can log back in
✅ Data persists
✅ Works on multiple devices
```

---

*This diagram shows the complete authentication flow for StudyFlow*
