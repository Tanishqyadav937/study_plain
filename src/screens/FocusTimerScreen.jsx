import { useState, useEffect } from 'react'
import { ArrowLeft, Play, Pause, RotateCcw } from 'lucide-react'
import CircularRing from '../components/CircularRing'
import useTimer from '../hooks/useTimer'

const modes = [
  { id: 'focus', label: 'Focus', duration: 25 * 60 },
  { id: 'short', label: 'Short Break', duration: 5 * 60 },
  { id: 'long', label: 'Long Break', duration: 15 * 60 }
]

function FocusTimerScreen({ navigate, sessions, incrementSessions }) {
  const [currentMode, setCurrentMode] = useState('focus')
  const currentDuration = modes.find(m => m.id === currentMode).duration
  
  const { timeLeft, isRunning, start, pause, reset } = useTimer(currentDuration, () => {
    if (currentMode === 'focus') {
      incrementSessions()
      if (window.confirm('Focus session complete! Take a short break?')) {
        setCurrentMode('short')
      }
    }
  })

  useEffect(() => {
    reset()
  }, [currentMode])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const progress = ((currentDuration - timeLeft) / currentDuration) * 100

  const tomatoes = Array(sessions).fill('🍅').slice(0, 10)

  return (
    <div className="min-h-screen p-6 md:p-8 fade-in">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>

        <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          Focus Timer
        </h1>

        <div className="glass-card rounded-3xl p-6 md:p-8 mb-6">
          <div className="flex gap-2 mb-8">
            {modes.map(mode => (
              <button
                key={mode.id}
                onClick={() => !isRunning && setCurrentMode(mode.id)}
                disabled={isRunning}
                className={`flex-1 py-3 rounded-full font-semibold transition-all ${
                  currentMode === mode.id
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500'
                    : 'bg-[#1a1a2e] hover:bg-[#252540]'
                } ${isRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="flex justify-center mb-8">
            <div className="relative">
              <CircularRing progress={progress} size={280} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl md:text-7xl font-bold">
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            {!isRunning ? (
              <button
                onClick={start}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 transition-transform flex items-center gap-2 font-semibold text-lg"
              >
                <Play className="w-6 h-6" />
                Start
              </button>
            ) : (
              <button
                onClick={pause}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 transition-transform flex items-center gap-2 font-semibold text-lg"
              >
                <Pause className="w-6 h-6" />
                Pause
              </button>
            )}
            <button
              onClick={reset}
              className="px-8 py-4 rounded-full bg-[#1a1a2e] hover:bg-[#252540] transition-colors flex items-center gap-2 font-semibold text-lg"
            >
              <RotateCcw className="w-6 h-6" />
              Reset
            </button>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 text-center">
          <p className="text-lg mb-2">Sessions completed: {sessions}</p>
          <div className="text-3xl">{tomatoes.join(' ')}</div>
        </div>
      </div>
    </div>
  )
}

export default FocusTimerScreen
