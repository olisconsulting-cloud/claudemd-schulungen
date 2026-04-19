export default function Chapter3() {
  return (
    <section id="k3">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 03</div>
        <h2>Template & Struktur.</h2>
        <p className="lede">
          Eine CONTEXT.md ist keine Prosa-Wueste. Sie hat klare Sektionen, die Claude schnell
          durchsuchen kann. Hier die bewaehrte Struktur.
        </p>

        <h3>Das Standard-Template</h3>

        <pre>{`# CONTEXT — Hintergrund zum Projekt [Name]

## Mission & Zielgruppe

Dieses Projekt loest [Problem] fuer [Zielgruppe].
Haupt-Metrik: [Success-KPI].

## Geschaeftsmodell

[Wie verdient das Projekt Geld?]
[Wer zahlt? Wie viel? Unter welchen Bedingungen?]

## Wichtige Grundsatz-Entscheidungen (ADRs)

### ADR-001: [Entscheidung]
- **Kontext**: [Was war die Situation?]
- **Entscheidung**: [Was wurde beschlossen?]
- **Rationale**: [Warum genau so?]
- **Konsequenzen**: [Was impliziert das?]

### ADR-002: ...

## Architektur-Ueberblick

- [Haupt-Komponenten in 3-5 Saetzen]
- Details: @docs/ARCHITECTURE.md

## Glossar

- **[Begriff]**: [Definition im Projekt-Kontext]
- **[Begriff]**: [Definition]

## Compliance & Rechtliches

[DSGVO-Entscheidungen, Lizenzen, Exportbeschraenkungen]

## Stakeholder

- **Owner**: [Person / Rolle]
- **Kunden**: [Wer benutzt das?]
- **Externe Dependencies**: [APIs, Services, kritische Partner]`}</pre>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            Das ist der Steckbrief deines Projekts. Wer, was, warum, wie — alles in einer einzigen
            Datei. Wenn jemand ploetzlich sagt: „Ich bin neu hier, erklaer mir das Ding in 15 Minuten",
            gibst du ihm die CONTEXT.md und er ist orientiert.
          </p>
        </div>

        <h3>Die ADR-Sektion — das Goldstueck</h3>

        <p>
          <strong>ADR</strong> steht fuer <em>Architecture Decision Record</em>. Es ist das
          Format fuer die Dokumentation strategischer Entscheidungen: <em>Was wurde entschieden,
          warum, mit welchen Konsequenzen.</em>
        </p>

        <p>
          Claude liest ADRs und passt sein Verhalten an. Wenn du z.B. dokumentiert hast „Wir
          nutzen REST statt GraphQL, weil Team-Know-how besser", wird Claude dich nicht bei
          jedem Endpoint-Vorschlag zu GraphQL draengen.
        </p>

        <div className="card" style={{ borderLeft: '2px solid var(--accent)' }}>
          <h4 style={{ marginTop: 0 }}>Ein guter ADR beantwortet vier Fragen</h4>
          <ol style={{ marginBottom: 0 }}>
            <li><strong>Was war die Situation?</strong> (Kontext)</li>
            <li><strong>Was wurde entschieden?</strong> (Die Entscheidung selbst)</li>
            <li><strong>Warum genau so?</strong> (Rationale, inkl. abgelehnter Alternativen)</li>
            <li><strong>Was impliziert das?</strong> (Trade-offs, Folge-Entscheidungen)</li>
          </ol>
        </div>

        <h3>Praxis-Beispiel · echter ADR</h3>

        <pre>{`### ADR-003: Frontend-Stack fuer Landing Pages

- **Kontext**: Wir bauen pro Monat ~3 Landing Pages fuer Kunden.
  Jede Seite soll standalone laufen, portabel sein, schnell laden.

- **Entscheidung**: Vite + React + vite-plugin-singlefile. Alles
  wird in eine einzige dist/index.html gebacken.

- **Rationale**: Next.js kann alles, braucht aber Server-Deployment.
  Vite + singlefile liefert portables HTML, das Kunden per USB-Stick
  mitnehmen koennen. Build-Zeit unter 2 Sekunden. Kein Server-Zwang.
  Abgelehnte Alternativen: Next.js (zu komplex fuer One-Pager),
  Astro (zu wenig Interaktivitaet), plain HTML (zu muehsam bei Updates).

- **Konsequenzen**: Bundle-Groesse kann bei viel JS gross werden.
  Kein Server-Side-Rendering. Fuer SEO-kritische Landing Pages
  muessen wir separat Pre-Rendering pruefen.`}</pre>

        <h3>Was in eine CONTEXT.md NICHT gehoert</h3>

        <div className="card" style={{ borderLeft: '2px solid var(--bad)' }}>
          <ul style={{ marginBottom: 0 }}>
            <li><strong>Aktuelle Todo-Liste</strong> — gehoert ins Issue-System</li>
            <li><strong>Changelog / Aenderungs-Historie</strong> — gehoert in CHANGELOG.md</li>
            <li><strong>Schritt-fuer-Schritt-Workflows</strong> — gehoeren in Skills</li>
            <li><strong>Regeln fuer Commit-Nachrichten</strong> — gehoert in rules/</li>
            <li><strong>Vertrauliche Informationen</strong> — gehoert in einen Passwort-Manager</li>
          </ul>
        </div>

        <div className="divider" />

        <div className="card" style={{ borderLeft: '2px solid var(--accent)' }}>
          <h4 style={{ marginTop: 0 }}>Merksatz fuer CONTEXT.md</h4>
          <p style={{ marginBottom: 0, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.1rem' }}>
            „Stabiles Hintergrund-Wissen. Das Warum, nicht das Was. Auf Abruf, nicht always-on."
          </p>
        </div>
      </div>
    </section>
  )
}
