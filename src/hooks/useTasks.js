import { useEffect, useMemo, useState } from 'react'

function id() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function normalizeTask(input) {
  return {
    id: input.id ?? id(),
    title: input.title?.trim() ?? '',
    description: input.description?.trim() ?? '',
    category: input.category?.trim() ?? 'General',
    dueDate: input.dueDate ?? '',
    priority: input.priority ?? 'medium',
    completed: Boolean(input.completed),
    createdAt: input.createdAt ?? Date.now(),
    updatedAt: Date.now(),
  }
}

export default function useTasks(userId) {
  const storageKey = useMemo(() => `donezora_tasks_${userId}`, [userId])
  const [tasks, setTasks] = useState(() => {
    if (!userId) return []
    const raw = localStorage.getItem(storageKey)
    if (!raw) return []

    try {
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed.map(normalizeTask) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    if (!userId) return
    localStorage.setItem(storageKey, JSON.stringify(tasks))
  }, [storageKey, tasks, userId])

  const addTask = (taskInput) => {
    const task = normalizeTask(taskInput)
    setTasks((prev) => [task, ...prev])
  }

  const updateTask = (taskId, updates) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? normalizeTask({ ...task, ...updates, id: task.id }) : task,
      ),
    )
  }

  const deleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
  }

  const toggleTask = (taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed, updatedAt: Date.now() } : task,
      ),
    )
  }

  const clearAllTasks = () => {
    setTasks([])
    localStorage.removeItem(storageKey)
  }

  return { tasks, addTask, updateTask, deleteTask, toggleTask, clearAllTasks }
}
