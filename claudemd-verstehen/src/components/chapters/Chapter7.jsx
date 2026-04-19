import { Accordion, AccordionItem } from '../Accordion.jsx'

export default function Chapter7() {
  return (
    <section id="k7">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 07</div>
        <h2>Die Hausmeister-Routine.</h2>
        <p className="lede">
          Eine gute CLAUDE.md ist nicht <em>geschrieben</em>. Sie ist <em>gewachsen</em>. Jede Zeile entstand aus einem echten Fehler oder einer echten Erkenntnis.
        </p>

        <p>
          Der Erfinder von Claude Code bei Anthropic, Boris Cherny, hat eine einfache Routine beschrieben, die genau das umsetzt:
        </p>

        <div className="quote">
          „Jedes Mal, wenn wir sehen, dass Claude etwas falsch macht, fuegen wir es zu CLAUDE.md hinzu — damit es das naechste Mal nicht wieder passiert."
          <cite>— Boris Cherny, Erfinder von Claude Code</cite>
        </div>

        <p>
          Keine grosse Sache. Keine Meetings. Keine langen Commit-Nachrichten. Einfach: Fehler passiert — eine Zeile rein — naechstes Mal weiss die KI Bescheid.
        </p>

        <div className="stepper">
          <div className="step">
            <div className="step-num">1</div>
            <div className="step-title">Fehler passiert</div>
            <div className="step-body">Die KI macht etwas, was du nicht wolltest. Oder vergisst eine Eigenheit deines Projekts.</div>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <div className="step-title">Eine Zeile aufschreiben</div>
            <div className="step-body">Kurz, klar, imperativ. Was haette die KI wissen muessen, um den Fehler nicht zu machen?</div>
          </div>
          <div className="step">
            <div className="step-num">3</div>
            <div className="step-title">Rein in die Datei</div>
            <div className="step-body">Fertig. Naechste Sitzung wird die Regel mitgelesen. Fehler passiert nicht wieder.</div>
          </div>
        </div>

        <div className="divider" />

        <h3>Einmal im Monat: der 3-Minuten-Check</h3>

        <p>
          So wie du deinen Kuehlschrank ab und zu ausraeumst, solltest du auch deine CLAUDE.md regelmaessig durchgehen. Einmal im Monat reicht. Es dauert 3 Minuten. Nicht mehr.
        </p>

        <Accordion>
          <AccordionItem title="Schritt 1 — Zeilen zaehlen" preview="Wie viele sind es geworden?">
            <p>
              Mach die Datei auf, scroll nach unten. Wie viele Zeilen sind es? Unter 100 ist super. Bis 200 geht. Darueber wird es schwierig — bevor du weiterschreibst, wird gekuerzt.
            </p>
            <p style={{ marginBottom: 0 }}>
              Und vergiss nicht: die globale CLAUDE.md und die Projekt-CLAUDE.md <strong>zaehlen zusammen</strong>.
            </p>
          </AccordionItem>

          <AccordionItem title="Schritt 2 — Die Gold-Frage pro Zeile" preview={'„Wuerde die KI ohne diese Zeile Fehler machen?"'}>
            <p>
              Geh jede Zeile einzeln durch. Stell die eine Frage:
            </p>
            <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.15rem', color: 'var(--accent-hi)' }}>
              „Wuerde die KI ohne diese Zeile einen Fehler machen?"
            </p>
            <p style={{ marginBottom: 0 }}>
              Wenn die Antwort Nein ist: streichen. Ohne Schuldgefuehle. Ohne Ersatz. Einfach weg. Jede gestrichene Zeile macht die restlichen staerker.
            </p>
          </AccordionItem>

          <AccordionItem title="Schritt 3 — Doppelungen raus" preview="Was schon in rules/ steht, muss nicht hier stehen">
            <p>
              Check, ob du Regeln hast, die schon woanders stehen (zum Beispiel in einer Rules-Datei oder in einer anderen CLAUDE.md). Doppelungen fuehren zu Konflikten, wenn du spaeter mal etwas aenderst und einen Ort vergisst.
            </p>
          </AccordionItem>

          <AccordionItem title="Schritt 4 — Alte Sachen weg" preview="Zeitkapseln raeumen sich nicht selbst auf">
            <p>
              Haben sich die Gotchas noch bewahrheitet? Ist der <code>legacy/</code>-Ordner inzwischen geloescht? Ist die Portnummer immer noch 5433? Was nicht mehr stimmt, fliegt raus.
            </p>
          </AccordionItem>

          <AccordionItem title="Schritt 5 — Triage: was gehoert woanders hin?" preview="Manches ist besser als Skill oder Hook">
            <p>
              Manche „Regeln" in CLAUDE.md waeren eigentlich besser als eigene Skills oder als automatische Prueflaeufe (Hooks). Dazu mehr im Abschnitt „Das erweiterte Universum" weiter unten.
            </p>
            <p style={{ marginBottom: 0 }}>
              Wenn eine Regel einen ganzen <em>Ablauf</em> beschreibt („Wenn ich X sage, mach Y, Z und W") — ist sie wahrscheinlich ein Skill. Wenn sie absolut zuverlaessig sein muss („Nie auf main committen") — ist sie ein Hook.
            </p>
          </AccordionItem>
        </Accordion>

        <div className="divider" />

        <h3>Es gibt auch ein Werkzeug dafuer</h3>

        <div className="card card-warm">
          <h4 style={{ marginTop: 0 }}>Der Command <code>/claudemd-optimize</code></h4>
          <p>
            Wenn dir das manuelle Durchgehen zu muehsam ist, gibt es einen Slash-Command, der genau das automatisch macht. Du tippst ihn in Claude Code ein, er liest deine CLAUDE.md, prueft sie gegen die 8 wichtigsten Prinzipien und schlaegt dir konkrete Verbesserungen vor.
          </p>
          <p>
            <strong>Wichtig:</strong> Der Command <em>aendert nichts automatisch</em>. Er macht nur Vorschlaege — du entscheidest pro Vorschlag, ob du ihn umsetzen willst.
          </p>
          <pre style={{ marginBottom: 0 }}>{`# Eigenes Projekt:
/claudemd-optimize

# Globale CLAUDE.md:
/claudemd-optimize global

# Bestimmte Datei:
/claudemd-optimize /pfad/zu/CLAUDE.md`}</pre>
        </div>

        <div className="divider" />

        <div className="callout callout-ok">
          <div className="callout-title">✓ Das wichtigste Prinzip der ganzen Schulung</div>
          <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.15rem', fontWeight: 300, lineHeight: 1.5 }}>
            „CLAUDE.md ist kein Dokument. Es ist ein Budget. Jede Zeile, die du nicht brauchst, macht jede Zeile, die du brauchst, ein bisschen schwaecher."
          </p>
        </div>

        <p style={{ marginTop: 'var(--s-5)', fontStyle: 'italic', color: 'var(--text-dim)', textAlign: 'center' }}>
          Wenn du nur <em>einen</em> Satz aus dieser Schulung mitnimmst — nimm diesen.
        </p>
      </div>
    </section>
  )
}
