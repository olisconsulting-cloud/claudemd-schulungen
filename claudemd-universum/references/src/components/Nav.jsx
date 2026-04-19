export default function Nav({ progress }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="../../../hub/dist/index.html" className="nav-meta" style={{ textDecoration: 'none', padding: '4px 10px', border: '1px solid var(--line)', borderRadius: 999, marginRight: 'var(--s-3)' }} title="Zur Uebersicht aller Schulungen">
          ← Uebersicht
        </a>
        <div className="nav-brand">
          <span className="nav-brand-mark" aria-hidden="true" />
          <span>REFERENCES.md · Universum</span>
        </div>
        <div className="nav-progress" aria-hidden="true">
          <div className="nav-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <a
          href="../../../claudemd-mastery/dist/index.html"
          className="nav-meta"
          style={{ textDecoration: 'none', padding: '4px 10px', border: '1px solid var(--line)', borderRadius: 999 }}
          title="Zur Haupt-Schulung"
        >
          ← Mastery
        </a>
      </div>
    </nav>
  )
}
