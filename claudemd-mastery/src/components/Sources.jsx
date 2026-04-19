const sources = [
  {
    cat: 'Offizielle Anthropic-Dokumentation',
    items: [
      { t: 'How Claude remembers your project — Memory-System', u: 'https://code.claude.com/docs/en/memory' },
      { t: 'Best Practices for Claude Code', u: 'https://code.claude.com/docs/en/best-practices' },
      { t: 'Context Window Simulator', u: 'https://code.claude.com/docs/en/context-window' },
      { t: 'Hooks', u: 'https://code.claude.com/docs/en/hooks' },
      { t: 'Skills', u: 'https://code.claude.com/docs/en/skills' },
    ],
  },
  {
    cat: 'Peer-Reviewed Research',
    items: [
      { t: 'Jaroslawicz et al. — „How Many Instructions Can LLMs Follow at Once?" · Juli 2025', u: 'https://arxiv.org/abs/2507.11538' },
    ],
  },
  {
    cat: 'Community & Praxis (2026)',
    items: [
      { t: 'HumanLayer — Writing a good CLAUDE.md · November 2025', u: 'https://www.humanlayer.dev/blog/writing-a-good-claude-md' },
      { t: 'lakshminp — Your CLAUDE.md Is Making Claude Dumber · April 2026', u: 'https://blog.lakshminp.com/p/claude-md-best-practices' },
      { t: 'shareuhack — Claude Code Ignores Your CLAUDE.md · März/April 2026', u: 'https://www.shareuhack.com/en/posts/claude-code-claude-md-setup-guide-2026' },
      { t: 'TurboDocx — How to Write a CLAUDE.md That Actually Works · März 2026', u: 'https://www.turbodocx.com/blog/how-to-write-claude-md-best-practices' },
      { t: 'Mindwired — Boris Chernys ~100-Zeilen-Workflow · März 2026', u: 'https://mindwiredai.com/2026/03/25/claude-code-creator-workflow-claudemd/' },
      { t: 'Mindwired — 5 Rules for CLAUDE.md · April 2026', u: 'https://mindwiredai.com/2026/04/05/5-rules-claude-md-smarter/' },
      { t: 'mindstudio.ai — Skills vs. Markdown-Instructions · 2026', u: 'https://www.mindstudio.ai/blog/claude-code-skills-code-scripts-vs-markdown-instructions/' },
      { t: 'Jose Parreo Garcia — How Claude Code Rules Actually Work', u: 'https://joseparreogarcia.substack.com/p/how-claude-code-rules-actually-work' },
    ],
  },
  {
    cat: 'GitHub-Referenzen',
    items: [
      { t: 'Issue #32193 — Claude violates its own mandatory instructions', u: 'https://github.com/anthropics/claude-code/issues/32193' },
      { t: 'abhishekray07/claude-md-templates — öffentliche Vorlagen', u: 'https://github.com/abhishekray07/claude-md-templates' },
    ],
  },
  {
    cat: 'Konkrete Beispiele aus der Wildbahn',
    items: [
      { t: 'codewithmukesh — .NET API CLAUDE.md (~35 Zeilen)', u: 'https://codewithmukesh.com/blog/anatomy-of-the-claude-folder/' },
      { t: 'psantanna — Econ 730 CLAUDE.md (~25 Zeilen, akademisch)', u: 'https://psantanna.com/claude-code-my-workflow/workflow-guide.html' },
      { t: 'learnwithhasan — Generic Template', u: 'https://learnwithhasan.com/claude-code-guide/' },
    ],
  },
]

export default function Sources() {
  return (
    <section id="sources">
      <div className="container">
        <div className="chapter-intro">
          <div className="eyebrow">Quellen & Nachlese</div>
          <h2>Alles, worauf diese Schulung fußt.</h2>
          <p className="lede">
            Nichts in dieser Schulung ist erfunden. Jede Zahl, jedes Zitat, jede Regel hat eine
            überprüfbare Quelle. Die wichtigsten hier, sortiert nach Autorität.
          </p>
        </div>

        <div className="sources">
          {sources.map((s) => (
            <div key={s.cat} style={{ marginBottom: 'var(--s-5)' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-hi)' }}>{s.cat}</h3>
              <ol>
                {s.items.map((it) => (
                  <li key={it.u}>
                    {it.t}<br />
                    <a href={it.u} target="_blank" rel="noopener noreferrer">{it.u}</a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
