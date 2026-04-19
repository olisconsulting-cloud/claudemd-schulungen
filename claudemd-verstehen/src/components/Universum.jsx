import { useState } from 'react'

const files = [
  {
    id: 'rules',
    letter: 'R',
    name: 'rules/*.md',
    subtitle: 'Immer geltende Regeln, in kleinere Haeppchen aufgeteilt',
    analogy: 'Wie die „Hausordnung" im Treppenhaus — gilt fuer alle Bewohner, immer, automatisch.',
    what: 'Regel-Dateien, die in einem speziellen Ordner liegen (`~/.claude/rules/`). Jede Datei enthaelt einen thematischen Block — zum Beispiel `always-git.md` fuer alle Git-Regeln oder `always-security.md` fuer alle Sicherheits-Regeln.',
    when: 'Nutze sie, wenn du Regeln hast, die fuer <strong>alle</strong> deine Projekte gelten und die thematisch eng zusammengehoeren. So bleibt deine globale CLAUDE.md uebersichtlich.',
    trick: 'Mit einem speziellen Header (<code>paths:</code>) kannst du Regeln so einrichten, dass sie <em>nur</em> geladen werden, wenn die KI bestimmte Datei-Typen anfasst. Zum Beispiel: Test-Regeln nur bei <code>*.test.ts</code>-Dateien. Dadurch sparst du Gedaechtnis-Budget ein.',
    pitfall: 'Jede Regel-Datei zaehlt zum gleichen Gedaechtnis-Budget wie CLAUDE.md. Also nicht denken „Ich lager alles in rules/ aus und hab dann weniger Last" — es zaehlt zusammen.',
  },
  {
    id: 'skills',
    letter: 'S',
    name: 'SKILL.md (in Skills-Ordner)',
    subtitle: 'Faehigkeiten und Arbeitsablaeufe, die nur bei Bedarf aktiviert werden',
    analogy: 'Wie die Werkzeugkiste im Keller — du holst sie nur raus, wenn du sie brauchst. Sie liegt nicht den ganzen Tag auf dem Tisch.',
    what: 'Skills sind komplette Arbeitsanweisungen fuer spezielle Aufgaben. Zum Beispiel: Ein Skill „landing-page" weiss, wie man eine gute Landing Page baut. Ein Skill „code-review" weiss, wie man Code durchgeht. Jedes Skill liegt in einem eigenen Ordner und hat eine Datei namens <code>SKILL.md</code> als Hauptanleitung.',
    when: 'Nutze Skills, wenn du einen <strong>mehrstufigen Ablauf</strong> hast, den du immer wieder brauchst. Also nicht „schreibe Deutsch" (das ist eine Regel — kommt in CLAUDE.md), sondern „Landing Page in 5 Schritten bauen, zuerst Briefing, dann Design, dann Code" (das ist ein Workflow — kommt in einen Skill).',
    trick: 'Skills kosten <em>nichts</em> im Gedaechtnis, solange sie nicht aufgerufen werden. Die KI sieht nur einen Titel und eine kurze Beschreibung. Erst wenn sie denkt „Das koennte jetzt passen", laedt sie den vollen Inhalt. Perfekt fuer grosse Wissenstoepfe.',
    pitfall: 'Skills werden aktiviert, wenn ihre Beschreibung zur Anfrage passt. Wenn du eine schlechte Beschreibung schreibst, wird der Skill nie aufgerufen — egal wie gut sein Inhalt ist. Die Beschreibung ist alles.',
  },
  {
    id: 'context',
    letter: 'C',
    name: 'CONTEXT.md',
    subtitle: 'Der tiefere Hintergrund zu einem Projekt',
    analogy: 'Wie das dicke Willkommens-Dossier, das man am ersten Arbeitstag bekommt — man liest es nicht jeden Morgen, aber es liegt greifbar im Regal.',
    what: 'CONTEXT.md ist <strong>keine offizielle</strong> Claude-Code-Datei — sie wird nicht automatisch geladen. Sie ist eine Konvention: Ein Ort, wo du Hintergrund-Wissen zu deinem Projekt ablegst, das zu umfangreich fuer CLAUDE.md waere.',
    when: 'Nutze sie fuer Dinge wie: Warum wurde dieses Projekt so gebaut? Welche Entscheidungen wurden fruehr getroffen und warum? Wer ist die Zielgruppe? Welches Problem loest das Produkt? All das gehoert nicht in CLAUDE.md (zu lang), aber es ist wertvoll, wenn die KI es <em>bei Bedarf</em> lesen kann.',
    trick: 'In deine CLAUDE.md schreibst du dann eine Zeile wie: „Wenn du Hintergrund brauchst, lies <code>@CONTEXT.md</code>." Das ist ein <em>Import</em>: Die KI laedt die Datei nur, wenn sie den Hinweis in CLAUDE.md bemerkt und beschliesst, sie aufzurufen.',
    pitfall: 'Verwechsle CONTEXT.md nicht mit CLAUDE.md. CLAUDE.md wird <em>immer</em> geladen, CONTEXT.md nur auf Anforderung. Schreib also in CLAUDE.md nichts, was die KI nur „manchmal" braucht — dafuer ist CONTEXT.md da.',
  },
  {
    id: 'references',
    letter: 'R',
    name: 'REFERENCES.md',
    subtitle: 'Eine sortierte Liste von externen Verweisen',
    analogy: 'Wie das Telefonbuch im Flur — du willst nicht alle Nummern auswendig lernen, aber du weisst, wo du nachschlagen kannst.',
    what: 'Auch REFERENCES.md ist <strong>keine offizielle</strong> Claude-Code-Datei, sondern eine Konvention. Sie sammelt Verweise auf externe Ressourcen: API-Dokumentationen, relevante Blog-Artikel, Firmen-interne Wikis, Beispiel-Projekte.',
    when: 'Nutze sie, wenn dein Projekt auf viele externe Quellen angewiesen ist und du <em>nicht</em> willst, dass die KI bei jeder Sitzung durch Google suchen muss. Stattdessen gibst du ihr eine kuratierte Liste mit dem Hinweis: „Das sind die Quellen, die du konsultieren darfst."',
    trick: 'Genauso wie CONTEXT.md wird REFERENCES.md typischerweise ueber einen Import-Hinweis in CLAUDE.md bekannt gemacht: „Fuer externe Quellen: siehe <code>@REFERENCES.md</code>." Das haelt CLAUDE.md kurz und gibt der KI trotzdem Zugang, wenn noetig.',
    pitfall: 'Wird leicht zum „Mistkorb" — alles wird reingekippt, nichts fliegt raus. Ab und zu ausmisten wie bei CLAUDE.md. Tote Links, veraltete Links, Links zu Quellen, die ihr nie nutzt — raus.',
  },
  {
    id: 'agents',
    letter: 'A',
    name: 'AGENTS.md',
    subtitle: 'Die universelle Variante von CLAUDE.md',
    analogy: 'Wie die englische Version des Zettels am Kuehlschrank — damit auch der Schueleraustausch ihn verstehen wuerde.',
    what: 'AGENTS.md ist eine <strong>Konvention ueber verschiedene KI-Tools hinweg</strong>. Sie ist inhaltlich fast identisch zu CLAUDE.md, wird aber auch von anderen Tools gelesen: Cursor, Windsurf, Aider und andere KI-gestuetzte Entwicklungsumgebungen.',
    when: 'Nutze AGENTS.md, wenn du in einem Team arbeitest, in dem nicht jeder Claude Code nutzt — manche nutzen Cursor, andere etwas anderes. Dann legst du die gemeinsamen Regeln in AGENTS.md ab, und in CLAUDE.md schreibst du nur: „Lies zusaetzlich <code>@AGENTS.md</code>."',
    trick: 'Claude Code laedt AGENTS.md <em>nicht automatisch</em>. Du musst sie explizit per Import-Hinweis einbinden. Dafuer lesen sie fast alle anderen KI-Tools automatisch — das macht sie zum „gemeinsamen Nenner".',
    pitfall: 'Doppelte Pflege. Wenn du einmal AGENTS.md hast und zusaetzlich CLAUDE.md, musst du aufpassen, dass beide im Einklang bleiben. Am saubersten: Die gemeinsamen Regeln nur in einer der beiden, die andere enthaelt nur den Import-Hinweis.',
  },
]

