import { BookOpen, Timer, TrendingUp, Sparkles } from 'lucide-react'
import StatCard from '../components/StatCard'

function HomeScreen({ navigate, tasks, sessions }) {
  const today = new Date()
  const dateString = today.toLocaleDateString('en-US', { 
    weekday: 'long', 
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  const totalTasks = tasks.length
  const doneTasks = tasks.filter(t => t.done).length
  const progressPercent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0

  const features = [
    {
      id: 'planner',
      icon: BookOpen,
      title: 'Study Planner',
      description: 'Organize your tasks by subject',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'timer',
      icon: Timer,
      title: 'Focus Timer',
      description: 'Pomodoro technique for productivity',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 'progress',
      icon: TrendingUp,
      title: 'My Progress',
      description: 'Track your study achievements',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      id: 'tips',
      icon: Sparkles,
      title: 'Study Tips AI',
      description: 'Get personalized study advice',
      gradient: 'from-purple-500 to-blue-500'
    }
  ]

  return (
    <div className="min-h-screen p-6 md:p-8 fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
            StudyFlow
          </h1>
          <p className="text-gray-400 text-lg">{dateString}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Tasks Added" value={totalTasks} />
          <StatCard label="Tasks Done" value={doneTasks} />
          <StatCard label="Progress" value={`${progressPercent}%`} />
          <StatCard label="Focus Sessions" value={sessions} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map(feature => (
            <button
              key={feature.id}
              onClick={() => navigate(feature.id)}
              className="glass-card rounded-3xl p-8 text-left transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HomeScreen
