import { useState, useMemo } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  LineElement, PointElement, LinearScale, CategoryScale,
  Tooltip, Filler,
} from 'chart.js'
import { Accordion, AccordionItem } from '../Accordion.jsx'

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Filler)

// Durchschnitt aus Jaroslawicz-Daten fuer Claude 3.7 / Opus 4 / Sonnet 4
const decayData = {
  labels: ['10', '50', '100', '250', '500'],
  datasets: [
    {
      label: 'Verlaesslichkeit der KI',
      data: [100, 99, 95, 73, 47],
      borderColor: '#f0b072',
      backgroundColor: 'rgba(240, 176, 114, 0.15)',
      borderWidth: 3,
      tension: 0.4,
      pointRadius: 6,
      pointBackgroundColor: '#f0b072',
      pointBorderColor: '#0b0b0e',
      pointBorderWidth: 2,
      fill: true,
    },
  ],
}

const chartOpts = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#13141a',
      titleColor: '#ebebf0',
      bodyColor: '#f0b072',
      borderColor: 'rgba(255,255,255,0.08)',
      borderWidth: 1,
      padding: 12,
      displayColors: false,
      titleFont: { family: 'Inter, sans-serif', size: 13, weight: '500' },
      bodyFont: { family: 'JetBrains Mono, monospace', size: 12 },
      callbacks: {
        title: (items) => `Bei ${items[0].label} Regeln`,
        label: (ctx) => `befolgt die KI ~${ctx.parsed.y}%`,
      },
    },
  },
  scales: {
    x: {
      title: {
        display: true, text: 'Wie viele Regeln stehen auf dem Zettel?',
        color: '#b8b9c3', font: { family: 'Inter, sans-serif', size: 12, weight: '500' },
        padding: { top: 10 },
      },
      ticks: { color: '#7e7f8a', font: { family: 'JetBrains Mono, monospace', size: 11 } },
      grid: { color: 'rgba(255,255,255,0.04)' },
    },
    y: {
      title: {
        display: true, text: 'Wie viele werden befolgt?',
        color: '#b8b9c3', font: { family: 'Inter, sans-serif', size: 12, weight: '500' },
      },
      ticks: {
        color: '#7e7f8a', font: { family: 'JetBrains Mono, monospace', size: 11 },
        callback: (v) => v + '%',
      },
      grid: { color: 'rgba(255,255,255,0.04)' },
      min: 30, max: 100,
    },
  },
}

function zoneFor(lines) {
  if (lines < 60) return { label: 'Optimal', cls: 'good', pct: '~90%', emoji: '🟢', msg: 'Super! Die KI wird fast alle Regeln zuverlaessig befolgen.' }
  if (lines < 100) return { label: 'Sweet Spot', cls: 'good', pct: '~85%', emoji: '🟢', msg: 'Sehr gut. Hier liegt der Sweet Spot — auch der Erfinder von Claude Code arbeitet hier.' }
  if (lines < 200) return { label: 'Noch OK', cls: 'warn', pct: '~75%', emoji: '🟡', msg: 'Akzeptabel. Anthropic empfiehlt offiziell: hoechstens 200 Zeilen.' }
  if (lines < 500) return { label: 'Zu lang', cls: 'bad', pct: '~55%', emoji: '🟠', msg: 'Hier wird es kritisch. Die KI faengt an, Regeln zu ignorieren — auch die wichtigen.' }
  return { label: 'Kontraproduktiv', cls: 'bad', pct: '~40%', emoji: '🔴', msg: 'Eine leere Datei waere jetzt besser. Zeit zum Aufraeumen.' }
}

const szenarien = [
  {
    id: 'schlank',
    label: 'Schlank',
    global: 60,
    projekt: 40,
    emoji: '🟢',
    verdict: 'Ideal',
    why: 'Beide Dateien sind knapp, die Summe bleibt unter 100. Die KI befolgt fast alles.',
  },
  {
    id: 'mittel',
    label: 'Mittel',
    global: 100,
    projekt: 80,
    emoji: '🟡',
    verdict: 'Noch OK',
    why: 'Die Summe liegt knapp unter 200 — das ist die offizielle Empfehlung. Funktioniert, aber viel Spielraum nach oben ist nicht.',
  },
  {
    id: 'ueberladen',
    label: 'Ueberladen',
    global: 180,
    projekt: 170,
    emoji: '🔴',
    verdict: 'Problem',
    why: 'Die Summe ist 350 Zeilen. Die KI ignoriert jetzt fast die Haelfte der Regeln — zufaellig verteilt. Auch wichtige.',
  },
]