export default function Universum() {
  const [openId, setOpenId] = useState(null)

  return (
    <section id="universum">
      <div className="container-narrow">
        <div className="eyebrow">Bonus-Kapitel · Optional</div>
        <h2>Das erweiterte Universum.</h2>
        <p className="lede">
          CLAUDE.md ist die wichtigste Datei. Aber sie ist nicht allein. Es gibt ein paar Geschwister-Dateien, die man kennen sollte. Hier die kurze Tour — einfach auf eine Karte klicken, um mehr zu erfahren.
        </p>

        <p>
          <strong>Wichtig:</strong> Du brauchst diese Dateien <em>nicht</em> am Anfang. Fang mit einer guten CLAUDE.md an. Wenn du spaeter merkst, dass sie zu lang wird oder sich Inhalt wiederholt — <em>dann</em> lohnt sich ein Blick hierhin.
        </p>

        <div className="files-grid">
          {files.map((f) => (
            <div
              key={f.id}
              className={`file-card ${openId === f.id ? 'open' : ''}`}
              onClick={() => setOpenId(openId === f.id ? null : f.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setOpenId(openId === f.id ? null : f.id)
                }
              }}
              aria-expanded={openId === f.id}
            >
              <div className="file-head">
                <div className="file-icon">{f.letter}</div>
                <div style={{ flex: 1 }}>
                  <div className="file-title">{f.name}</div>
                  <div className="file-subtitle">{f.subtitle}</div>
                </div>
                <div className="file-toggle">{openId === f.id ? '— schliessen' : '+ oeffnen'}</div>
              </div>

              <div className="file-body">
                <div className="file-content">
                  <div className="file-analogy">{f.analogy}</div>

                  <h4 style={{ marginTop: 'var(--s-4)' }}>Was ist das?</h4>
                  <p dangerouslySetInnerHTML={{ __html: f.what }} />

                  <h4>Wann brauchst du es?</h4>
                  <p dangerouslySetInnerHTML={{ __html: f.when }} />

                  <h4>Ein Profi-Trick</h4>
                  <p dangerouslySetInnerHTML={{ __html: f.trick }} />

                  <div className="callout callout-warn" style={{ marginBottom: 0 }}>
                    <div className="callout-title">⚠ Worauf du achten musst</div>
                    <p style={{ margin: 0 }} dangerouslySetInnerHTML={{ __html: f.pitfall }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="divider" />

        <div className="callout">
          <div className="callout-title">ℹ Der einfachste Merksatz fuer die Entscheidung</div>
          <p style={{ margin: 0 }}>
            <strong>Fakten fuer jetzt → CLAUDE.md</strong> (wird immer gelesen)<br />
            <strong>Arbeitsablaeufe bei Bedarf → Skill</strong> (wird nur bei Bedarf aktiviert)<br />
            <strong>Harte Sicherheits-Regeln → Hook</strong> (wird automatisch durchgesetzt, nicht nur vorgeschlagen)<br />
            <strong>Grosses Hintergrund-Wissen → CONTEXT.md / REFERENCES.md</strong> (wird nur bei Import aufgerufen)
          </p>
        </div>
      </div>
    </section>
  )
}
