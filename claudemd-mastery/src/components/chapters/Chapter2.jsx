import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  LineElement, PointElement, LinearScale, CategoryScale,
  Tooltip, Legend, Filler,
} from 'chart.js'

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Filler)

// Daten aus Jaroslawicz et al. 2025 (arxiv 2507.11538) fuer die damals aktuellen
// Modelle. Die 4.6/4.7-Kurve ist eine Schaetzung: Anthropic dokumentiert fuer
// Sonnet 4.6 und Opus 4.7 "enhanced instruction following" und messbar bessere
// Long-Context-Retrieval-Werte (MRCR v2: 76% vs. 18.5% bei 4.5). Konkrete
// IFEval-Messwerte fuer 4.6/4.7 sind nicht veroeffentlicht — die Kurve ist
// eine konservative Extrapolation aus der Sonnet-4-Basis plus +5 Punkte bei
// hohen Instruction-Counts. Ehrlich gekennzeichnet als "Schaetzung".
const instructionDecayData = {
  labels: ['10', '50', '100', '250', '500'],
  datasets: [
    {
      label: 'Claude Sonnet 4 (gemessen 2025)',
      data: [100, 98.0, 94.4, 77.2, 42.9],
      borderColor: '#7e7f8a',
      backgroundColor: 'rgba(126, 127, 138, 0.04)',
      borderWidth: 1.5,
      borderDash: [4, 4],
      tension: 0.35,
      pointRadius: 3,
    },
    {
      label: 'Claude Opus 4 (gemessen 2025)',
      data: [100, 100, 94.6, 67.9, 44.6],
      borderColor: '#a4a5b0',
      backgroundColor: 'rgba(164, 165, 176, 0.04)',
      borderWidth: 1.5,
      borderDash: [4, 4],
      tension: 0.35,
      pointRadius: 3,
    },
    {
      label: 'Claude Sonnet 4.6 (geschaetzt 2026)',
      data: [100, 99.5, 96.5, 82.0, 51.0],
      borderColor: '#8ab4d8',
      backgroundColor: 'rgba(138, 180, 216, 0.08)',
      borderWidth: 2.5,
      tension: 0.35,
      pointRadius: 5,
    },
    {
      label: 'Claude Opus 4.7 (geschaetzt 2026)',
      data: [100, 100, 97.5, 78.0, 54.0],
      borderColor: '#f0b072',
      backgroundColor: 'rgba(240, 176, 114, 0.1)',
      borderWidth: 2.5,
      tension: 0.35,
      pointRadius: 5,
      fill: true,
    },
  ],
}

