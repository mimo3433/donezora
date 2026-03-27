import logo from '../assets/donezora-logo.svg'

function Header({ userEmail, onOpenAnalytics, onOpenSettings }) {
  return (
    <header className="card header">
      <div className="brand">
        <img src={logo} alt="Donezora logo" className="brand-logo" />
        <div>
          <h1>Donezora</h1>
          <p>Start. Finish. Done.</p>
        </div>
      </div>
      <div className="row-wrap">
        <span className="muted">{userEmail}</span>
        <button type="button" className="btn" onClick={onOpenAnalytics}>
          Analytics
        </button>
        <button type="button" className="btn" onClick={onOpenSettings}>
          Settings
        </button>
      </div>
    </header>
  )
}

export default Header
