import { useState, useRef, useEffect } from 'react'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'
import { LogOut, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const getColorFromLetter = (letter) => {
  const colors = {
    A: 'bg-purple-500', B: 'bg-blue-500', C: 'bg-cyan-500', D: 'bg-green-500',
    E: 'bg-emerald-500', F: 'bg-teal-500', G: 'bg-lime-500', H: 'bg-yellow-500',
    I: 'bg-amber-500', J: 'bg-orange-500', K: 'bg-red-500', L: 'bg-pink-500',
    M: 'bg-fuchsia-500', N: 'bg-violet-500', O: 'bg-indigo-500', P: 'bg-purple-600',
    Q: 'bg-blue-600', R: 'bg-cyan-600', S: 'bg-green-600', T: 'bg-emerald-600',
    U: 'bg-teal-600', V: 'bg-lime-600', W: 'bg-yellow-600', X: 'bg-amber-600',
    Y: 'bg-orange-600', Z: 'bg-red-600'
  }
  return colors[letter?.toUpperCase()] || 'bg-purple-500'
}

function UserAvatar({ user, userGrade }) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef(null)
  const navigate = useNavigate()

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'User'
  const initials = displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  const bgColor = getColorFromLetter(displayName[0])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = async () => {
    try {
      await signOut(auth)
      navigate('/')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-10 h-10 rounded-full ${bgColor} flex items-center justify-center font-bold text-white hover:scale-110 transition-transform`}
      >
        {initials}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 glass-card rounded-2xl p-4 shadow-2xl z-50 fade-in">
          <div className="flex items-center gap-3 mb-3 pb-3 border-b border-gray-700">
            <div className={`w-12 h-12 rounded-full ${bgColor} flex items-center justify-center font-bold text-white`}>
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{displayName}</p>
              <p className="text-sm text-gray-400 truncate">{user?.email}</p>
            </div>
          </div>

          {userGrade && (
            <div className="mb-3 pb-3 border-b border-gray-700">
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4 text-purple-400" />
                <span className="text-gray-300">Grade:</span>
                <span className="font-semibold text-purple-400">{userGrade}</span>
              </div>
            </div>
          )}

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </div>
      )}
    </div>
  )
}

export default UserAvatar
