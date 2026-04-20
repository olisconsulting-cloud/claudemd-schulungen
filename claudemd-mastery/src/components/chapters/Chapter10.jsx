import { Accordion, AccordionItem } from '../Accordion.jsx'

export default function Chapter10() {
  return (
    <section id="k10">
      <div className="container">
        <div className="chapter-intro">
          <div className="eyebrow">Kapitel 10 · Der Review-Workflow</div>
          <h2>CLAUDE.md als Living Document.</h2>
          <p className="lede">
            Eine gute CLAUDE.md ist nicht <em>geschrieben</em>. Sie ist <em>gewachsen</em>.
            Aus jedem Fehler, jeder Korrektur, jedem „Oh, das hätte ich dir sagen sollen".
          </p>
        </div>

        <div className="container-narrow" style={{ padding: 0 }}>
          <div className="metaphor-box">
            <div className="metaphor-label">In Laien-Worten</div>
            <p>
              Der Zettel am Kuehlschrank ist nicht geschrieben — er ist gewachsen. Jeder Fehler, den der Babysitter macht, wird eine neue Zeile. Und einmal im Monat raeumt man den Kuehlschrank aus: Was nicht mehr stimmt, fliegt. So bleibt der Zettel kurz und aktuell.
            </p>
          </div>

          <h3>Der Boris-Cherny-Zyklus</h3>
          <p>
            Boris Cherny ist der Creator von Claude Code bei Anthropic. Sein dokumentierter
            Workflow ist die einfachste verwertbare Routine, die es zu dem Thema gibt:
          </p>

          <blockquote className="quote">
            „Anytime we see Claude do something incorrectly, we add it to CLAUDE.md so it doesn't repeat next time."
            <cite>— Boris Cherny · Creator Claude Code · ~100-Zeilen-Workflow · März 2026</cite>
          </blockquote>

          <div className="card">
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 400, color: 'var(--text)', marginBottom: 16, lineHeight: 1.5 }}>
              Fehler passiert → Korrektur formulieren → einen Satz in CLAUDE.md → nächste Session
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)', marginBottom: 0 }}>
              Keine Überlegung. Kein Meeting. Keine Commit-Nachricht. Einfach: eine Zeile rein.
              Nach 3 Monaten hast du ein Artefakt, das für <em>dieses eine Projekt</em> unschlagbar ist.
            </p>
          </div>

          <h3>Der Golden-Rule-Test</h3>
          <p>
            Genauso wichtig wie das Hinzufügen: das <strong>Streichen</strong>. Sonst wächst die Datei.
            Teste jede Zeile alle paar Wochen mit der Frage, die Anthropic offiziell empfiehlt:
          </p>

          <blockquote className="quote">
            „For each line, ask: Would removing this cause Claude to make mistakes? If not, cut it."
            <cite>— Anthropic Docs · best-practices</cite>
          </blockquote>

          <h3>Der 3-Minuten-Review</h3>
          <p>
            Eine einfache Routine, die alles aus dieser Schulung komprimiert. Einmal pro Monat
            oder vor jedem großen Commit an CLAUDE.md:
          </p>

          <Accordion>
            <AccordionItem title="Schritt 1 · Zaehl die Zeilen" preview="wc -l CLAUDE.md">
              <p>
                Oeffne ein Terminal im Projekt-Ordner und lass die Zeilen zaehlen:
              </p>
              <pre>{`wc -l CLAUDE.md`}</pre>
              <p>
                Unter 60? Optimal. Unter 100? Sweet Spot. Unter 200? Noch akzeptabel. Darueber: optimieren bevor du weitere Zeilen anhaengst.
              </p>
            </AccordionItem>

            <AccordionItem title="Schritt 2 · Rechne die Hierarchie-Summe" preview="Globale + Rules + Projekt">
              <p>
                Das ist der haeufigste Fehler: Man schaut nur auf die Projekt-Datei. Claude sieht aber <em>alles</em> gleichzeitig:
              </p>
              <pre>{`# Robust auch bei leerem rules/-Ordner:
shopt -s nullglob
wc -l ~/.claude/CLAUDE.md \\
      ~/.claude/rules/*.md \\
      .claude/rules/*.md \\
      ./CLAUDE.md 2>/dev/null`}</pre>
              <p style={{ marginBottom: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                <em>Das <code>shopt -s nullglob</code> sorgt dafuer, dass leere Globs sauber expandieren — sonst wirft Bash einen „No such file"-Fehler, wenn du (noch) keine Rules-Dateien hast. Das <code>2&gt;/dev/null</code> unterdrueckt Fehler bei fehlender Projekt-CLAUDE.md.</em>
              </p>
              <p style={{ marginBottom: 0 }}>
                Ueber 200? Optimieren. Der Hierarchie-Rechner in Kapitel 3 hilft dir, den Summen-Effekt zu visualisieren.
              </p>
            </AccordionItem>

            <AccordionItem title="Schritt 3 · Golden-Rule-Test" preview="Zeile fuer Zeile: wuerde Claude ohne sie Fehler machen?">
              <p>
                Geh jede Zeile einzeln durch. Frag: <em>„Wuerde Claude ohne diese Zeile einen Fehler machen?"</em>
              </p>
              <p style={{ marginBottom: 0 }}>
                Wenn die Antwort Nein ist — streich sie. Ohne Schuldgefuehle. Ohne Ersatz. Jede gestrichene Zeile macht die uebrigen staerker.
              </p>
            </AccordionItem>

            <AccordionItem title="Schritt 4 · Anti-Pattern-Check" preview="Kapitel 7 als Checkliste">
              <p>
                Check gegen die 8 Anti-Patterns aus Kapitel 7:
              </p>
              <ul style={{ marginBottom: 0 }}>
                <li>Linter-Jobs dupliziert?</li>
                <li>Persona-Theater?</li>
                <li>Auto-generierter Ordnerbaum drin?</li>
                <li>File-fuer-File-Beschreibungen?</li>
                <li>Prosa-Style-Guides?</li>
                <li>Inline-Changelog?</li>
                <li>Redundanz zu rules/*?</li>
                <li>Selbstverstaendlichkeiten?</li>
              </ul>
            </AccordionItem>

            <AccordionItem title="Schritt 5 · Imperativ-Check" preview="Schwammige Prosa durch Befehle ersetzen">
              <p>
                Nimm jede Regel in Prosa-Form und schreib sie als klaren Befehl um. Nicht „Es waere schoen wenn…" sondern „IMPORTANT: Mach X."
              </p>
              <p style={{ marginBottom: 0 }}>
                Pro Regel: „Wenn X, dann Y"-Format. Betonungs-Woerter wie WICHTIG oder IMMER nur fuer die 2-3 Regeln benutzen, die wirklich weh tun wenn Claude sie bricht.
              </p>
            </AccordionItem>

            <AccordionItem title="Schritt 6 · Sortieren — was gehoert eigentlich woanders hin?" preview="Skill? Hook? .local.md?">
              <p>
                Pro Zeile durchgehen und fragen:
              </p>
              <ul style={{ marginBottom: 0 }}>
                <li><strong>Darf die Regel nie gebrochen werden?</strong> → Hook (siehe Kapitel 9)</li>
                <li><strong>Ist es eine Anleitung mit mehreren Schritten?</strong> → Skill</li>
                <li><strong>Gilt es nur bei dir, nicht im ganzen Team?</strong> → <code>.local.md</code></li>
                <li><strong>Ist es ein einfacher Fakt fuer alle?</strong> → bleibt in CLAUDE.md</li>
              </ul>
            </AccordionItem>
          </Accordion>

          <div className="divider" />

          <h3>Das Werkzeug: <code>/claudemd-optimize</code></h3>
          <p>
            Wenn dir die manuelle Routine zu viel ist: Es gibt einen <strong>Slash-Command</strong>,
            der genau das automatisiert. Entwickelt im Rahmen dieser Schulungs-Infrastruktur,
            basiert auf den 8 Kernprinzipien aus Kapitel 4.
          </p>

          <div className="card" style={{ borderLeft: '2px solid var(--accent)' }}>
            <h4 style={{ marginTop: 0, color: 'var(--accent-hi)' }}>Was <code>/claudemd-optimize</code> macht</h4>
            <ul style={{ fontSize: '0.92rem', marginBottom: 12 }}>
              <li>Liest eine CLAUDE.md-Datei (du gibst entweder den Pfad mit, das Wort <code>global</code>, oder nichts — dann wird die aktuelle Projekt-Datei genommen)</li>
              <li>Zaehlt Zeilen, Abschnitte, Bullet-Punkte und schaetzt die Menge an Post-it-Notizen</li>
              <li>Rechnet die Gesamt-Summe aller geladenen Dateien (Global + Rules + Projekt) und zeigt die Zone</li>
              <li>Geht die Datei Abschnitt fuer Abschnitt gegen die 8 Kernprinzipien durch</li>
              <li>Checkt, ob Regeln doppelt in Rules- oder Parent-Dateien stehen</li>
              <li>Sucht nach Luecken: fehlen typische Start-Befehle, sind Imports vorhanden, ist die Sprache einheitlich</li>
              <li>Gibt am Ende die 10 wichtigsten Verbesserungs-Vorschlaege, sortiert nach Prioritaet (HOCH / MITTEL / NIEDRIG)</li>
              <li><strong>Aendert selbst nichts an deiner Datei</strong> — du entscheidest bei jedem Vorschlag, ob du ihn umsetzt</li>
            </ul>
            <pre style={{ marginTop: 12, marginBottom: 0 }}>{`# Eigenes Projekt:
/claudemd-optimize

# Globale CLAUDE.md:
/claudemd-optimize global

# Spezifische Datei:
/claudemd-optimize /path/to/CLAUDE.md`}</pre>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-mute)', fontStyle: 'italic', marginTop: 'var(--s-4)' }}>
            Der Command liegt als Slash-Command im eigenen Claude-Setup (<code>~/.claude/commands/claudemd-optimize.md</code>) —
            du kannst ihn dir selbst anlegen. Er ist die operationalisierte Form dieser Schulung — alles, was du hier gelernt hast,
            in einem aufrufbaren Tool.
          </p>

          <div className="divider" />

          <h3>Zum Abschluss: Das Prinzip hinter dem Prinzip</h3>
          <blockquote className="quote">
            „CLAUDE.md ist kein Dokument. Es ist ein Budget. Und jede Zeile, die du nicht brauchst, schwächt jede Zeile, die du brauchst."
            <cite>— Projekt-Chronicle · „Das Accuracy-Budget" · 2026-04-10</cite>
          </blockquote>

          <p>
            Wenn du nur einen Satz aus dieser Schulung mitnimmst, nimm diesen. Der Rest ist Handwerk.
          </p>
        </div>
      </div>
    </section>
  )
}
