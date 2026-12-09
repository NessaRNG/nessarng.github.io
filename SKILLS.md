# Installed AI agent skills

These are **agent skills** (`SKILL.md` files), installed in `.opencode/skills/` so the
coding agent can load them when relevant. They are for the AI, not a reading list.

OpenCode discovers project skills from `.opencode/skills/<id>/SKILL.md` and advertises
them to the model by `description`. You can also invoke one explicitly with `@skill-id`
in a prompt, e.g. `@frontend-design build the hero section`.

Newly added skills may require starting a new session before they appear in the
model's skill list.

---

## Installed set

| Skill ID | What it does | When it fires | Source |
|---|---|---|---|
| `frontend-design` | Distinctive, intentional visual direction: palette, typography, layout; actively avoids generic "AI-generated" defaults. Two-pass plan → critique → build. | Building or restyling UI | [anthropics/skills](https://github.com/anthropics/skills/tree/main/skills/frontend-design) |
| `theme-factory` | 10 ready-made color/font themes plus on-the-fly theme generation, applicable to HTML landing pages. | Picking a visual theme | [anthropics/skills](https://github.com/anthropics/skills/tree/main/skills/theme-factory) |
| `web-design-guidelines` | Audits UI code against Web Interface Guidelines (accessibility, interaction, layout best practices). | "review my UI", "audit design", "check accessibility" | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) |
| `writing-guidelines` | Reviews prose/copy for clarity, voice, and tone. | "review my copy", "audit prose" | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/main/skills/writing-guidelines) |
| `webapp-testing` | Playwright-based local browser testing: screenshots, console logs, element discovery, interaction checks. | Verifying the page in a real browser | [anthropics/skills](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) |
| `deploy-to-vercel` | Deploys the project to Vercel, preview by default. | "deploy", "push this live", "preview link" | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/main/skills/deploy-to-vercel) |
| `react-best-practices` | 70 prioritized React/Next.js performance rules across 8 categories. | Only if the site uses React/Next.js | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) |

Already available globally in this environment (no install needed): `brainstorming`
(use before planning new features/design), `verification-before-completion`,
`systematic-debugging`, `test-driven-development`, `karpathy-guidelines`.

---

## Suggested workflow for the portfolio page

1. `@brainstorming` — settle the brief: role, audience, projects, tone.
2. `@frontend-design` — produce the design token plan (palette, type, layout, principles)
   and critique it against the brief before any code.
3. `@theme-factory` — optionally apply one of the preset themes.
4. Build the page. If using React, `@react-best-practices` applies while coding.
5. `@writing-guidelines` — tighten hero, about, and project copy.
6. `@web-design-guidelines` — audit the finished UI for accessibility and UX issues.
7. `@webapp-testing` — render in a browser, capture screenshots, check console.
8. `@deploy-to-vercel` — ship a preview deployment.

---

## Notes

- Skill IDs come from directory names, not the `name:` field in frontmatter.
- Skill bodies are loaded on demand; the model sees only name + description until it
  calls the `skill` tool.
- Third-party skills were copied verbatim from their upstream repos; licenses are
  included where the upstream repo provides them.
