import { useState } from 'react'

function toDateInputValue(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toISOString().slice(0, 10)
}

function TaskModal({ task, onClose, onSave, onDelete }) {
  const [form, setForm] = useState({
    title: task.title,
    description: task.description,
    category: task.category,
    dueDate: toDateInputValue(task.dueDate),
    priority: task.priority,
    completed: task.completed,
  })
  const [error, setError] = useState('')

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const validate = () => {
    if (!form.title.trim()) return 'Title is required.'
    if (form.dueDate && new Date(form.dueDate) < new Date(new Date().toDateString())) {
      return 'Due date cannot be in the past.'
    }
    return ''
  }

  const handleSave = () => {
    const validation = validate()
    if (validation) {
      setError(validation)
      return
    }
    onSave(task.id, form)
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div className="modal card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <h3>Edit Task</h3>
        {error ? <p className="error">{error}</p> : null}
        <label>
          Title
          <input value={form.title} onChange={(e) => update('title', e.target.value)} />
        </label>
        <label>
          Description
          <textarea value={form.description} onChange={(e) => update('description', e.target.value)} />
        </label>
        <label>
          Category
          <input value={form.category} onChange={(e) => update('category', e.target.value)} />
        </label>
        <label>
          Due date
          <input type="date" value={form.dueDate} onChange={(e) => update('dueDate', e.target.value)} />
        </label>
        <label>
          Priority
          <select value={form.priority} onChange={(e) => update('priority', e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label className="checkbox">
          <input
            checked={form.completed}
            onChange={(e) => update('completed', e.target.checked)}
            type="checkbox"
          />
          Completed
        </label>
        <div className="row-wrap">
          <button type="button" className="btn danger" onClick={() => onDelete(task.id)}>
            Delete
          </button>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn active" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskModal
