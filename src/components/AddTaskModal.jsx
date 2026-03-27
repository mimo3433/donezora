import { useState } from 'react'

function AddTaskModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'General',
    dueDate: '',
    priority: 'medium',
  })
  const [error, setError] = useState('')

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = () => {
    if (!form.title.trim()) {
      setError('Task title is required.')
      return
    }

    if (form.dueDate && new Date(form.dueDate) < new Date(new Date().toDateString())) {
      setError('Due date cannot be in the past.')
      return
    }

    onAdd(form)
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div className="modal card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <h3>Add Task</h3>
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
        <div className="row-wrap">
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn active" onClick={handleSubmit}>
            Add task
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddTaskModal
