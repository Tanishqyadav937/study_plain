import { ArrowLeft } from 'lucide-react'
import CircularRing from '../components/CircularRing'
import StatCard from '../components/StatCard'
import { useEffect, useState } from 'react'

const subjectColors = {
  Maths: 'bg-blue-500',
  Science: 'bg-green-500',
  English: 'bg-purple-500',
  History: 'bg-amber-500',
  Other: 'bg-gray-500'
}

function ProgressScreen({ navigate, tasks, sessions }) {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100)
  }, [])

  const totalTasks = tasks.length
  const doneTasks = tasks.filter(t => t.done).length
  const remainingTasks = totalTasks - doneTasks
  const progressPercent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0

  const getMotivationalMessage = () => {
    if (progressPercent === 0) return "Let's get started!"
    if (progressPercent < 50) return "Keep going, you're doing great!"
    if (progressPercent < 100) return "Halfway there!"
    return "Amazing work!"
  }

  const subjectBreakdown = {}
  tasks.forEach(task => {
    if (!subjectBreakdown[task.subject]) {
      subjectBreakdown[task.subject] = { total: 0, done: 0 }
    }
    subjectBreakdown[task.subject].total++
    if (task.done) subjectBreakdown[task.subject].done++
  })

  return (
    <div className="min-h-screen p-6 md:p-8 fade-in">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>

        <h1 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          My Progress
        </h1>

        <div className="glass-card rounded-3xl p-6 md:p-8 mb-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <CircularRing progress={progressPercent} size={200} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl font-bold">{progressPercent}%</div>
                  <div className="text-sm text-gray-400">Complete</div>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full">
              <h2 className="text-2xl font-bold mb-4">{getMotivationalMessage()}</h2>
              <div className="grid grid-cols-2 gap-4">
                <StatCard label="Total Tasks" value={totalTasks} />
                <StatCard label="Done" value={doneTasks} />
                <StatCard label="Remaining" value={remainingTasks} />
                <StatCard label="Sessions" value={sessions} />
              </div>
            </div>
          </div>
        </div>

        {Object.keys(subjectBreakdown).length > 0 && (
          <div className="glass-card rounded-3xl p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-6">Subject Breakdown</h2>
            <div className="space-y-4">
              {Object.entries(subjectBreakdown).map(([subject, data]) => {
                const percent = Math.round((data.done / data.total) * 100)
                return (
                  <div key={subject}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">{subject}</span>
                      <span className="text-gray-400">{data.done} / {data.total}</span>
                    </div>
                    <div className="h-3 bg-[#1a1a2e] rounded-full overflow-hidden">
                      <div
                        className={`h-full ${subjectColors[subject]} progress-bar-animate`}
                        style={{ width: animate ? `${percent}%` : '0%' }}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProgressScreen
