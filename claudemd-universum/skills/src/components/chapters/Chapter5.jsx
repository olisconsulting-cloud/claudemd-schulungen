import { Accordion, AccordionItem } from '../Accordion.jsx'

export default function Chapter5() {
  return (
    <section id="k5">
      <div className="container-narrow">
        <div className="eyebrow">Kapitel 05</div>
        <h2>Praxis-Beispiele.</h2>
        <p className="lede">
          Drei konkrete Skills aus dem Alltag, mit vollstaendiger SKILL.md als Vorlage. Zum Anschauen,
          Kopieren, Anpassen.
        </p>

        <Accordion>
          <AccordionItem title="Skill 1 · claudemd-optimize" preview="Analysiert deine CLAUDE.md" defaultOpen={true}>
            <p>
              Der Skill, der CLAUDE.md-Dateien gegen die 8 Kernprinzipien prueft und Verbesserungs-Vorschlaege liefert.
            </p>
            <pre>{`---
name: claudemd-optimize
description: Review einer CLAUDE.md — prueft Accuracy,
Staerke, Stabilitaet und liefert priorisierte Optimierungs-
Vorschlaege (ohne Auto-Fix). Nutze wenn der User eine
CLAUDE.md-Datei optimieren, reviewen, pruefen, kuerzen oder
verbessern will. Triggert bei "CLAUDE.md optimieren",
"claudemd-optimize", "CLAUDE.md pruefen", "CLAUDE.md reviewen".
---

Du bist ein CLAUDE.md-Optimierungs-Experte. Dein Job:
Eine einzelne CLAUDE.md-Datei systematisch reviewen und
konkrete, priorisierte Verbesserungen vorschlagen — ohne
automatisch zu aendern.

## Schritt 1: Ziel-Datei bestimmen
...

## Schritt 2: Metriken berechnen
- Zeilen total
- Sections (Header)
- Bullets
...

## Schritt 6: Report generieren
[Top-10 Verbesserungen, priorisiert: HOCH / MITTEL / NIEDRIG]`}</pre>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-mute)', fontStyle: 'italic', marginBottom: 0 }}>
              Tatsaechlich im Produktiv-Einsatz unter ~/.claude/skills/claudemd-optimize/SKILL.md (neues Format) oder im alten Pfad ~/.claude/commands/claudemd-optimize.md — beide funktionieren gleich. Basis dieser Schulung.
            </p>
          </AccordionItem>

          <AccordionItem title="Skill 2 · landing-page" preview="Landing Page Builder mit goldenem Schnitt">
            <p>
              Ein Skill mit klar definiertem Workflow: Briefing, Design, Code. Wichtig: Der Skill fragt <em>erst</em> bevor er produziert.
            </p>
            <pre>{`---
name: landing-page
description: Premium Landing Page Builder nach goldenem
Schnitt und klarer Design-Philosophie. Nutze wenn der User eine Landing Page, Hero
Section, Sales Page, Kundenseite, One-Pager oder Premium
Website bauen oder reviewen will. Triggert bei "Landing
Page bauen", "Hero Section", "Premium Website", "Conversion
Page", "Kundenseite", "One-Pager", "800 EUR Landing Page",
"Sales Page", "Website fuer Kunden". Fragt erst nach
Briefing, schlaegt dann Design-Richtung vor, produziert
dann Code.
---

# Landing Page Builder

## Phase 1: Briefing (5 Fragen)

1. Zielgruppe & Schmerzpunkt?
2. Haupt-Call-to-Action?
3. Brand-Tonalitaet?
4. Referenz-Seiten, die gefallen?
5. Pflicht-Sektionen (FAQ, Preise, Testimonials)?

## Phase 2: Design-Richtung

Schlag 2 Optionen vor:
- Option A: konservativ
- Option B: mutig
User entscheidet.

## Phase 3: Code

- Charaktervolle Display-Serif (Fraunces, Playfair)
- Body-Sans (Inter, Geist)
- Spacing nach goldenem Schnitt
- Eine Akzentfarbe
- Keine generischen Tailwind-Defaults`}</pre>
          </AccordionItem>

          <AccordionItem title="Skill 3 · code-review" preview="Strukturierter Code-Review">
            <p>
              Ein Analyse-Skill, der Code nach festen Dimensionen prueft. Kein Fix, nur Report.
            </p>
            <pre>{`---
name: code-review
description: Mehrdimensionaler Code-Review — prueft Stabilitaet,
Nachhaltigkeit, Effektivitaet und Staerke. Liefert priorisierte
Potenzial-Analyse und kontrollierten Fix-Flow. Nutze wenn der
User Code reviewen, auditieren, pruefen oder bewerten will.
Triggert bei "Code Review", "audit", "check", "pruef den Code",
"ist der Code gut".
---

# Code Review

## 4 Dimensionen

1. **Stabilitaet** — Bricht bei Edge Cases? Error-Handling?
2. **Nachhaltigkeit** — Lesbar in 6 Monaten? Testbar?
3. **Effektivitaet** — Loest es das Problem oder umgeht es?
4. **Staerke** — Welche Verbesserungs-Potenziale?

## Output-Format

Pro Dimension: Score 1-5 + 3 konkrete Befunde + Fix-Vorschlag.
Priorisiert: HOCH / MITTEL / NIEDRIG.`}</pre>
          </AccordionItem>
        </Accordion>

        <div className="divider" />

        <div className="card" style={{ borderLeft: '2px solid var(--accent)' }}>
          <h4 style={{ marginTop: 0 }}>Merksatz fuer gute Skills</h4>
          <p style={{ marginBottom: 0, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.1rem' }}>
            „description praezise mit Keywords. Body mit klaren Schritten. Keine Prosa, kein Fuellwerk. Unter 500 Zeilen."
          </p>
        </div>
      </div>
    </section>
  )
}
