export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-brand">CLAUDE.md Schulung</div>
        <p style={{ maxWidth: 560, fontSize: '0.9rem', lineHeight: 1.6 }}>
          Dieses Dokument folgt den acht Prinzipien, die es lehrt:
          knapp, konkret, ueberpruefbar, mit Verweisen statt Kopien, imperativ, mit klarer Hierarchie,
          mit Sortierung in Skills und Hooks, mit benannten Quellen. Wenn du das Gegenteil siehst, ist es ein Bug.
        </p>
        <div className="footer-meta">
          CLAUDE.md Mastery · v1.0 · Schulungsgrundlage · Stand April 2026
        </div>
      </div>
    </footer>
  )
}
