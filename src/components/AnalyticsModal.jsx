function formatDate(value) {
  if (!value) return 'Unknown'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 'Unknown' : date.toLocaleDateString()
}

function AnalyticsModal({ user, tasks, onClose }) {
  const completed = tasks.filter((task) => task.completed).length
  const pending = tasks.length - completed
  const highPriority = tasks.filter((task) => task.priority === 'high').length

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div className="modal card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <h3>Analytics</h3>
        <div className="analytics-grid">
          <div className="analytic-card">
            <span>Total tasks</span>
            <strong>{tasks.length}</strong>
          </div>
          <div className="analytic-card">
            <span>Completed</span>
            <strong>{completed}</strong>
          </div>
          <div className="analytic-card">
            <span>Pending</span>
            <strong>{pending}</strong>
          </div>
          <div className="analytic-card">
            <span>High priority</span>
            <strong>{highPriority}</strong>
          </div>
          <div className="analytic-card wide">
            <span>Joined date</span>
            <strong>{formatDate(user?.metadata?.creationTime)}</strong>
          </div>
        </div>
        <div className="row-wrap">
          <button type="button" className="btn active" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsModal
