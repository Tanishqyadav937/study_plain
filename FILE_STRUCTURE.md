# StudyFlow - File Structure

```
studyflow/
│
├── 📄 Configuration Files
│   ├── package.json              # Dependencies and scripts
│   ├── vite.config.js            # Vite build configuration
│   ├── tailwind.config.js        # Tailwind CSS configuration
│   ├── postcss.config.js         # PostCSS configuration
│   ├── eslint.config.js          # ESLint configuration
│   └── tsconfig.json             # TypeScript configuration
│
├── 🌍 Environment
│   ├── .env                      # Environment variables (add your API key here)
│   └── .env.example              # Environment template
│
├── 📚 Documentation
│   ├── README.md                 # Complete setup and usage guide
│   ├── QUICKSTART.md             # Quick start guide
│   ├── PROJECT_SUMMARY.md        # Project completion summary
│   └── FILE_STRUCTURE.md         # This file
│
├── 🌐 Entry Point
│   └── index.html                # HTML entry with Google Fonts
│
└── 📁 src/
    │
    ├── 🎯 Core Application
    │   ├── main.jsx              # React entry point
    │   ├── App.jsx               # Main app with routing & global state
    │   └── index.css             # Tailwind + custom animations
    │
    ├── 📱 Screens/
    │   ├── HomeScreen.jsx        # Landing page with feature cards
    │   ├── StudyPlannerScreen.jsx # Task management by subject
    │   ├── FocusTimerScreen.jsx  # Pomodoro timer
    │   ├── ProgressScreen.jsx    # Stats and progress visualization
    │   └── StudyTipsScreen.jsx   # AI-powered study tips
    │
    ├── 🧩 Components/
    │   ├── TaskItem.jsx          # Individual task component
    │   ├── SubjectBadge.jsx      # Color-coded subject labels
    │   ├── CircularRing.jsx      # Reusable SVG progress ring
    │   └── StatCard.jsx          # Stat display cards
    │
    └── 🪝 Hooks/
        └── useTimer.js           # Custom timer hook
```

## 📊 File Count Summary

- **Screens:** 5 files
- **Components:** 4 files
- **Hooks:** 1 file
- **Config Files:** 6 files
- **Documentation:** 4 files
- **Total Source Files:** 10 React/JS files

## 🎨 Key Files to Explore

### For Understanding the App Flow:
1. `src/App.jsx` - Start here to see routing and state management
2. `src/screens/HomeScreen.jsx` - Main landing page
3. `src/index.css` - Custom animations and styling

### For Customization:
1. `tailwind.config.js` - Modify colors and theme
2. `src/index.css` - Adjust animations and gradients
3. `.env` - Add your Anthropic API key

### For Features:
1. `src/screens/StudyPlannerScreen.jsx` - Task management
2. `src/screens/FocusTimerScreen.jsx` - Pomodoro timer
3. `src/screens/StudyTipsScreen.jsx` - AI integration
4. `src/hooks/useTimer.js` - Timer logic

## 🔧 Important Files to Configure

### Before First Run:
- `.env` - Add your Anthropic API key (optional, for AI tips)

### For Deployment:
- `vite.config.js` - Adjust build settings if needed
- `package.json` - Verify scripts and dependencies

## 📦 Generated Folders (Not in Git)

- `node_modules/` - Dependencies (created by npm install)
- `dist/` - Production build (created by npm run build)

## 🚀 Quick Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 💡 Tips

- All React components use functional components with hooks
- State management is done via props (no Redux/Context needed)
- Styling is 100% Tailwind CSS (no separate CSS modules)
- Icons are from lucide-react package
- Data persists in browser localStorage