export default function Chapter3() {
  const [userLines, setUserLines] = useState(80)
  const [activeSzenario, setActiveSzenario] = useState('mittel')
  const zone = useMemo(() => zoneFor(userLines), [userLines])
  const sz = szenarien.find((s) => s.id === activeSzenario)
  const szSumme = sz.global + sz.projekt
  const szZone = zoneFor(szSumme)

  return (
    <section id="k3">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 03 · Die wichtigste Regel</div>
        <h2>Weniger ist mehr.</h2>
        <p className="lede">
          Jede Zeile, die du draufschreibst, macht alle anderen Zeilen ein kleines bisschen schwaecher. Ja — auch die guten.
        </p>

        <p>
          Das klingt erstmal komisch. Aber es ist das wichtigste Prinzip der ganzen Schulung. Wenn du es verstehst, wirst du automatisch bessere CLAUDE.md-Dateien schreiben — ohne nochwas zu lernen.
        </p>

        <h3>So verhaelt sich dein Praktikant</h3>

        <p>
          Die KI kann sich nur eine <em>begrenzte</em> Anzahl Regeln wirklich gut merken. Das ist keine Vermutung — eine wissenschaftliche Studie hat das 2025 gemessen. Hier ist der Verlauf:
        </p>

        <div className="tool">
          <div className="tool-label">Diagramm · Echte Studien-Daten</div>
          <div style={{ height: 320, marginTop: 16, marginBottom: 16 }}>
            <Line data={decayData} options={chartOpts} />
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)', marginBottom: 0, textAlign: 'center', fontStyle: 'italic' }}>
            Je mehr Regeln auf dem Zettel, desto <em>schlechter</em> werden sie befolgt. Unter 100 Regeln lauft alles rund — ab 250 wird es dramatisch.
          </p>
        </div>

        <div className="metaphor-box">
          <div className="metaphor-label">Die Metapher</div>
          <p style={{ margin: 0 }}>
            Wenn du deinem Praktikanten einen Zettel mit 5 klaren Punkten gibst — wird er alle 5 machen.
            Wenn du ihm einen mit 50 Punkten gibst — er wird 30 davon mehr oder weniger vergessen, und zwar <em>zufaellig</em>. Auch die wichtigen.
          </p>
        </div>

        <div className="divider" />

        <h3>Probier's aus: Wie lang ist deine CLAUDE.md?</h3>

        <p>
          Zieh den Schieberegler auf die Anzahl Zeilen, die bei dir drinsteht (oder einen geschaetzten Wert). Du siehst sofort, in welcher Zone du liegst:
        </p>

        <div className="tool">
          <div className="tool-label">Rechner · Zieh am Regler</div>

          <div className="rechner-row">
            <label>Zeilen in deiner CLAUDE.md</label>
            <input
              type="range" min="0" max="600" step="1"
              value={userLines}
              onChange={(e) => setUserLines(Number(e.target.value))}
            />
            <input
              type="number" min="0" max="2000"
              value={userLines}
              onChange={(e) => setUserLines(Number(e.target.value) || 0)}
            />
          </div>

          <div className={`rechner-result rechner-${zone.cls}`}>
            <div className="rechner-emoji">{zone.emoji}</div>
            <div className="rechner-text">
              <div className="rechner-zone">{zone.label}</div>
              <div className="rechner-pct">Verlaesslichkeit: <strong>{zone.pct}</strong></div>
              <div className="rechner-msg">{zone.msg}</div>
            </div>
          </div>
        </div>

        <div className="divider" />

        <h3>Achtung: Die Dateien addieren sich</h3>

        <p>
          Das ist der haeufigste Fehler: Leute kuerzen ihre Projekt-Datei und vergessen, dass die <em>globale</em> Datei auch noch mitzaehlt. Hier drei typische Faelle — klick dich durch:
        </p>

        <div className="tool">
          <div className="tool-label">Drei Szenarien zum Vergleichen</div>

          <div className="szenario-tabs">
            {szenarien.map((s) => (
              <button
                key={s.id}
                className={`szenario-tab ${activeSzenario === s.id ? 'active' : ''}`}
                onClick={() => setActiveSzenario(s.id)}
              >
                <span style={{ fontSize: '1.1rem', marginRight: 6 }}>{s.emoji}</span>
                {s.label}
              </button>
            ))}
          </div>

          <div className="stapel">
            <div className="stapel-bar-row">
              <span className="stapel-label">Globale CLAUDE.md</span>
              <div className="stapel-bar">
                <div
                  className="stapel-fill stapel-fill-global"
                  style={{ width: `${Math.min((sz.global / 400) * 100, 100)}%` }}
                />
                <span className="stapel-value">{sz.global} Zeilen</span>
              </div>
            </div>
            <div className="stapel-bar-row">
              <span className="stapel-label">Projekt-CLAUDE.md</span>
              <div className="stapel-bar">
                <div
                  className="stapel-fill stapel-fill-projekt"
                  style={{ width: `${Math.min((sz.projekt / 400) * 100, 100)}%` }}
                />
                <span className="stapel-value">{sz.projekt} Zeilen</span>
              </div>
            </div>
            <div className="stapel-plus">+</div>
            <div className="stapel-bar-row stapel-bar-row-total">
              <span className="stapel-label stapel-label-total">Summe (was die KI liest)</span>
              <div className="stapel-bar">
                <div
                  className={`stapel-fill stapel-fill-total stapel-fill-${szZone.cls}`}
                  style={{ width: `${Math.min((szSumme / 400) * 100, 100)}%` }}
                />
                <span className="stapel-value stapel-value-total">{szSumme} Zeilen</span>
              </div>
            </div>
          </div>

          <div className={`szenario-verdict szenario-${szZone.cls}`}>
            <span style={{ fontSize: '1.5rem', marginRight: 10 }}>{sz.emoji}</span>
            <div>
              <strong>{sz.verdict}.</strong> {sz.why}
            </div>
          </div>
        </div>

        <p style={{ fontSize: '0.95rem', color: 'var(--text-dim)', fontStyle: 'italic' }}>
          <strong>Merksatz:</strong> Nicht jede Datei einzeln zaehlt — die KI liest beide gleichzeitig. Wenn du kuerzt, kuerze an der richtigen Stelle: oft ist die globale Datei das Problem, nicht die Projekt-Datei.
        </p>

        <div className="divider" />

        <h3>Die Gold-Frage fuer jede Zeile</h3>

        <div className="card" style={{ textAlign: 'center', padding: 'var(--s-6)', background: 'linear-gradient(135deg, rgba(240, 176, 114, 0.08), rgba(240, 176, 114, 0.02))' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.35rem', fontWeight: 300, lineHeight: 1.5, color: 'var(--text)', margin: 0 }}>
            „Wuerde die KI ohne diese Zeile einen Fehler machen?"
          </p>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-mute)', marginTop: 'var(--s-3)', marginBottom: 0 }}>
            Wenn die Antwort <strong>Nein</strong> ist — streich die Zeile.
          </p>
        </div>

        <Accordion>
          <AccordionItem title="Warum das nicht intuitiv ist" preview="Man denkt immer: mehr Info = besser">
            <p>
              Intuitiv glauben wir: Je mehr Kontext, desto besser. Das gilt fuer Menschen oft. Fuer die KI — nicht.
            </p>
            <p>
              Der Grund ist technisch, aber die Metapher funktioniert: Stell dir vor, der Praktikant soll in einem 300-Seiten-Handbuch die eine wichtige Regel finden. Viel Glueck. In einer 10-Zeilen-Liste findet er sie sofort.
            </p>
          </AccordionItem>

          <AccordionItem title="Eine erstaunliche Studie" preview="Leere Datei war oft besser als volle">
            <p>
              Eine Universitaet hat das getestet: Sie hat Entwicklern automatisch generierte CLAUDE.md-Dateien gegeben — so wie die KI sie selbst vorschlaegt.
              Das Ergebnis war ueberraschend: Die Teams mit der <strong>leeren</strong> Datei haben besser gearbeitet als die mit der gut gefuellten.
            </p>
            <p>
              Warum? Weil die automatisch generierten Inhalte voller Selbstverstaendlichkeiten waren — und jede davon hat die wirklich wichtigen Regeln ein bisschen schwaecher gemacht.
            </p>
            <p style={{ marginBottom: 0 }}>
              <em>Merk dir:</em> Eine leere CLAUDE.md ist besser als eine vollgestopfte. Aber eine gut geschriebene, kurze ist natuerlich am besten.
            </p>
          </AccordionItem>

          <AccordionItem title="Die Ziellinie: unter 200 Zeilen" preview="Offizielle Empfehlung von Anthropic">
            <p>
              Anthropic (die Firma hinter Claude) sagt offiziell in ihrer Dokumentation:
              <em> „Zielgrosse: unter 200 Zeilen pro CLAUDE.md."</em>
            </p>
            <p style={{ marginBottom: 0 }}>
              Richtig gut fuehlt es sich erst unter 100 Zeilen an. Der Erfinder von Claude Code selbst nutzt eine Datei mit etwa 100 Zeilen — und sagt: „Every line earns its place." (Jede Zeile muss sich ihren Platz verdienen.)
            </p>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
