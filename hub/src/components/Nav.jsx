export default function Nav({ progress }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-brand">
          <span className="nav-brand-mark" aria-hidden="true" />
          <span>CLAUDE.md Schulung · Uebersicht</span>
        </div>
        <div className="nav-progress" aria-hidden="true">
          <div className="nav-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <a
          href="#schulungen"
          className="nav-meta"
          style={{ textDecoration: 'none', padding: '4px 10px', border: '1px solid var(--line)', borderRadius: 999 }}
          title="Direkt zu den Schulungs-Karten"
        >
          ↓ Zu den Schulungen
        </a>
      </div>
    </nav>
  )
}
