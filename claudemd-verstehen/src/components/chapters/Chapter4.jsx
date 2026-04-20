import { Accordion, AccordionItem } from '../Accordion.jsx'

export default function Chapter4() {
  return (
    <section id="k4">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 04</div>
        <h2>Was reingehoert.</h2>
        <p className="lede">
          Vier Kategorien. Wenn eine Zeile in <em>keine</em> davon passt, gehoert sie nicht auf den Zettel.
        </p>

        <div className="stepper">
          <div className="step">
            <div className="step-num">1</div>
            <div className="step-title">Befehle zum Starten</div>
            <div className="step-body">Wie starte ich dein Projekt? Wie baue ich es? Wie teste ich es? Alles, was man nicht erraten kann.</div>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <div className="step-title">Abweichungen vom Normalen</div>
            <div className="step-body">Was ist in deinem Projekt anders als ueblich? Ein anderer Port, eine eigene Namenskonvention, etwas Ungewoehnliches.</div>
          </div>
          <div className="step">
            <div className="step-num">3</div>
            <div className="step-title">Unsichtbare Fallen</div>
            <div className="step-body">Was schon zweimal schiefgegangen ist. Wo andere Entwickler reingetreten sind. Was nirgendwo im Code steht, aber jeder wissen muss.</div>
          </div>
        </div>

        <div className="stepper" style={{ gridTemplateColumns: '1fr', marginTop: 'var(--s-3)' }}>
          <div className="step" style={{ maxWidth: '50%', margin: '0 auto' }}>
            <div className="step-num">4</div>
            <div className="step-title">Deine Arbeitsweise</div>
            <div className="step-body">Wie gehst <em>du</em> gerne vor? „Erst erklaeren, dann coden." „Kleine Commits statt grosse." Das kommt in die globale Datei.</div>
          </div>
        </div>

        <div className="divider" />

        <h3>Konkret: So sieht das aus</h3>

        <Accordion>
          <AccordionItem title="Beispiel 1 — Befehle zum Starten" preview="Damit die KI dein Projekt bauen kann">
            <p>Stell dir vor, dein Projekt startet mit einem besonderen Befehl. Das sieht dann so aus:</p>
            <pre>{`## Befehle
- Starten:   npm run dev
- Bauen:     npm run build
- Testen:    npm test
- Aufraeumen: npm run clean`}</pre>
            <p style={{ marginBottom: 0 }}>
              Ohne diese Zeilen muesste die KI raten oder in Dateien wuehlen. Mit diesen Zeilen macht sie es sofort richtig. <strong>Das sind Zeilen, die sich lohnen.</strong>
            </p>
          </AccordionItem>

          <AccordionItem title="Beispiel 2 — Abweichungen vom Normalen" preview="Weil dein Projekt Besonderheiten hat">
            <p>Jedes Projekt hat Eigenheiten, die ueblich waeren — aber bei euch eben <em>anders</em> sind.</p>
            <p style={{ marginTop: 0, marginBottom: 'var(--s-2)', fontSize: '0.9rem', color: 'var(--text-muted)' }}><em>„Branches" sind parallele Arbeits-Linien in Git — im Glossar erklaert.</em></p>
            <pre>{`## Konventionen
- Branches heissen typ/kurzbeschreibung (z.B. feat/dark-mode)
- Commit-Nachrichten auf Deutsch, nicht Englisch
- Tests werden automatisch bei jedem Commit ausgefuehrt
- Die Datenbank laeuft auf Port 5433, nicht auf 5432`}</pre>
            <p style={{ marginBottom: 0 }}>
              Jede dieser Zeilen verhindert einen Fehler, den die KI sonst garantiert macht.
            </p>
          </AccordionItem>

          <AccordionItem title="Beispiel 3 — Unsichtbare Fallen" preview="Die Dinge, die sonst nirgends stehen">
            <p>Das sind die Zeilen mit dem meisten Wert. Sie verhindern Fehler, die schon passiert sind.</p>
            <pre>{`## Gotchas
- Der Ordner /src/legacy/ wird Q3/2026 geloescht.
  Nur lesen, nicht mehr editieren.
- Beim Deploy muss vorher 'npm run regenerate' laufen,
  sonst schlaegt der Build auf Produktion fehl.
- Der Kunde "acme" hat eine Sonderbehandlung in /src/billing/acme.ts
  (historisch, nicht mein Wunsch)`}</pre>
            <p style={{ marginBottom: 0 }}>
              Diese Art von Info findet die KI <em>nirgendwo</em>. Aber du weisst es. Deshalb muss es auf den Zettel.
            </p>
          </AccordionItem>

          <AccordionItem title="Beispiel 4 — Deine persoenliche Arbeitsweise" preview="Kommt in die globale Datei">
            <p>Das sind die Dinge, die fuer dich gelten — egal welches Projekt du gerade hast. Gehoert also in die globale Datei (<code>~/.claude/CLAUDE.md</code>).</p>
            <pre>{`## Meine Arbeitsweise
- Antworte mir immer auf Deutsch
- Vor grossen Aenderungen: erklaere mir dein Vorgehen
- Wenn du unsicher bist: lieber fragen als raten
- Nach jedem Fehler: was war die Ursache, nicht nur der Fix`}</pre>
            <p style={{ marginBottom: 0 }}>
              Diese Zeilen gelten fuer <em>alle</em> deine Projekte. Deshalb global.
            </p>
          </AccordionItem>
        </Accordion>

        <div className="callout callout-ok">
          <div className="callout-title">✓ Merksatz fuer Kapitel 4</div>
          <p style={{ margin: 0 }}>
            Auf den Zettel kommt, was <strong>nirgendwo sonst steht</strong> und was die KI <strong>nicht erraten</strong> kann. Alles andere ist Ballast.
          </p>
        </div>
      </div>
    </section>
  )
}
