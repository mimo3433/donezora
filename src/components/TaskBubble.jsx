function formatDate(value) {
  if (!value) return 'No due date'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 'Invalid date' : date.toLocaleDateString()
}

function TaskBubble({ task, onOpen, onToggle }) {
  return (
    <button
      type="button"
      className={task.completed ? 'task-bubble completed' : 'task-bubble'}
      onClick={() => onOpen(task)}
    >
      <div className="task-row">
        <span className={`priority-chip ${task.priority}`}>{task.priority}</span>
        <label className="checkbox" onClick={(e) => e.stopPropagation()}>
          <input
            checked={task.completed}
            type="checkbox"
            onChange={() => onToggle(task.id)}
            aria-label={`Toggle ${task.title}`}
          />
          {task.completed ? 'Done' : 'Pending'}
        </label>
      </div>
      <h4>{task.title}</h4>
      <p>{task.category}</p>
      <small>Due: {formatDate(task.dueDate)}</small>
    </button>
  )
}

export default TaskBubble
