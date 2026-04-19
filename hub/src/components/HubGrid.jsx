const groups = [
  {
    label: 'Einsteiger',
    tagline: 'Ohne Code, ohne Fachjargon — fuer jeden lesbar.',
    cards: [
      {
        title: 'CLAUDE.md verstehen',
        subtitle: 'Die Einsteiger-Schulung',
        audience: 'Ohne Programmier-Hintergrund',
        chapters: '7 Kapitel · Glossar',
        duration: 'ca. 35 Min',
        blurb: 'Erklaert CLAUDE.md mit der Praktikanten-Metapher. Kein Code im Hauptflow, alle Fachbegriffe im Glossar. Die ideale erste Lektuere.',
        href: '../../claudemd-verstehen/dist/index.html',
      },
    ],
  },
  {
    label: 'Pro-Schulung',
    tagline: 'Die technische Tiefen-Version fuer Entwickler.',
    cards: [
      {
        title: 'CLAUDE.md Mastery',
        subtitle: 'Die Pro-Schulung',
        audience: 'Entwickler mit Claude-Erfahrung',
        chapters: '10 Kapitel · Cheatsheet · 18 Quellen',
        duration: 'ca. 75 Min',
        blurb: 'Alles zur CLAUDE.md-Datei: Hierarchie, 8 Kernprinzipien, Anti-Pattern-Gallery, Accuracy-Budget, Frontmatter & @-Imports, Review-Workflow. Mit interaktivem Hierarchie-Rechner und Decay-Chart.',
        href: '../../claudemd-mastery/dist/index.html',
      },
    ],
  },
  {
    label: 'Vertiefung — das CLAUDE.md Universum',
    tagline: 'Fuenf eigenstaendige Vertiefungen zu den Dateien rund um CLAUDE.md.',
    cards: [
      {
        title: 'rules/*.md',
        subtitle: 'Pfad-spezifische Rules',
        audience: 'Fuer alle, die Regeln scopen',
        chapters: '4 Kapitel',
        duration: 'ca. 20 Min',
        blurb: 'Warum rules/*.md existiert, wie paths-Frontmatter funktioniert, scoped vs. always-on, und wann rules einer globalen CLAUDE.md vorzuziehen sind.',
        href: '../../claudemd-universum/rules/dist/index.html',
      },
      {
        title: 'SKILL.md',
        subtitle: 'Skills & On-Demand-Loading',
        audience: 'Fuer alle, die spezialisiertes Wissen bauen',
        chapters: '5 Kapitel',
        duration: 'ca. 25 Min',
        blurb: 'Anatomie einer SKILL.md, description-Cap, wie Claude Skills auswaehlt, Skill-Entwicklungs-Workflow, reale Skill-Beispiele.',
        href: '../../claudemd-universum/skills/dist/index.html',
      },
      {
        title: 'CONTEXT.md',
        subtitle: 'Ausgelagerter Hintergrund',
        audience: 'Fuer groessere Projekte',
        chapters: '3 Kapitel',
        duration: 'ca. 15 Min',
        blurb: 'Die Community-Konvention fuer Hintergrund-Wissen, das nicht in CLAUDE.md gehoert aber referenziert werden soll.',
        href: '../../claudemd-universum/context/dist/index.html',
      },
      {
        title: 'REFERENCES.md',
        subtitle: 'Kuratierte externe Links',
        audience: 'Fuer Recherche-schwere Projekte',
        chapters: '3 Kapitel',
        duration: 'ca. 15 Min',
        blurb: 'Wie man externe Quellen kuratiert, ohne CLAUDE.md zu blaehen. Das Prinzip "Verweis statt Kopie" angewandt.',
        href: '../../claudemd-universum/references/dist/index.html',
      },
      {
        title: 'AGENTS.md',
        subtitle: 'Cross-Tool-Konvention',
        audience: 'Fuer Teams mit Multi-IDE-Setups',
        chapters: '4 Kapitel',
        duration: 'ca. 20 Min',
        blurb: 'AGENTS.md als tool-neutrale Schwester-Konvention zu CLAUDE.md. Wie Cursor, Aider und Claude Code sich auf einen gemeinsamen Nenner einigen.',
        href: '../../claudemd-universum/agents/dist/index.html',
      },
    ],
  },
]

function Card({ card }) {
  return (
    <a className="hub-card" href={card.href}>
      <div className="hub-card-title">{card.title}</div>
      <div className="hub-card-subtitle">{card.subtitle}</div>
      <div className="hub-card-meta">
        <div><strong>Fuer:</strong> {card.audience}</div>
        <div><strong>Umfang:</strong> {card.chapters}</div>
        <div><strong>Lesezeit:</strong> {card.duration}</div>
      </div>
      <p className="hub-card-blurb">{card.blurb}</p>
      <div className="hub-card-cta">Schulung oeffnen →</div>
    </a>
  )
}

export default function HubGrid() {
  return (
    <section id="schulungen">
      <div className="container">
        {groups.map((g) => (
          <div key={g.label} className="hub-group">
            <div className="hub-group-header">
              <div className="eyebrow">{g.label}</div>
              <p className="hub-group-tagline">{g.tagline}</p>
            </div>
            <div className="hub-group-grid">
              {g.cards.map((c) => (
                <Card key={c.title} card={c} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
