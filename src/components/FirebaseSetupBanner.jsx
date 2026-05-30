import { AlertCircle } from 'lucide-react'

function FirebaseSetupBanner() {
  const isFirebaseConfigured = import.meta.env.VITE_FIREBASE_API_KEY && 
                                import.meta.env.VITE_FIREBASE_API_KEY !== ''

  if (isFirebaseConfigured) return null

  return (
    <div className="bg-orange-500/20 border-b border-orange-500/30 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center gap-3">
        <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0" />
        <div className="flex-1">
          <p className="text-sm text-orange-100">
            <strong>Firebase not configured!</strong> Authentication features are disabled. 
            See <code className="bg-orange-500/30 px-2 py-0.5 rounded">QUICK_AUTH_SETUP.md</code> to set up Firebase in 5 minutes.
          </p>
        </div>
      </div>
    </div>
  )
}

export default FirebaseSetupBanner
