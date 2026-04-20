import { Accordion, AccordionItem } from '../Accordion.jsx'

const antiPatterns = [
  {
    title: 'Linter-Jobs duplizieren',
    preview: 'Einrueckung, Whitespace, Zeilenlaenge',
    bad: '- Verwende 2 Spaces\n- Keine trailing whitespace\n- Zeilenlänge max 100',
    why: 'Das macht ein Linter besser — zuverlaessig, immer gleich, ohne Kontext-Budget zu kosten. Gib das nicht deinem LLM.',
    fix: 'Linter konfigurieren (.prettierrc, eslint.config.js). Aus CLAUDE.md raus.',
  },
  {
    title: 'Persona-Theater',
    preview: '"Du bist ein erfahrener Senior..."',
    bad: 'Du bist ein erfahrener Senior-Entwickler mit 15 Jahren Backend-Expertise und einem besonderen Auge für Qualität...',
    why: 'Claude ist bereits Claude. Personas ohne funktionalen Effekt kosten Tokens und verzerren Verhalten unvorhersehbar.',
    fix: 'Nur Rollen, die Verhalten ändern. „Challenge mich, bestätige nicht" > „Du bist kritisch".',
  },
  {
    title: '/init blind akzeptiert',
    preview: 'Auto-generierter Ordnerbaum',
    bad: '## Directory Structure\n- /src - Source files\n- /tests - Test files\n- /docs - Documentation...',
    why: 'Auto-generierte CLAUDE.md performt messbar schlechter als leere: +20% Inference-Kosten und messbar reduzierte Erfolgsrate (Benchmark via blog.lakshminp, 2026).',
    fix: 'Entweder leer lassen oder manuell kuratieren. /init ist Startpunkt, nicht Endpunkt.',
  },
  {
    title: 'File-fuer-File-Beschreibungen',
    preview: 'Redundanz — Claude liest den Baum selbst',
    bad: '- /src/utils/parser.ts enthält den Parser\n- /src/utils/formatter.ts enthält den Formatter\n- /src/utils/validator.ts ...',
    why: 'Claude liest den Dateibaum selbst. Das sind keine Instructions, das ist Redundanz.',
    fix: 'Nur Non-Obvious: „/src/legacy/ wird Q3/2026 entfernt — nicht editieren."',
  },
  {
    title: 'Style-Guides als Prosa',
    preview: 'Nicht ueberpruefbar, nicht trigger-action',
    bad: 'Wir legen Wert auf einen klaren, verständlichen Code-Stil. Funktionen sollten möglichst kurz sein und nur eine einzige Verantwortung tragen...',
    why: 'Nicht überprüfbar. Nicht trigger-action. Jede Prosa-Zeile nimmt einer konkreten Regel den Slot.',
    fix: 'In Bullets mit Zahlen: „Funktionen max. 40 Zeilen. Max. 3 Parameter."',
  },
  {
    title: 'Chronicle / Changelog inline',
    preview: 'Waechst organisch, kostet bei jeder Session',
    bad: '## Änderungsverlauf\n- 2026-01-15: Dark Mode hinzugefügt\n- 2026-02-03: Auth-Middleware refactored\n- 2026-02-14: ...',
    why: 'Wächst organisch, kostet bei jeder Session Budget, bringt Claude nichts für aktuelle Tasks.',
    fix: 'Auslagern in CHANGELOG.md. Nie im Always-On-Pfad halten.',
  },
  {
    title: 'Redundanz zu Rules-Dateien',
    preview: 'Zwei Quellen driften auseinander',
    bad: 'CLAUDE.md enthält „Commit auf Deutsch" und ~/.claude/rules/always-git.md enthält „Commit auf Deutsch".',
    why: 'Zwei Quellen der Wahrheit driften. Bei Konflikt weiß niemand was gilt. Double-Budget für nichts.',
    fix: 'Eine Quelle. Falls Rules-Datei existiert: CLAUDE.md zeigt per Verweis darauf oder enthält die Regel gar nicht.',
  },
  {
    title: 'Selbstverstaendlichkeiten',
    preview: '"Schreibe sicheren Code", "Vermeide Bugs"',
    bad: '- Schreibe sicheren Code\n- Schreibe testbaren Code\n- Achte auf Performance\n- Vermeide Bugs',
    why: 'Claude weiß das. Diese Zeilen existieren, damit sich der Autor gut fühlt. Sie helfen niemandem.',
    fix: 'Streichen. Ohne Ersatz.',
  },
]

export default function Chapter7() {
  return (
    <section id="k7">
      <div className="container">
        <div className="chapter-intro">
          <div className="eyebrow">Kapitel 07 · Anti-Pattern-Gallery</div>
          <h2>Acht Fehler, die fast alle machen.</h2>
          <p className="lede">
            Die häufigsten Bugs in CLAUDE.md-Files, gesammelt aus Reviews, GitHub-Issues und
            echter Praxis bei der Arbeit mit Claude Code. Klick auf jedes Anti-Pattern, um das Beispiel und den Fix zu sehen. Streiche jeden, den du bei dir findest.
          </p>
        </div>

        <div className="container-narrow" style={{ padding: 0 }}>
          <div className="metaphor-box">
            <div className="metaphor-label">In Laien-Worten</div>
            <p>
              Ein Zettel, der dem Babysitter nicht hilft, enthaelt Saetze wie „Kinder sind Menschen." — technisch richtig, bringt aber nichts. Genau so nutzlos sind die acht Saetze, die du hier gleich siehst. Der Unterschied: In CLAUDE.md kosten sie auch noch Platz — Platz, der fuer wirklich nuetzliche Hinweise („Die Kleine ist allergisch gegen Walnuss") fehlt.
            </p>
          </div>

          <Accordion>
            {antiPatterns.map((a, i) => (
              <AccordionItem key={i} title={`${String(i + 1).padStart(2, '0')} · ${a.title}`} preview={a.preview}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-mute)', marginBottom: 8, fontFamily: 'var(--font-mono)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>So sieht's oft aus</div>
                <pre style={{ fontSize: '0.82rem', whiteSpace: 'pre-wrap', marginBottom: 16 }}>{a.bad}</pre>
                <div style={{ padding: 'var(--s-3) var(--s-4)', background: 'rgba(217, 120, 120, 0.05)', borderLeft: '2px solid var(--bad)', borderRadius: '0 var(--r-sm) var(--r-sm) 0', marginBottom: 12 }}>
                  <strong style={{ color: 'var(--bad)' }}>Warum schlecht:</strong> {a.why}
                </div>
                <div style={{ padding: 'var(--s-3) var(--s-4)', background: 'rgba(122, 194, 154, 0.05)', borderLeft: '2px solid var(--ok)', borderRadius: '0 var(--r-sm) var(--r-sm) 0' }}>
                  <strong style={{ color: 'var(--ok)' }}>Fix:</strong> {a.fix}
                </div>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
