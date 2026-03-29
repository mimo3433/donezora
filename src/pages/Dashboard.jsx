import { useEffect, useMemo, useRef, useState } from 'react'
import { deleteUser, signOut } from 'firebase/auth'
import Header from '../components/Header'
import TaskBubble from '../components/TaskBubble'
import TaskModal from '../components/TaskModal'
import AddTaskModal from '../components/AddTaskModal'
import SettingsPanel from '../components/SettingsPanel'
import ConfirmModal from '../components/ConfirmModal'
import AnalyticsModal from '../components/AnalyticsModal'
import useTasks from '../hooks/useTasks'
import { auth } from '../firebase/config'
import useTheme from '../context/useTheme'

const DEFAULT_SETTINGS = {
  listMode: 'paged',
  pageSize: 5,
}

function Dashboard({ user }) {
  const { theme, gradient } = useTheme()
  const { tasks, addTask, updateTask, deleteTask, toggleTask, clearAllTasks } = useTasks(user.uid)
  const settingsKey = `donezora_ui_${user.uid}`
  const [selectedTask, setSelectedTask] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showAnalytics, setShowAnalytics] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [notice, setNotice] = useState('')
  const [settings, setSettings] = useState(() => {
    const raw = localStorage.getItem(settingsKey)
    if (!raw) return DEFAULT_SETTINGS
    try {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
    } catch {
      return DEFAULT_SETTINGS
    }
  })
  const pageSize = Number(settings.pageSize) || 5
  const [visibleCount, setVisibleCount] = useState(pageSize)
  const sentinelRef = useRef(null)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortBy, setSortBy] = useState('dueDate')

  const pageStyle =
    theme.mode === 'gradient'
      ? { backgroundImage: gradient }
      : theme.mode === 'dark'
        ? { backgroundColor: '#131722' }
        : { backgroundColor: '#f4f6fb' }

  const categories = useMemo(() => {
    const set = new Set(tasks.map((task) => task.category))
    return ['all', ...Array.from(set)]
  }, [tasks])

  const filteredTasks = useMemo(() => {
    const q = query.toLowerCase().trim()
    const sorted = [...tasks]
      .filter((task) => {
        const matchesStatus =
          statusFilter === 'all' ||
          (statusFilter === 'completed' ? task.completed : !task.completed)
        const matchesCategory = categoryFilter === 'all' || task.category === categoryFilter
        const matchesSearch =
          !q ||
          task.title.toLowerCase().includes(q) ||
          task.description.toLowerCase().includes(q) ||
          task.category.toLowerCase().includes(q)
        return matchesStatus && matchesCategory && matchesSearch
      })
      .sort((a, b) => {
        if (sortBy === 'status') return Number(a.completed) - Number(b.completed)
        const left = a.dueDate ? new Date(a.dueDate).getTime() : Number.MAX_SAFE_INTEGER
        const right = b.dueDate ? new Date(b.dueDate).getTime() : Number.MAX_SAFE_INTEGER
        return left - right
      })
    return sorted
  }, [tasks, query, statusFilter, categoryFilter, sortBy])

  const visibleTasks =
    settings.listMode === 'infinite' ? filteredTasks.slice(0, visibleCount) : filteredTasks.slice(0, pageSize)

  const handleLogout = async () => {
    if (!auth) return
    await signOut(auth)
  }

  const applySettings = (key, value) => {
    setSettings((prev) => {
      const next = {
        ...prev,
        [key]:
          key === 'pageSize'
            ? Math.max(3, Math.min(20, Number(value) || DEFAULT_SETTINGS.pageSize))
            : value,
      }
      localStorage.setItem(settingsKey, JSON.stringify(next))
      return next
    })
    setVisibleCount(Math.max(3, Math.min(20, Number(key === 'pageSize' ? value : pageSize) || DEFAULT_SETTINGS.pageSize)))
  }

  const handleDeleteAccount = async () => {
    if (!auth?.currentUser) return
    clearAllTasks()
    await deleteUser(auth.currentUser)
  }

  useEffect(() => {
    if (!notice) return
    const id = setTimeout(() => setNotice(''), 3000)
    return () => clearTimeout(id)
  }, [notice])

  useEffect(() => {
    if (settings.listMode !== 'infinite') return () => {}
    if (!sentinelRef.current) return () => {}

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (!entry.isIntersecting) return
        setVisibleCount((prev) => Math.min(prev + pageSize, filteredTasks.length))
      },
      { threshold: 0.5 },
    )

    observer.observe(sentinelRef.current)
    return () => observer.disconnect()
  }, [filteredTasks.length, pageSize, settings.listMode])

  return (
    <div className={`dashboard theme-${theme.mode} preset-${theme.preset}`} style={pageStyle}>
      <div className="dashboard-inner">
        <Header
          userEmail={user.email}
          onOpenAnalytics={() => setShowAnalytics(true)}
          onOpenSettings={() => setShowSettings(true)}
        />

        {notice ? <div className="notice card">{notice}</div> : null}

        <div className="card controls section-elevated">
          <h3>Search & Filters</h3>
          <div className="row-wrap">
            <input
              placeholder="Search title, category, description..."
              value={query}
              onChange={(e) => {
                setVisibleCount(pageSize)
                setQuery(e.target.value)
              }}
            />
            <select
              value={statusFilter}
              onChange={(e) => {
                setVisibleCount(pageSize)
                setStatusFilter(e.target.value)
              }}
            >
              <option value="all">All status</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => {
                setVisibleCount(pageSize)
                setCategoryFilter(e.target.value)
              }}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="dueDate">Sort by due date</option>
              <option value="status">Sort by status</option>
            </select>
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="card empty-state">
            <p>No tasks found. Add one to get started.</p>
          </div>
        ) : (
          <>
            <div className="task-grid">
              {visibleTasks.map((task) => (
                <TaskBubble
                  key={task.id}
                  task={task}
                  onOpen={setSelectedTask}
                  onToggle={toggleTask}
                />
              ))}
            </div>

            {settings.listMode === 'paged' && filteredTasks.length > pageSize ? (
              <div className="load-more">
                <span className="muted">
                  Showing {Math.min(pageSize, filteredTasks.length)} of {filteredTasks.length}
                </span>
              </div>
            ) : null}

            {settings.listMode === 'infinite' && visibleCount < filteredTasks.length ? (
              <div ref={sentinelRef} className="load-more">
                <button className="load-more-btn" onClick={() => setVisibleCount((prev) => prev + pageSize)}>
                  <span>Load more</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <span className="load-more-hint">
                  Showing {visibleCount} of {filteredTasks.length} tasks
                </span>
              </div>
            ) : null}
          </>
        )}

        <button
          type="button"
          className="add-fab"
          onClick={() => {
            setShowAddModal(true)
            setShowSettings(false)
          }}
          aria-label="Add task"
        >
          +
        </button>

        <SettingsPanel
          isOpen={showSettings}
          settings={settings}
          onToggle={() => setShowSettings((prev) => !prev)}
          onClose={() => setShowSettings(false)}
          onSettingsChange={applySettings}
          onOpenDeleteAccount={() => setShowDeleteConfirm(true)}
          onLogout={handleLogout}
        />

        {selectedTask ? (
          <TaskModal
            task={selectedTask}
            onClose={() => setSelectedTask(null)}
            onSave={(id, updates) => {
              updateTask(id, updates)
              setSelectedTask((prev) => (prev ? { ...prev, ...updates } : null))
              setNotice('Task updated')
            }}
            onDelete={(id) => {
              deleteTask(id)
              setSelectedTask(null)
              setNotice('Task deleted')
            }}
          />
        ) : null}

        {showAddModal ? (
          <AddTaskModal
            onClose={() => setShowAddModal(false)}
            onAdd={(taskInput) => {
              addTask(taskInput)
              setNotice('Task added')
            }}
          />
        ) : null}

        {showAnalytics ? (
          <AnalyticsModal user={user} tasks={tasks} onClose={() => setShowAnalytics(false)} />
        ) : null}

        {showDeleteConfirm ? (
          <ConfirmModal
            title="Delete account?"
            description="This will remove your Firebase account and clear your local tasks on this device."
            onCancel={() => setShowDeleteConfirm(false)}
            onConfirm={handleDeleteAccount}
          />
        ) : null}
      </div>
    </div>
  )
}

export default Dashboard
