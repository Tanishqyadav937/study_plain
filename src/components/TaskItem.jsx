import { Trash2 } from 'lucide-react'
import SubjectBadge from './SubjectBadge'

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`flex items-center gap-4 p-4 rounded-2xl bg-[#1a1a2e] transition-all ${
      task.done ? 'opacity-50' : ''
    }`}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        className="w-5 h-5 rounded cursor-pointer accent-purple-500"
      />
      
      <SubjectBadge subject={task.subject} />
      
      <span className={`flex-1 ${task.done ? 'line-through' : ''}`}>
        {task.name}
      </span>
      
      <button
        onClick={() => onDelete(task.id)}
        className="p-2 rounded-full hover:bg-red-500/20 transition-colors text-red-400"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  )
}

export default TaskItem
