export default function Chapter1() {
  return (
    <section id="k1">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 01</div>
        <h2>Was ein Skill ist.</h2>
        <p className="lede">
          Ein Skill ist kein Tool, kein Command und kein Script. Es ist ein <em>Wissenspaket</em>, das Claude auf Abruf einsetzt. Die eleganteste Loesung fuer das „Immer-geladen-aber-selten-gebraucht"-Problem.
        </p>

        <p>
          Technisch gesehen ist ein Skill ein Ordner mit einer <code>SKILL.md</code>-Datei
          (und optional weiteren Support-Dateien). Der Ordner liegt unter <code>~/.claude/skills/</code>
          oder in einem Projekt-<code>.claude/skills/</code>-Ordner.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">In Laien-Worten</div>
          <p>
            CLAUDE.md ist der Zettel, den Claude jeden Morgen liest. Ein Skill ist ein Ordner voll spezialisierter Anleitungen — der nur aufgemacht wird, wenn das Thema passt. Wie eine Werkzeugkiste, die du nicht staendig mit dir rumschleppst.
          </p>
        </div>

        <h3>Die Anatomie einer SKILL.md</h3>

        <pre>{`---
name: landing-page
description: Landing Pages nach goldenem Schnitt bauen
---

# Landing Page Builder

Du bist der Premium Landing Page Builder.

## Wann aktivieren

Wenn der User Begriffe nutzt wie:
- "Landing Page bauen"
- "Hero Section"
- "Kundenseite"
- "Sales Page"

## Wie vorgehen

1. Briefing einholen (5 Fragen)
2. Design-Richtung vorschlagen (2 Optionen)
3. Code produzieren
4. Design-Regeln durchsetzen

## Design-Regeln

- Charaktervolle Display-Serif
- Max 2 Schriftarten
- Goldener Schnitt fuer Spacing
- Eine Akzentfarbe
...`}</pre>

        <p>
          Zwei Teile: <strong>Frontmatter</strong> (oben, zwischen den drei Strichen) und <strong>Body</strong>. Das Frontmatter ist der Schluessel, ueber den Claude entscheidet, ob der Skill relevant ist. Der Body ist die eigentliche Anleitung.
        </p>

        <h3>Warum Skills revolutionaer sind</h3>

        <div className="card">
          <p style={{ marginBottom: 'var(--s-3)', fontSize: '0.95rem' }}>
            Ein CLAUDE.md-Eintrag kostet Budget in <em>jeder</em> Session — auch wenn er nie relevant wird.
            Ein Skill kostet <em>nichts</em>, solange er nicht aktiv ist. Nur seine kurze description
            wird Claude gezeigt, damit er weiss: „Den gibt es, wenn du ihn brauchst."
          </p>
          <p style={{ marginBottom: 0, fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-hi)' }}>
            → Typische Einsparung: 90% Token-Last bei spezialisiertem Wissen
          </p>
        </div>

        <blockquote className="quote">
          „Unlike CLAUDE.md content, a skill's body loads only when it's used, so long reference
          material costs almost nothing until you need it."
          <cite>— Anthropic Docs · code.claude.com/docs/en/skills</cite>
        </blockquote>
      </div>
    </section>
  )
}
