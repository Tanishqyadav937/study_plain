import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useEffect } from 'react'

function WelcomeScreen() {
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      navigate('/app')
    }
  }, [user, navigate])

  return (
    <div className="min-h-screen flex items-center justify-center p-6 fade-in">
      <div className="max-w-md w-full text-center">
        <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          StudyFlow
        </h1>
        
        <p className="text-xl text-gray-400 mb-12">
          Your personal study companion
        </p>

        <div className="space-y-4">
          <button
            onClick={() => navigate('/signup')}
            className="w-full py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 transition-transform font-semibold text-lg"
          >
            Sign Up
          </button>

          <button
            onClick={() => navigate('/login')}
            className="w-full py-4 rounded-full bg-[#1a1a2e] hover:bg-[#252540] transition-colors font-semibold text-lg"
          >
            Log In
          </button>
        </div>

        <p className="text-sm text-gray-500 mt-12">
          Built for students, by students
        </p>
      </div>
    </div>
  )
}

export default WelcomeScreen
