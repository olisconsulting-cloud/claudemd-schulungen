import { Accordion, AccordionItem } from '../Accordion.jsx'

export default function Chapter6() {
  return (
    <section id="k6">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 06</div>
        <h2>So schreibst du sie.</h2>
        <p className="lede">
          Weniger Hoeflichkeit, mehr Klartext. CLAUDE.md ist kein Brief. Es ist eine Anleitung.
        </p>

        <p>
          Der haeufigste Fehler in Formulierung: Man schreibt wie eine E-Mail an einen Kollegen. „Es waere schoen, wenn du moeglichst darauf achten koenntest…". Das wirkt hoeflich — macht die Regel aber schwach.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">Die Metapher</div>
          <p style={{ margin: 0 }}>
            Wuerde ein Feuerwehrmann zu seinem Kollegen sagen: „Koenntest du vielleicht, wenn es nicht zu viele Umstaende macht, das Wasser aufdrehen?" — Nein. Er sagt: „Wasser marsch." Kurz, klar, kein Missverstaendnis moeglich.
          </p>
        </div>

        <p>
          Anthropic selbst schreibt in ihrer offiziellen Dokumentation: <strong>Direkte, bestimmte Formulierungen mit Hervorhebungen wie „IMPORTANT" oder „YOU MUST" erhoehen die Zuverlaessigkeit messbar.</strong>
        </p>

        <h3>Vier einfache Regeln fuer gute Formulierungen</h3>

        <Accordion>
          <AccordionItem title="Regel 1 — Befehle statt Bitten" preview={'„Immer X" schlaegt „Bitte moeglichst X"'}>
            <div className="do-dont">
              <div className="do-dont-side dont">
                <div className="do-dont-label">So nicht</div>
                <p>„Es waere toll, wenn du moeglichst immer deutsche Commit-Nachrichten schreiben koenntest."</p>
              </div>
              <div className="do-dont-side do">
                <div className="do-dont-label">So</div>
                <p>„WICHTIG: Commit-Nachrichten IMMER auf Deutsch."</p>
              </div>
            </div>
            <p style={{ marginBottom: 0, fontSize: '0.92rem', color: 'var(--text-dim)' }}>
              Das klingt unhoeflich, aber: Die KI hat keine Gefuehle, die man verletzen koennte. Sie hat nur Regeln, die man verstaendlich formulieren muss.
            </p>
          </AccordionItem>

          <AccordionItem title="Regel 2 — Konkret statt abstrakt" preview="Zahlen schlagen Adjektive">
            <div className="do-dont">
              <div className="do-dont-side dont">
                <div className="do-dont-label">Schwammig</div>
                <p>„Achte auf eine gute Formatierung."</p>
              </div>
              <div className="do-dont-side do">
                <div className="do-dont-label">Konkret</div>
                <p>„Einrueckung: 2 Leerzeichen. Maximale Zeilenlaenge: 100 Zeichen."</p>
              </div>
            </div>
            <p style={{ marginBottom: 0, fontSize: '0.92rem', color: 'var(--text-dim)' }}>
              <strong>Check:</strong> Kann man an einer Datei pruefen, ob die Regel befolgt wurde? Wenn ja, ist sie konkret genug.
            </p>
          </AccordionItem>

          <AccordionItem title="Regel 3 — Verbote statt Gebote (oft)" preview={'„NIEMALS X" ist praeziser als „mache Y"'}>
            <div className="do-dont">
              <div className="do-dont-side dont">
                <div className="do-dont-label">Gebot</div>
                <p>„Nutze bitte vernuenftige Typen."</p>
              </div>
              <div className="do-dont-side do">
                <div className="do-dont-label">Verbot</div>
                <p>„DO NOT use TypeScript `any`. Strict Mode ist Pflicht."</p>
              </div>
            </div>
            <p style={{ marginBottom: 0, fontSize: '0.92rem', color: 'var(--text-dim)' }}>
              Gebote haben viele moegliche Auspraegungen („vernuenftige Typen" kann vieles heissen). Verbote sind praeziser: Eine Sache ist verboten, alle anderen erlaubt.
            </p>
          </AccordionItem>

          <AccordionItem title="Regel 4 — Wenn X passiert, tu Y" preview="Das Trigger-Action-Format">
            <div className="do-dont">
              <div className="do-dont-side dont">
                <div className="do-dont-label">Schwach</div>
                <p>„Tests sind wichtig."</p>
              </div>
              <div className="do-dont-side do">
                <div className="do-dont-label">Stark</div>
                <p>„Wenn du eine .ts-Datei aenderst: 'npm test' laufen lassen, bevor du committest."</p>
              </div>
            </div>
            <p style={{ marginBottom: 0, fontSize: '0.92rem', color: 'var(--text-dim)' }}>
              Eine gute Regel hat immer einen <em>Ausloeser</em> („Wenn…") und eine <em>Aktion</em> („…dann"). So weiss die KI genau, wann sie eingreifen muss.
            </p>
          </AccordionItem>
        </Accordion>

        <div className="divider" />

        <h3>Ein letzter, wichtiger Punkt</h3>

        <div className="callout">
          <div className="callout-title">ℹ Sprache ist selbst-verstaerkend</div>
          <p style={{ marginBottom: 0 }}>
            Wenn deine Regel lautet „Antworte auf Deutsch" — dann sollte die <em>Regel selbst</em> auf Deutsch geschrieben sein. Nicht: „Respond in German." Das klingt trivial, aber: Die KI neigt dazu, in der Sprache der <em>juengsten</em> Anweisung zu antworten. Ein Zettel, der gemischt Deutsch und Englisch ist, schwaecht genau die Sprachregel, die er aufstellen will.
          </p>
        </div>
      </div>
    </section>
  )
}
