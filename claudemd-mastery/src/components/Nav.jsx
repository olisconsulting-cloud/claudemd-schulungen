export default function Nav({ progress }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a href="../../hub/dist/index.html" className="nav-meta" style={{ textDecoration: 'none', padding: '4px 10px', border: '1px solid var(--line)', borderRadius: 999, transition: 'border-color .15s, color .15s', marginRight: 'var(--s-3)' }} title="Zur Uebersicht aller Schulungen">
          ← Uebersicht
        </a>
        <div className="nav-brand">
          <span className="nav-brand-mark" aria-hidden="true" />
          <span>CLAUDE.md Mastery</span>
        </div>
        <div className="nav-progress" aria-hidden="true">
          <div className="nav-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <a href="../../claudemd-verstehen/dist/index.html" className="nav-meta" style={{ textDecoration: 'none', padding: '4px 10px', border: '1px solid var(--line)', borderRadius: 999, transition: 'border-color .15s, color .15s' }} title="Einsteiger-Version ohne Code und Fachjargon">
          ← Einsteiger-Version
        </a>
      </div>
    </nav>
  )
}
