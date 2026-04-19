import { useState, useMemo } from 'react'

function zoneFor(lines) {
  if (lines < 60) return { label: 'Optimal', cls: 'good', compliance: '~85–90%' }
  if (lines < 100) return { label: 'Sweet Spot', cls: 'sweet', compliance: '~80–85%' }
  if (lines < 200) return { label: 'Anthropic-Maximum', cls: 'ok', compliance: '~70–80%' }
  if (lines < 500) return { label: 'Accuracy fällt deutlich', cls: 'warn', compliance: '~50–65%' }
  return { label: 'Kontraproduktiv', cls: 'bad', compliance: '~30–50%' }
}

export default function Chapter3() {
  const [global, setGlobal] = useState(94)
  const [rules, setRules] = useState(19)
  const [project, setProject] = useState(60)
  const [subdir, setSubdir] = useState(0)

  const total = useMemo(() => global + rules + project + subdir, [global, rules, project, subdir])
  const zone = useMemo(() => zoneFor(total), [total])

  return (
    <section id="k3">
      <div className="container">
        <div className="chapter-intro">
          <div className="eyebrow">Kapitel 03 · Die Hierarchie</div>
          <h2>Ebenen addieren sich. Nicht ersetzen.</h2>
          <p className="lede">
            Eine perfekte Projekt-CLAUDE.md rettet nichts, wenn die globale aufgebläht ist.
            Claude Code sieht immer die <strong>Summe</strong>.
          </p>
        </div>

        <div className="container-narrow" style={{ padding: 0 }}>
          <div className="metaphor-box">
            <div className="metaphor-label">In Laien-Worten</div>
            <p>
              Wenn du zwei Zettel an den Kuehlschrank heftest, liest der Babysitter beide. Er wirft nicht den alten weg, weil du einen neuen dazu gehaengt hast. Genauso addieren sich deine globale und deine Projekt-CLAUDE.md. Claude liest alles gleichzeitig.
            </p>
          </div>

          <p>
            Wenn du Claude Code in einem Projekt-Ordner startest, werden mehrere Dateien gleichzeitig
            geladen und aneinander gehängt — nicht überschrieben:
          </p>

          <div className="card">
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', lineHeight: 2, color: 'var(--text-dim)' }}>
              <div><span style={{ color: 'var(--accent)' }}>1.</span> <code>~/.claude/CLAUDE.md</code> — deine globale Datei</div>
              <div><span style={{ color: 'var(--accent)' }}>2.</span> <code>~/.claude/rules/*.md</code> — alle Rules (always-on, außer <code>paths:</code> gesetzt)</div>
              <div><span style={{ color: 'var(--accent)' }}>3.</span> <code>./CLAUDE.md</code> — die Projekt-Datei im Workspace-Root</div>
              <div><span style={{ color: 'var(--accent)' }}>4.</span> <code>./subdir/CLAUDE.md</code> — falls du tiefer im Projekt arbeitest</div>
              <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--line)', color: 'var(--text)' }}>
                → Summe aller Zeilen = relevantes Budget
              </div>
            </div>
          </div>
        </div>

        <div className="tool">
          <div className="tool-label">Interaktiver Hierarchie-Rechner</div>
          <h3>Zähl mit. Was hat dein Setup?</h3>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.92rem' }}>
            Verschieb die Regler für jede Ebene, die bei dir existiert. Das Tool zeigt dir die
            Gesamt-Zeilen und die resultierende Zone.
          </p>

          <div style={{ marginTop: 24 }}>
            <HierarchyRow label="~/.claude/CLAUDE.md (global)" value={global} setValue={setGlobal} max={400} />
            <HierarchyRow label="~/.claude/rules/*.md (Summe)" value={rules} setValue={setRules} max={200} />
            <HierarchyRow label="./CLAUDE.md (projekt)" value={project} setValue={setProject} max={400} />
            <HierarchyRow label="./subdir/CLAUDE.md (optional)" value={subdir} setValue={setSubdir} max={200} />
          </div>

          <div className="result-block">
            <div className="result-row">
              <span className="result-label">Summe Hierarchie</span>
              <span className="result-value" style={{ fontSize: '1.3rem', color: 'var(--accent-hi)' }}>{total} Zeilen</span>
            </div>
            <div className="result-row">
              <span className="result-label">Accuracy-Zone</span>
              <span className={`result-zone ${zone.cls}`}>{zone.label}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Erwartete Compliance</span>
              <span className="result-value">{zone.compliance}</span>
            </div>
            <div className="result-row">
              <span className="result-label">Geschätzte Slot-Last</span>
              <span className="result-value">{Math.round(total * 0.6)} / ~100</span>
            </div>
          </div>

          <p style={{ fontSize: '0.82rem', color: 'var(--text-mute)', marginTop: 16, marginBottom: 0, fontStyle: 'italic' }}>
            Die Slot-Schätzung nimmt an: ~0.6 Slots pro Zeile (nicht jede Zeile ist eine Regel — Überschriften, Leerzeilen, Prosa wiegen weniger).
          </p>
        </div>

        <div className="container-narrow" style={{ padding: 0 }}>
          <h3>Zwei versteckte Fallen</h3>

          <div className="card">
            <h4 style={{ color: 'var(--accent-hi)' }}>Falle #1 — /compact vergisst deine Subdir-Files</h4>
            <p style={{ marginBottom: 0 }}>
              Wenn Claude Code den Kontext komprimiert (<code>/compact</code>), wird die
              <strong> Projekt-Root-CLAUDE.md re-injected</strong>. Dateien in Unterordnern
              (<code>./src/CLAUDE.md</code>) nicht. Wichtige Rules gehören also ins Root-File
              oder per <code>@</code>-Import eingebunden — nicht tief im Baum versteckt.
            </p>
          </div>

          <div className="card">
            <h4 style={{ color: 'var(--accent-hi)' }}>Falle #2 — Rules ohne <code>paths:</code> sind always-on</h4>
            <p style={{ marginBottom: 0 }}>
              Jede Datei in <code>~/.claude/rules/</code> lädt bei <em>jeder</em> Session, wenn kein
              <code> paths:</code>-Frontmatter gesetzt ist. 6 Linsen-Rules à 20 Zeilen = 120 Zeilen
              Budget-Last, auch wenn du eine Landing-Page baust und keine Linse brauchst. Mehr dazu
              in Kapitel 8.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function HierarchyRow({ label, value, setValue, max }) {
  return (
    <div className="input-row">
      <label>{label}</label>
      <input
        type="range" min="0" max={max} step="1"
        value={value} onChange={(e) => setValue(Number(e.target.value))}
      />
      <input
        type="number" min="0" max={max}
        value={value} onChange={(e) => setValue(Number(e.target.value) || 0)}
      />
    </div>
  )
}
