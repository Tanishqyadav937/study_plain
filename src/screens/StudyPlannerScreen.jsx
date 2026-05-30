import { useState } from 'react'
import { ArrowLeft, Plus } from 'lucide-react'
import TaskItem from '../components/TaskItem'

const subjects = ['Maths', 'Science', 'English', 'History', 'Other']

function StudyPlannerScreen({ navigate, tasks, addTask, toggleTask, deleteTask }) {
  const [selectedSubject, setSelectedSubject] = useState('Maths')
  const [taskName, setTaskName] = useState('')

  const handleAddTask = () => {
    if (taskName.trim()) {
      addTask(selectedSubject, taskName.trim())
      setTaskName('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTask()
    }
  }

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
          Study Planner
        </h1>

        <div className="glass-card rounded-3xl p-6 md:p-8 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-6 py-3 rounded-full bg-[#1a1a2e] border border-gray-700 focus:border-purple-500 focus:outline-none transition-colors"
            >
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>

            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Add a task..."
                className="flex-1 px-6 py-3 rounded-full bg-[#1a1a2e] border border-gray-700 focus:border-purple-500 focus:outline-none transition-colors"
              />
              <button
                onClick={handleAddTask}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 transition-transform flex items-center gap-2 font-semibold"
              >
                <Plus className="w-5 h-5" />
                Add
              </button>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 md:p-8">
          {tasks.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📚</div>
              <p className="text-xl text-gray-400">No tasks yet — add one above!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StudyPlannerScreen
