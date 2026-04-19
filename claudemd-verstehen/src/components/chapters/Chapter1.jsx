import { Accordion, AccordionItem } from '../Accordion.jsx'

export default function Chapter1() {
  return (
    <section id="k1">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 01</div>
        <h2>Was ist eine CLAUDE.md?</h2>
        <p className="lede">Eine kleine Datei. Sie liegt neben deinem Projekt. Und sie macht einen riesigen Unterschied.</p>

        <p>
          CLAUDE.md ist eine ganz normale Text-Datei. Du kannst sie mit jedem Editor oeffnen.
          Sie enthaelt keine magischen Befehle, keinen Programmcode — nur normale Saetze, die du in jeder Sprache schreiben kannst.
        </p>

        <p>
          <strong>Der Trick:</strong> Immer wenn du Claude Code startest (das ist das Programm, das deine KI steuert),
          liest die KI diese Datei <em>automatisch</em>, bevor sie irgendwas anderes tut. Sie nimmt den Inhalt in ihr Gedaechtnis mit.
          So weiss sie von Anfang an, mit wem sie es zu tun hat.
        </p>

        <div className="metaphor-box">
          <div className="metaphor-label">Die Metapher</div>
          <p style={{ margin: 0, fontSize: '1.05rem' }}>
            CLAUDE.md ist wie der <strong>Zettel am Kuehlschrank</strong>, den du deinem Babysitter schreibst.
            „Tim geht um 20 Uhr ins Bett. Keine Suessigkeiten nach 18 Uhr. Notfallnummer: Oma."
            Der Babysitter liest den Zettel einmal — und wenn er gut ist, spart er euch den ganzen Abend Rueckfragen.
          </p>
        </div>

        <h3>Wo liegt diese Datei?</h3>
        <p>
          Es gibt sie an zwei Orten:
        </p>

        <Accordion>
          <AccordionItem title="Die globale CLAUDE.md" preview="Gilt fuer alle deine Projekte">
            <p>
              Diese liegt in deinem Benutzer-Ordner — der Pfad ist auf Mac und Linux <code>~/.claude/CLAUDE.md</code>,
              auf Windows <code>C:\Users\DeinName\.claude\CLAUDE.md</code>.
            </p>
            <p>
              Hier gehoert alles hin, was fuer <em>dich persoenlich</em> gilt — egal an welchem Projekt du gerade arbeitest.
              Zum Beispiel: „Antworte immer auf Deutsch." Oder: „Erklaere mir, bevor du grosse Aenderungen machst."
            </p>
            <p style={{ marginBottom: 0 }}>
              Stell dir vor, das ist deine <em>Arbeitsweise</em>, die du jedem neuen Praktikanten erklaeren wuerdest, bevor er auch nur das Projekt sieht.
            </p>
          </AccordionItem>

          <AccordionItem title="Die Projekt-CLAUDE.md" preview="Gilt nur fuer ein bestimmtes Projekt">
            <p>
              Diese liegt direkt im Ordner deines Projekts. Also: wenn dein Projekt in <code>mein-shop/</code> liegt,
              dann kommt die Datei nach <code>mein-shop/CLAUDE.md</code>.
            </p>
            <p>
              Hier gehoert alles hin, was speziell fuer <em>dieses eine Projekt</em> wichtig ist.
              Zum Beispiel: „Die Datenbank laeuft auf Port 5433 statt 5432." Oder: „Der Ordner <code>legacy/</code> wird bald geloescht — bitte nicht mehr aendern."
            </p>
            <p style={{ marginBottom: 0 }}>
              Also: die besonderen Eigenheiten <em>dieses</em> Arbeitsplatzes — die Gotchas, die nirgendwo im Code stehen.
            </p>
          </AccordionItem>

          <AccordionItem title="Was passiert, wenn beide Dateien existieren?" preview="Beide werden gelesen — nicht ersetzt">
            <p>
              Das ist der haeufigste Missverstaendnis-Punkt: Die beiden Dateien <strong>ersetzen sich nicht</strong>.
              Die KI liest <em>beide</em> und haengt sie aneinander. Erst die globale, dann die vom Projekt.
            </p>
            <p>
              Das heisst: Wenn deine globale Datei schon 100 Zeilen hat und die Projekt-Datei nochmal 80, dann muss die KI <em>180 Zeilen</em> im Kopf behalten. Merke dir das — das wird in Kapitel 3 wichtig.
            </p>
          </AccordionItem>
        </Accordion>

        <div className="callout callout-ok">
          <div className="callout-title">✓ Das Wichtigste aus Kapitel 1</div>
          <p style={{ margin: 0 }}>
            CLAUDE.md ist eine Text-Datei mit normalen Saetzen drin. Die KI liest sie automatisch, bevor sie arbeitet. Es gibt eine fuer alles (global) und eine pro Projekt — beide werden gleichzeitig gelesen.
          </p>
        </div>
      </div>
    </section>
  )
}
