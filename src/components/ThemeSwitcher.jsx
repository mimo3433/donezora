import useTheme from '../context/useTheme'

function ThemeSwitcher({ compact = false }) {
  const { theme, presets, setMode, setPreset, setCustomGradient } = useTheme()

  return (
    <div className={compact ? 'theme-switcher compact' : 'card controls section-elevated theme-switcher'}>
      <h3>Theme</h3>
      <div className="row-wrap">
        <button
          className={theme.mode === 'light' ? 'btn active' : 'btn'}
          onClick={() => setMode('light')}
          type="button"
        >
          Light
        </button>
        <button
          className={theme.mode === 'dark' ? 'btn active' : 'btn'}
          onClick={() => setMode('dark')}
          type="button"
        >
          Dark
        </button>
        <button
          className={theme.mode === 'gradient' ? 'btn active' : 'btn'}
          onClick={() => setMode('gradient')}
          type="button"
        >
          Gradient
        </button>
      </div>

      <div className="row-wrap">
        {Object.keys(presets).map((preset) => (
          <button
            key={preset}
            className={theme.preset === preset ? 'btn active' : 'btn'}
            onClick={() => setPreset(preset)}
            type="button"
          >
            {preset}
          </button>
        ))}
      </div>

      <div className="row-wrap">
        <label className="inline-label">
          Start
          <input
            type="color"
            value={theme.customStart}
            onChange={(e) => setCustomGradient(e.target.value, theme.customEnd)}
          />
        </label>
        <label className="inline-label">
          End
          <input
            type="color"
            value={theme.customEnd}
            onChange={(e) => setCustomGradient(theme.customStart, e.target.value)}
          />
        </label>
      </div>
    </div>
  )
}

export default ThemeSwitcher
