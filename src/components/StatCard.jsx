function StatCard({ label, value }) {
  return (
    <div className="glass-card rounded-2xl p-4 text-center">
      <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mb-1">
        {value}
      </div>
      <div className="text-sm text-gray-400">{label}</div>
    </div>
  )
}

export default StatCard
