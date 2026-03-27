import ThemeSwitcher from './ThemeSwitcher'

function SettingsPanel({
  isOpen,
  settings,
  onToggle,
  onClose,
  onSettingsChange,
  onOpenDeleteAccount,
  onLogout,
}) {
  return (
    <>
      <button type="button" className="theme-fab" onClick={onToggle}>
        🎨
      </button>
      <aside className={isOpen ? 'settings-panel open' : 'settings-panel'}>
        <div className="settings-header">
          <h3>Settings</h3>
          <button type="button" className="btn" onClick={onClose}>
            Close
          </button>
        </div>

        <ThemeSwitcher compact />

        <div className="card compact-card">
          <h4>Tasks View</h4>
          <label className="inline-label select-inline">
            View mode
            <select
              value={settings.listMode}
              onChange={(e) => onSettingsChange('listMode', e.target.value)}
            >
              <option value="paged">Pagination</option>
              <option value="infinite">Infinite scroll</option>
            </select>
          </label>
          <label className="inline-label select-inline">
            Tasks per page
            <input
              type="number"
              min="3"
              max="20"
              value={settings.pageSize}
              onChange={(e) => onSettingsChange('pageSize', e.target.value)}
            />
          </label>
        </div>

        <div className="card compact-card">
          <h4>Account</h4>
          <div className="row-wrap">
            <button type="button" className="btn" onClick={onLogout}>
              Logout
            </button>
            <button type="button" className="btn danger" onClick={onOpenDeleteAccount}>
              Delete account
            </button>
          </div>
        </div>
      </aside>
      {isOpen ? <div className="settings-overlay" onClick={onClose} role="presentation" /> : null}
    </>
  )
}

export default SettingsPanel
