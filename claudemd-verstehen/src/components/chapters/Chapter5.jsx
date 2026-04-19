import { Accordion, AccordionItem } from '../Accordion.jsx'

export default function Chapter5() {
  return (
    <section id="k5">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 05</div>
        <h2>Was NICHT reingehoert.</h2>
        <p className="lede">
          Das Gegenstueck zu Kapitel 4. Und ehrlich gesagt — die haeufiger verpasste Haelfte. Die meisten CLAUDE.md-Dateien sind nicht schlecht, weil das Gute fehlt, sondern weil zu viel Schlechtes drin steht.
        </p>

        <h3>Die sechs typischen Fehler</h3>

        <Accordion>
          <AccordionItem title="Fehler 1 — Dinge, die die KI selbst sehen kann" preview="Sie hat Augen, glaub es ihr">
            <div className="do-dont">
              <div className="do-dont-side dont">
                <div className="do-dont-label">So nicht</div>
                <p>„Das Projekt hat einen src-Ordner, einen tests-Ordner und einen docs-Ordner."</p>
              </div>
              <div className="do-dont-side do">
                <div className="do-dont-label">Besser: gar nicht</div>
                <p>Die KI kann den Ordner-Baum selbst lesen. Du musst es nicht aufschreiben.</p>
              </div>
            </div>
            <p style={{ marginBottom: 0 }}>
              <strong>Praktikanten-Test:</strong> Wuerdest du deinem Praktikanten aufschreiben, wo das Waschbecken ist? Nein — er sieht es. Genauso hier.
            </p>
          </AccordionItem>

          <AccordionItem title="Fehler 2 — Selbstverstaendlichkeiten" preview={'„Schreibe sauberen Code"'}>
            <div className="do-dont">
              <div className="do-dont-side dont">
                <div className="do-dont-label">So nicht</div>
                <p>„Schreibe sauberen Code. Achte auf Qualitaet. Vermeide Bugs. Sei effizient."</p>
              </div>
              <div className="do-dont-side do">
                <div className="do-dont-label">Besser: weglassen</div>
                <p>Diese Saetze aendern nichts. Die KI versucht <em>immer</em>, sauberen Code zu schreiben. Solche Zeilen existieren, damit <em>du</em> dich besser fuehlst — sie helfen niemandem.</p>
              </div>
            </div>
          </AccordionItem>

          <AccordionItem title="Fehler 3 — Dinge, die oft aendern" preview="Changelog, aktuelle Baustellen, To-Dos">
            <div className="do-dont">
              <div className="do-dont-side dont">
                <div className="do-dont-label">So nicht</div>
                <p>„Aenderungen:<br />— 2026-01-15: Dark Mode<br />— 2026-02-03: Login repariert<br />— 2026-02-14: Neue API-Version"</p>
              </div>
              <div className="do-dont-side do">
                <div className="do-dont-label">Besser: auslagern</div>
                <p>Changelog, Aenderungsverlauf, aktuelle To-Dos — all das wuerde staendig wachsen. In eine CHANGELOG.md-Datei oder den Issue-Tracker auslagern.</p>
              </div>
            </div>
          </AccordionItem>

          <AccordionItem title="Fehler 4 — Rollenspiele und Persoenlichkeit" preview={'„Du bist ein erfahrener Senior-Entwickler…"'}>
            <div className="do-dont">
              <div className="do-dont-side dont">
                <div className="do-dont-label">So nicht</div>
                <p>„Du bist ein erfahrener Senior-Entwickler mit 15 Jahren Expertise und einem besonderen Auge fuer Qualitaet…"</p>
              </div>
              <div className="do-dont-side do">
                <div className="do-dont-label">Besser: konkret werden</div>
                <p>„Challenge meine Ideen. Bestaetige nicht nur." — <em>Das</em> aendert ihr Verhalten. Rollen-Phantasien tun nichts, nur die konkreten Anweisungen wirken.</p>
              </div>
            </div>
          </AccordionItem>

          <AccordionItem title="Fehler 5 — Datei-fuer-Datei-Beschreibungen" preview="Claude liest selbst">
            <div className="do-dont">
              <div className="do-dont-side dont">
                <div className="do-dont-label">So nicht</div>
                <p>„/src/parser.ts enthaelt den Parser. /src/formatter.ts enthaelt den Formatter. /src/validator.ts enthaelt den Validator…"</p>
              </div>
              <div className="do-dont-side do">
                <div className="do-dont-label">Besser: nur Ausnahmen</div>
                <p>Die Namen stehen im Dateibaum. Wenn etwas <em>nicht</em> offensichtlich ist („legacy/ ist veraltet, nicht editieren") — <em>das</em> aufschreiben. Alles andere: weglassen.</p>
              </div>
            </div>
          </AccordionItem>

          <AccordionItem title="Fehler 6 — Regeln, die schon woanders stehen" preview="Doppelte Pflege fuehrt zu Konflikten">
            <div className="do-dont">
              <div className="do-dont-side dont">
                <div className="do-dont-label">So nicht</div>
                <p>„Commit-Nachrichten auf Deutsch." <em>in</em> CLAUDE.md<br/>und<br/>„Commit-Nachrichten auf Deutsch." <em>in</em> rules/always-git.md</p>
              </div>
              <div className="do-dont-side do">
                <div className="do-dont-label">Besser: eine Quelle</div>
                <p>Eine Regel gehoert an einen Ort. Wenn sie in einer Rules-Datei steht, muss sie nicht nochmal in CLAUDE.md stehen. Sonst driften die zwei Quellen mit der Zeit auseinander.</p>
              </div>
            </div>
          </AccordionItem>
        </Accordion>

        <div className="divider" />

        <div className="metaphor-box">
          <div className="metaphor-label">Die Metapher</div>
          <p style={{ margin: 0 }}>
            Der Zettel am Kuehlschrank fuer den Babysitter enthaelt nicht: „Das ist ein Kuehlschrank. Das Essen ist essbar. Kinder sind menschliche Wesen." Er enthaelt: „Tim hat eine Nussallergie. Der Zaehler fuer die Waschmaschine hakt — 2x drehen. Bei Feuer: Nummer 112."
          </p>
        </div>
      </div>
    </section>
  )
}