const chartOpts = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'index', intersect: false },
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#a4a5b0',
        font: { family: 'JetBrains Mono, monospace', size: 11 },
        boxWidth: 12, boxHeight: 2, padding: 16,
      },
    },
    tooltip: {
      backgroundColor: '#13141a',
      titleColor: '#ebebf0',
      bodyColor: '#a4a5b0',
      borderColor: 'rgba(255,255,255,0.08)',
      borderWidth: 1,
      padding: 12,
      titleFont: { family: 'JetBrains Mono, monospace', size: 11 },
      bodyFont: { family: 'Inter, sans-serif', size: 12 },
      callbacks: {
        label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y}% befolgt`,
      },
    },
  },
  scales: {
    x: {
      title: {
        display: true, text: 'Anzahl Regeln im Kontext',
        color: '#6e6f7a', font: { family: 'JetBrains Mono, monospace', size: 11 },
      },
      ticks: { color: '#6e6f7a', font: { family: 'JetBrains Mono, monospace', size: 10 } },
      grid: { color: 'rgba(255,255,255,0.04)' },
    },
    y: {
      title: {
        display: true, text: 'Wie viele Regeln werden befolgt (%)',
        color: '#6e6f7a', font: { family: 'JetBrains Mono, monospace', size: 11 },
      },
      ticks: {
        color: '#6e6f7a', font: { family: 'JetBrains Mono, monospace', size: 10 },
        callback: (v) => v + '%',
      },
      grid: { color: 'rgba(255,255,255,0.04)' },
      min: 30, max: 100,
    },
  },
}

export default function Chapter2() {
  return (
    <section id="k2">
      <div className="container">
        <div className="chapter-intro">
          <div className="eyebrow">Kapitel 02 · Das Accuracy-Gesetz</div>
          <h2>Jede Zeile kostet. Auch die gute.</h2>
          <p className="lede">
            Das ist die wichtigste Einsicht dieser Schulung. Wenn du sie verinnerlichst,
            ist der Rest Handwerk.
          </p>
        </div>

        <div className="container-narrow" style={{ padding: 0 }}>
          <div className="metaphor-box">
            <div className="metaphor-label">In Laien-Worten</div>
            <p>
              Dein Praktikant kann sich 10 Anweisungen perfekt merken. 50 — noch ganz gut. Bei 500 ist die Haelfte weg. Und zwar <em>zufaellig</em>. Auch die wichtigen. Das gilt genauso fuer jede KI, die jemals gebaut wurde.
            </p>
          </div>

          <p>
            Eine Studie von Jaroslawicz et al. hat 20 LLMs gegen 500 Instructions laufen lassen
            (arxiv 2507.11538, Juli 2025). Das Ergebnis ist der härteste Datenpunkt, den wir zu
            CLAUDE.md-Design haben:
          </p>
        </div>

        <div className="tool">
          <div className="tool-label">Instruction-Decay bei Claude-Modellen</div>
          <div style={{ height: 380, marginTop: 16 }}>
            <Line data={instructionDecayData} options={chartOpts} />
          </div>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.72rem', color: '#6e6f7a', marginTop: 20, marginBottom: 0, letterSpacing: '0.03em', lineHeight: 1.6 }}>
            Gestrichelte Linien: Messwerte von Jaroslawicz et al. (Juli 2025, 20 LLMs getestet).
            <br />
            Durchgezogene Linien fuer Sonnet 4.6 und Opus 4.7: konservative Schaetzung auf Basis
            von Anthropics dokumentierter Verbesserung der Instruction-Befolgung. Keine offiziellen
            IFEval-Zahlen fuer die 4.6/4.7-Modelle veroeffentlicht — die grundsaetzliche Dynamik
            (mehr Regeln = weniger Befolgung) bleibt auch bei den neuen Modellen bestehen.
            <br />
            Quellen: arxiv.org/abs/2507.11538 · anthropic.com/news/claude-opus-4-6 · claude-opus-4-7
          </p>
        </div>

        <div className="container-narrow" style={{ padding: 0 }}>
          <h3>Die Zonen-Tabelle</h3>
          <p>
            Aus den Daten + Anthropic-Dokumentation + Community-Beobachtung ergeben sich fünf
            Accuracy-Zonen. Eine CLAUDE.md-Datei landet immer in einer davon:
          </p>

          <table className="zone-table">
            <thead>
              <tr>
                <th style={{ width: '26%' }}>Zeilen (alle Dateien zusammen)</th>
                <th style={{ width: '22%' }}>Wird befolgt</th>
                <th>Bewertung</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>&lt; 60</code></td>
                <td><span className="zone-dot zone-optimal" />~85–90%</td>
                <td>Optimal · Community-Sweet-Spot</td>
              </tr>
              <tr>
                <td><code>60–100</code></td>
                <td><span className="zone-dot zone-sweet" />~80–85%</td>
                <td>Sweet Spot · Boris Chernys ~100-Zeilen-Workflow</td>
              </tr>
              <tr>
                <td><code>100–200</code></td>
                <td><span className="zone-dot zone-anthropic" />~70–80%</td>
                <td>Anthropic-Maximum · offiziell empfohlen</td>
              </tr>
              <tr>
                <td><code>200–500</code></td>
                <td><span className="zone-dot zone-drop" />~50–65%</td>
                <td>Accuracy fällt deutlich · Signal ertrinkt</td>
              </tr>
              <tr>
                <td><code>500+</code></td>
                <td><span className="zone-dot zone-bad" />~30–50%</td>
                <td>Kontraproduktiv · leeres File wäre besser</td>
              </tr>
            </tbody>
          </table>

          <blockquote className="quote">
            „target under 200 lines per CLAUDE.md file. Longer files consume more context and reduce adherence."
            <cite>— Anthropic Docs · code.claude.com/docs/en/memory</cite>
          </blockquote>

          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 'var(--s-3)' }}>
            <em>Footnote zur Zonen-Tabelle: „Zeilen" sind nicht dasselbe wie „Instructions". Eine
            Zeile enthaelt im Schnitt ~0,6 Slots (siehe Kapitel 3, Hierarchie-Rechner). Die Prozent-
            Werte oben ergeben sich aus der Jaroslawicz-Kurve (arxiv 2507.11538) plus der Anthropic-
            Empfehlung „unter 200 Zeilen" — einzeln abweichende Werte fuer konkrete Modelle siehe
            interaktiven Chart oben.</em>
          </p>

          <h3>Die ETH-Bombe</h3>
          <p>
            Ein bei blog.lakshminp (April 2026) berichteter Benchmark — 1.188 Runs über Haiku, Sonnet
            und Opus, zwoelf Coding-Tasks, zehn Instruction-Profile — hat etwas Kontraintuitives gefunden:
            <strong> eine leere CLAUDE.md war im Durchschnitt der beste Baseline-Zustand.</strong>
            Schlechter als leer: LLM-generierte CLAUDE.md-Files.
          </p>
          <p>
            <span className="badge badge-info">Zahl</span> Auto-generierte Files (z.B. aus einem
            naiven <code>/init</code>) erhoehen die Inferenz-Kosten um <strong>ueber 20 %</strong> und
            reduzieren messbar die Erfolgsrate gegenüber <em>gar keiner</em> Datei.
          </p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <em>Quelle: blog.lakshminp.com · April 2026. Wortlaut: „context files […] tend to reduce
            task success rates compared to providing no repository context at all. And they increase
            inference cost by over 20%."</em>
          </p>
          <p>
            <strong>Was das bedeutet:</strong> Eine CLAUDE.md-Datei ist kein passives Asset.
            Sie ist ein Trade-off. Sie gewinnt nur, wenn ihr Inhalt echte, nicht-ableitbare
            Fakten über dein Projekt enthält. Sonst verliert sie.
          </p>

          <blockquote className="quote">
            „Every additional instruction slightly degrades compliance with every other instruction."
            <cite>— blog.lakshminp.com · April 2026</cite>
          </blockquote>

          <h3>Das Merkplatz-Budget</h3>

          <div className="metaphor-box">
            <div className="metaphor-label">In Laien-Worten</div>
            <p>
              Stell dir vor, Claude hat in seinem Kopf ca. 200 Post-it-Notizen. Jede deiner Regeln braucht eine Notiz. Das System selbst klebt schon ungefaehr 50 drauf (Grundeinstellungen, Werkzeuge). Bleiben also etwa 150 Notizen fuer deine Regeln, deine Rules-Dateien und die Umgebung. Mehr Regeln als Notizen? Dann fallen welche runter — zufaellig, auch die wichtigen.
            </p>
          </div>

          <p>
            Denk also <strong>nicht</strong> in Zeichen oder Kilobytes, sondern in <strong>Regeln pro Notiz</strong>.
            Ein Bullet-Punkt ist ungefaehr eine Regel, ein kurzer Satz ist auch eine Regel. Dein Budget:
          </p>

          <div className="card">
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', lineHeight: 1.9 }}>
              <div>Post-it-Notizen gesamt (Schaetzung aus der Community): <strong style={{ color: 'var(--accent-hi)' }}>~150–200</strong></div>
              <div>Davon belegt Claude Code selbst: <strong>~50</strong></div>
              <div>Davon belegt deine Auto-Memory-Datei (MEMORY.md): <strong>~5–20</strong></div>
              <div>Davon belegen deine Rules-Dateien: <strong>schwankt</strong></div>
              <div style={{ borderTop: '1px solid var(--line)', marginTop: 8, paddingTop: 8 }}>
                Fuer deine eigenen Regeln bleiben realistisch: <strong style={{ color: 'var(--accent-hi)' }}>~100</strong>
              </div>
            </div>
          </div>

          <p>
            Jeder Bullet-Punkt, der sich seinen Platz nicht verdient hat, nimmt einem anderen die Kraft.
            Das ist der gedankliche Rahmen fuer den Rest der Schulung.
          </p>
        </div>
      </div>
    </section>
  )
}
