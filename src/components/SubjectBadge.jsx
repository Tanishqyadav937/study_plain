const subjectColors = {
  Maths: 'bg-blue-500',
  Science: 'bg-green-500',
  English: 'bg-purple-500',
  History: 'bg-amber-500',
  Other: 'bg-gray-500'
}

function SubjectBadge({ subject }) {
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${subjectColors[subject]}`}>
      {subject}
    </span>
  )
}

export default SubjectBadge
