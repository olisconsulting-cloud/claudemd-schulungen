import { Accordion, AccordionItem } from '../Accordion.jsx'

export default function Chapter2() {
  return (
    <section id="k2">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 02</div>
        <h2>Die Praktikanten-Metapher.</h2>
        <p className="lede">
          Wenn du diese eine Vorstellung im Kopf hast, ergibt sich der ganze Rest von selbst. Versprochen.
        </p>

        <p>
          Stell dir vor, du leitest eine kleine Firma. Jeden Morgen um 9 Uhr bekommst du einen <strong>neuen Praktikanten</strong>. Er ist genial — schneller als du, belesener als du, und er tippt mit 400 Anschlaegen pro Minute. Aber er hat eine grosse Schwaeche:
        </p>

        <div className="metaphor-box">
          <p style={{ margin: 0, fontSize: '1.1rem', fontStyle: 'italic', fontFamily: 'var(--font-display)', fontWeight: 300 }}>
            Er weiss <strong>nichts</strong>. Er kennt dich nicht. Er weiss nicht, wie dein Produkt heisst, wie deine Kunden ticken, welche Fehler in deinem Projekt lauern. Und am naechsten Morgen hat er wieder alles vergessen.
          </p>
        </div>

        <p>
          Was wuerdest du tun? Richtig: Du wuerdest ihm einen <strong>kurzen Zettel</strong> schreiben.
          Auf dem Zettel stehen die Dinge, die er unmoeglich wissen kann, aber die er <em>sofort</em> braucht.
          Nicht alles ueber die Firma. Nicht die komplette Geschichte seit 2019. Nur das, was er heute wissen muss, um gut zu arbeiten.
        </p>

        <p>
          <strong>Das ist CLAUDE.md.</strong> Genau das. Nicht mehr, nicht weniger.
        </p>

        <div className="divider" />

        <h3>Warum die Metapher so praezise passt</h3>

        <Accordion>
          <AccordionItem title="Der Praktikant hat ein Kurzzeitgedaechtnis" preview="Und du schreibst den Zettel fuer genau das">
            <p>
              Die KI hat keine Erinnerung an gestern. Jede Sitzung startet bei Null. Genau wie ein neuer Praktikant an Tag 1.
              Der Zettel, den du schreibst, ist sein <em>einziger</em> Startpunkt.
            </p>
          </AccordionItem>

          <AccordionItem title="Lange Zettel werden ueberflogen, nicht gelesen" preview="Jeder Praktikant macht das">
            <p>
              Wenn du deinem Praktikanten ein 20-Seiten-Dossier in die Hand drueckst, wird er es nicht lesen.
              Er wird quer drueber schauen, das Wichtigste mitnehmen und den Rest ignorieren.
            </p>
            <p>
              Die KI macht <strong>exakt dasselbe</strong>. Das ist kein Bug, das ist ein Feature des Systems: Ihr wird sogar ausdruecklich gesagt, dass sie nicht alles beachten muss. Mehr dazu in Kapitel 3.
            </p>
          </AccordionItem>

          <AccordionItem title="Ein guter Zettel ist konkret, kein Poesie-Album" preview="Beispiele sagen mehr als Phrasen">
            <p>
              „Sei effizient" ist kein Zettel-Satz. „Um 10 Uhr bitte den Kaffee kochen, zweite Kanne ohne Koffein" — das ist ein Zettel-Satz. Konkret, ueberpruefbar, vergessen unmoeglich.
            </p>
            <p>
              Jede Zeile in deiner CLAUDE.md sollte diesen Test bestehen: <em>Kann ein Praktikant daran morgen Abend nachpruefen, ob er es richtig gemacht hat?</em>
            </p>
          </AccordionItem>

          <AccordionItem title="Was alle sehen, muss nicht auf den Zettel" preview="Der Praktikant hat Augen">
            <p>
              Du schreibst nicht auf den Zettel „Hier ist ein Schreibtisch, hier ist ein Computer". Der Praktikant sieht das selbst.
              Genauso: Du musst der KI nicht erklaeren, dass dein Projekt in <code>src/</code> liegt — sie kann die Ordner lesen.
            </p>
            <p>
              Was du <em>aufschreiben</em> musst, sind die unsichtbaren Dinge: Gotchas, Konventionen in deinem Team, die Portnummer der Test-Datenbank. Also: alles, was nirgendwo im Code steht.
            </p>
          </AccordionItem>
        </Accordion>

        <p style={{ marginTop: 'var(--s-5)', fontStyle: 'italic', color: 'var(--text-dim)' }}>
          Die gesamte restliche Schulung ist eigentlich nur eine Auffaltung dieser einen Metapher. Wenn du sie einmal im Kopf hast, ist der Rest nur noch Feinarbeit.
        </p>
      </div>
    </section>
  )
}
