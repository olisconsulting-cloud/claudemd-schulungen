import { Accordion, AccordionItem } from './Accordion.jsx'

export default function Glossar() {
  return (
    <section id="glossar">
      <div className="container-narrow">
        <div className="eyebrow">Glossar</div>
        <h2>Alle Fachbegriffe kurz erklaert.</h2>
        <p className="lede">
          Die Begriffe, die in der Schulung vorkommen — und die sonst irgendwo auftauchen koennen, wenn du weiter einsteigst. Alphabetisch sortiert, zum Aufklappen.
        </p>

        <Accordion>
          <AccordionItem title="Anthropic" preview="Die Firma hinter Claude">
            <p>Anthropic ist die Firma, die das KI-Modell Claude entwickelt. Sitz in San Francisco, gegruendet 2021 von ehemaligen OpenAI-Forschern. Die offizielle Dokumentation zu allem, was hier vorkommt, findest du auf <code>code.claude.com/docs</code> und <code>anthropic.com</code>.</p>
          </AccordionItem>

          <AccordionItem title="Branch" preview="Eine eigenstaendige Arbeits-Linie in Git">
            <p>Ein Branch (Englisch fuer „Zweig") ist eine parallele Arbeits-Linie in Git. Man koennte sagen: ein zweites Regal, auf dem du an einem neuen Feature baust, waehrend das Hauptregal unveraendert bleibt. Wenn du fertig bist, kannst du deinen Branch zurueck ins Hauptregal mischen („mergen") oder wegwerfen. Verhindert, dass halbfertige Sachen die anderen stoeren.</p>
          </AccordionItem>

          <AccordionItem title="CLAUDE.md" preview="Die Datei, um die sich alles dreht">
            <p>Eine normale Text-Datei mit normalen Saetzen drin, die die KI automatisch liest, bevor sie arbeitet. Es gibt sie global (fuer alle Projekte) und pro Projekt. Inhalt: knapp, konkret, ueberpruefbar — keine Selbstverstaendlichkeiten, keine Prosa-Wuesten.</p>
          </AccordionItem>

          <AccordionItem title="Claude Code" preview="Das Programm, das die KI im Terminal steuert">
            <p>Claude Code ist das offizielle Kommandozeilen-Werkzeug von Anthropic, um mit Claude als Coding-Assistent zu arbeiten. Es liest automatisch CLAUDE.md-Dateien, kann Dateien editieren, Tests laufen lassen und vieles mehr. Alternative Tools mit aehnlichem Prinzip: Cursor, Windsurf, Aider.</p>
          </AccordionItem>

          <AccordionItem title="Commit / committen" preview="Einen Stand des Codes festhalten">
            <p>„Committen" heisst: Eine Gruppe von Code-Aenderungen unter einem Namen abspeichern, sodass man spaeter dahin zurueckkehren kann. Jeder Commit hat eine Nachricht, die erklaert, was sich geaendert hat. Git ist das Werkzeug, das das macht.</p>
          </AccordionItem>

          <AccordionItem title="Gotchas" preview="Unsichtbare Fallen, die man nur durch Erfahrung kennt">
            <p>Englisch fuer „Stolperfallen" — die unerwarteten Eigenheiten in einem Projekt, die nirgends dokumentiert sind und die ein Aussenstehender erst trifft, wenn es knallt. Typische Beispiele: „Port 5433 statt 5432", „bei Deploys muss vorher ein bestimmter Befehl laufen", „Framework X bricht, wenn man Y aendert". Genau die Saetze, die in CLAUDE.md echten Wert haben.</p>
          </AccordionItem>

          <AccordionItem title="Context / Kontext / Context-Window" preview="Das Kurzzeitgedaechtnis der KI">
            <p>Der Kontext ist alles, was die KI in einem Moment „im Kopf hat": deine Nachrichten, ihre Antworten, die CLAUDE.md, geoeffnete Dateien. Er ist begrenzt — bei Claude aktuell bis zu 200.000 Einheiten (Token). Wenn er voll ist, faellt aelteres hinten raus.</p>
          </AccordionItem>

          <AccordionItem title="Hook" preview="Ein automatischer Pruefpunkt, der nicht umgehbar ist">
            <p>Ein Hook ist ein kleines Skript, das automatisch laeuft, wenn etwas Bestimmtes passiert — zum Beispiel bevor Claude einen Terminal-Befehl ausfuehrt. Der grosse Unterschied zu CLAUDE.md: Hooks werden vom System ausgefuehrt, nicht von der KI. Das heisst: Sie koennen <em>nicht</em> ignoriert werden. Perfekt fuer harte Sicherheits-Regeln.</p>
          </AccordionItem>

          <AccordionItem title="Imperativ" preview="Die Befehlsform">
            <p>Eine Formulierung als Befehl: „Tu X." statt „Es waere schoen, wenn du X tun wuerdest." In CLAUDE.md wirkt der Imperativ staerker als hoefliche Umschreibungen — die KI nimmt ihn ernster.</p>
          </AccordionItem>

          <AccordionItem title="Lint / Linter" preview="Automatischer Code-Pruefer">
            <p>Ein Linter ist ein Programm, das Code auf Stilfehler und kleine Unsauberkeiten prueft (z.B. ob die Einrueckung stimmt, ob Klammern richtig gesetzt sind). Fuer Python gibt es z.B. <code>ruff</code>, fuer JavaScript <code>eslint</code>. Merke: Alles, was ein Linter machen kann, soll <em>nicht</em> in CLAUDE.md stehen.</p>
          </AccordionItem>

          <AccordionItem title="Markdown / .md" preview="Ein einfaches Text-Format">
            <p>Markdown ist ein Format, mit dem man Text lesbar formatieren kann — Ueberschriften (mit <code>#</code>), Listen (mit <code>-</code>), Hervorhebungen (mit <code>*</code>). CLAUDE.md steht fuer „Claude-Markdown-Datei". Du kannst sie in jedem Text-Editor oeffnen.</p>
          </AccordionItem>

          <AccordionItem title="MEMORY.md" preview="Die automatische Gedaechtnis-Datei">
            <p>MEMORY.md ist eine spezielle Datei, in der Claude Code <em>selbst</em> Erkenntnisse aus vorherigen Sitzungen speichert. Du musst sie nicht selbst pflegen — die KI schreibt sie, wenn du sagst „merk dir das". Anders als CLAUDE.md wird MEMORY.md nicht vollstaendig geladen: Bei Session-Start liest Claude Code nur die ersten 200 Zeilen (oder die ersten 25 KB, je nachdem was zuerst kommt) automatisch ein. Der Rest wird nur bei Bedarf nachgelesen.</p>
          </AccordionItem>

          <AccordionItem title="Prompt" preview="Die Nachricht an die KI">
            <p>Ein Prompt ist eine Nachricht an die KI. Im weitesten Sinne ist alles, was die KI liest, ein Prompt — auch CLAUDE.md. Daher die Faustregel: Je klarer und kuerzer ein Prompt, desto besser das Ergebnis.</p>
          </AccordionItem>

          <AccordionItem title="Rules-Datei / rules/" preview="Thematische Extra-Zettel neben CLAUDE.md">
            <p>Rules-Dateien sind thematisch sortierte Extra-Zettel, die neben CLAUDE.md existieren — zum Beispiel <code>rules/always-git.md</code> fuer alle Git-Regeln, <code>rules/always-security.md</code> fuer Sicherheit. Sie liegen entweder global (in <code>~/.claude/rules/</code>) oder projektspezifisch (in <code>.claude/rules/</code>, ueber Git geteilt). Der Vorteil: Man kann Regeln nach Thema gruppieren, ohne CLAUDE.md zu aufblasen. Mehr dazu im erweiterten Universum.</p>
          </AccordionItem>

          <AccordionItem title="Skill" preview="Eine bei Bedarf ladbare Faehigkeit">
            <p>Ein Skill ist eine komplette Arbeitsanweisung fuer eine spezifische Aufgabe (z.B. „landing-page", „code-review"). Die KI laedt einen Skill nur dann, wenn sie denkt, er passt gerade. Vorteil: Kostet nichts, solange er nicht aktiv ist. Siehe „Das erweiterte Universum" fuer mehr.</p>
          </AccordionItem>

          <AccordionItem title="Slash-Command" preview="Eingabe, die mit / beginnt">
            <p>In Claude Code sind Slash-Commands Kurzbefehle, die mit einem Schraegstrich beginnen — zum Beispiel <code>/claudemd-optimize</code>, <code>/help</code>, <code>/clear</code>. Sie rufen entweder eingebaute Funktionen auf oder benutzerdefinierte Skills/Commands.</p>
          </AccordionItem>

          <AccordionItem title="Token" preview="Die Einheit, in der KIs rechnen">
            <p>Ein Token ist ungefaehr eine Silbe — oder genauer: ein kleines Text-Stueck, in das die KI Text zerlegt. „Katze" ist 1 Token, „Konstruktions-Zeichnung" sind 3–4 Token. Das Kontext-Window von Claude ist aktuell 200.000 Token — das sind ungefaehr 150.000 Woerter deutschen Textes.</p>
          </AccordionItem>

          <AccordionItem title="YAML-Frontmatter" preview="Der Kopf mit Einstellungen am Dateianfang">
            <p>Manche Markdown-Dateien haben am Anfang einen Block zwischen drei Strichen, in dem Einstellungen stehen:</p>
            <pre style={{ fontSize: '0.78rem' }}>{`---
description: Test-Regeln
paths:
  - "**/*.test.ts"
---

Hier faengt der Inhalt an...`}</pre>
            <p style={{ marginBottom: 0 }}>Dieser Kopf heisst YAML-Frontmatter. Er sagt dem System Dinge wie „diese Regel nur laden, wenn Test-Dateien geoeffnet werden". Relevant vor allem fuer Rules und Skills, nicht fuer eine normale CLAUDE.md.</p>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
