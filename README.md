# StudyFlow — Daily Study Planner

A beautiful, modern student productivity app built with React and Tailwind CSS. Features AI-powered study tips using Claude API, Pomodoro timer, task management, and progress tracking.

## Features

- 📚 **Study Planner** - Organize tasks by subject with color-coded badges
- ⏱️ **Focus Timer** - Pomodoro technique with 25/5/15 minute intervals
- 📊 **Progress Tracking** - Visual progress rings and subject breakdowns
- ✨ **AI Study Tips** - Personalized advice from Claude AI based on your mood and goals
- 🌙 **Dark Mode** - Beautiful glass morphism design with animated gradients
- 💾 **Local Storage** - All data persists in your browser

## Tech Stack

- React 18 (functional components + hooks)
- Tailwind CSS for styling
- Lucide React for icons
- Google Gemini 2.0 API for AI tips
- Firebase Authentication for user management
- Firebase Firestore for data persistence
- React Router v6 for routing
- Vite for build tooling

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Keys

#### Google Gemini API (for AI Tips)
The API key has already been added for you, but you can replace it with your own if needed.

#### Firebase (for Authentication & Database)
**You MUST set up Firebase to use the app.** Follow the detailed guide in `FIREBASE_SETUP.md`

Quick steps:
1. Create a Firebase project at https://console.firebase.google.com/
2. Enable Email/Password and Google authentication
3. Create a Firestore database
4. Copy your Firebase config to `.env`:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_ID=your_messaging_id
VITE_FIREBASE_APP_ID=your_app_id
```

**See `FIREBASE_SETUP.md` for complete step-by-step instructions.**

### 3. Run the Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── App.jsx              # Main router with AuthProvider
├── MainApp.jsx          # Protected app with Firestore sync
├── main.jsx             # React entry point
├── index.css            # Tailwind + custom animations
├── firebase.js          # Firebase configuration
├── context/
│   └── AuthContext.jsx  # Authentication context
├── screens/
│   ├── WelcomeScreen.jsx      # Landing page
│   ├── LoginScreen.jsx        # Login with email/Google
│   ├── SignupScreen.jsx       # Sign up with email/Google
│   ├── HomeScreen.jsx         # Main dashboard
│   ├── StudyPlannerScreen.jsx # Task management
│   ├── FocusTimerScreen.jsx   # Pomodoro timer
│   ├── ProgressScreen.jsx     # Stats and progress
│   └── StudyTipsScreen.jsx    # AI study tips
├── components/
│   ├── ProtectedRoute.jsx     # Route protection
│   ├── UserAvatar.jsx         # User profile dropdown
│   ├── VerificationBanner.jsx # Email verification banner
│   ├── TaskItem.jsx           # Task component
│   ├── SubjectBadge.jsx       # Subject labels
│   ├── CircularRing.jsx       # Progress ring
│   └── StatCard.jsx           # Stat cards
└── hooks/
    └── useTimer.js            # Timer logic
```

## Usage

### Authentication
- **Sign Up:** Create account with email/password or Google
- **Login:** Access your account
- **Email Verification:** Verify your email for security
- **Password Reset:** Use "Forgot password?" link

### Study Planner
- Select a subject from the dropdown
- Add tasks with the input field
- Check off completed tasks
- Delete tasks you no longer need

### Focus Timer
- Choose between Focus (25 min), Short Break (5 min), or Long Break (15 min)
- Click Start to begin the timer
- Timer auto-suggests breaks after focus sessions
- Track completed sessions with tomato icons

### My Progress
- View overall completion percentage
- See stats for total, done, and remaining tasks
- Track focus sessions completed
- View per-subject progress bars

### Study Tips AI
- Select your current mood
- Choose focus areas (can select multiple)
- Click "Generate AI Tip" to get personalized advice from Google Gemini 2.0
- Save up to 5 tips for later reference
- Copy tips to clipboard

## Environment Variables

- `VITE_GEMINI_API_KEY` - Your Google Gemini API key (for AI tips)
- `VITE_FIREBASE_API_KEY` - Firebase API key
- `VITE_FIREBASE_AUTH_DOMAIN` - Firebase auth domain
- `VITE_FIREBASE_PROJECT_ID` - Firebase project ID
- `VITE_FIREBASE_STORAGE_BUCKET` - Firebase storage bucket
- `VITE_FIREBASE_MESSAGING_ID` - Firebase messaging sender ID
- `VITE_FIREBASE_APP_ID` - Firebase app ID

**See `FIREBASE_SETUP.md` for how to get these values.**

## Browser Support

Works on all modern browsers. Tested on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Responsive Design

Fully responsive from mobile (375px) to desktop (1280px+)

## License

MIT

## Credits

Built with ❤️ for students everywhere
