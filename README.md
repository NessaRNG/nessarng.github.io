# PortoWeb — Yanesa Ringga's portfolio

A one-page portfolio for **Yanesa Ringga Noval Andrianto**: web (Vue.js), games
(Godot), iOS (SwiftUI), and IT support. The visual language borrows from 1997
PlayStation / Materia UI: four-corner gradient windows, metallic bevels, pixel
labels, CRT scanlines, and opt-in menu sounds.

Plain HTML, CSS, and JavaScript. No build step, no dependencies, and no runtime
network requests — fonts, cursor, screenshots, and favicon are all local.

## Pages

- `index.html` — landing page; each project row links to its own case study.
- `projects/beat-em-fold.html`
- `projects/slime-shooter.html`
- `projects/granblueparty.html`
- `projects/budgethink.html`
- `projects/resq-disaster-crawler.html`
- `projects/bic-shrink.html`
- `projects/discord-quest-automation.html`
- 
`index.html` also has an EXPERIENCE section for Hacktoberfest 2024 and the Apple Foundation Program. Case studies share `styles.css` and add `project.css` for the two-column layout.
They reuse the same theme swatches and sound toggle through `../app.js`.

## Run it

```bash
cd /mnt/watsson/Project/PortoWeb
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Data sources

Every fact on the page comes from existing files, not invention:

- Identity, contact, target roles, and claim limits: `/mnt/watsson/CV/.opencode/skills/cv-generator/profile/personal.md`, `story.md`
- Education and experience: `profile/education.md`, `profile/experience.md`
- Project details: `info/PROJECT/{beatemfold,slime-shooter,granblueparty,budgethink,hacktoberfest-2024}.md`
- ResQ prototype: `/mnt/watsson/GamesProject/DoomScrolling/docs/superpowers/specs/` (marked as not publicly released)
- Screenshots: `/mnt/watsson/CV/sumber/portofolio-assets/` `/mnt/watsson/GamesProject/BeatEmFold/docs/shots/`, and `/mnt/watsson/Skripsi/Skripsi_Latex/gambar/` for Slime Shooter gameplay; BudgeThink UI is an SVG mockup rebuilt from `/mnt/watsson/Downloads/budgethink/BudgeThink/*.swift` because no simulator capture exists; GranblueParty screenshot comes from the local static build in `/mnt/watsson/Project/GranblueParty/Frontend/dist`
- Supporting documents and CV variants: `/mnt/watsson/CV/dokumen/`, `/mnt/watsson/CV/sumber/`

Claim limits respected on the page: no formal UI/UX, Figma, automated testing,
React/Next, full ownership of BudgeThink or GranblueParty, or ownership of the CC0
visuals in BeatEmFold. Only recorded numbers appear: 100+ devices repaired,
GPA 3.11, and two released games.

## What to edit

| Where | What |
|---|---|
| `index.html` `<title>` / meta | Name and description |
| `.brand`, `h1`, `.lede`, `.status` | Headline and availability statement |
| `.stats` | Numbers and gauge percentages (inline `--pct`) |
| `.project` cards in `index.html` | Short project summaries and links to the case studies |
| `projects/*.html` | Full case study text, galleries, facts, and project links |
| `#typewriter` | About text — plain text inside the element |
| `.skill-grid` | Skills list |
| `#contact-form`, `.contact-links`, `app.js` | Email and social links |

The contact form composes a `mailto:` link to `ringganovalll@gmail.com`, so it needs
no backend. The phone number is deliberately left off the public page; add it if
you want it shown.

## Interactions

- Window color swatches: five four-corner gradient presets saved to `localStorage`.
- SOUND button: Web Audio menu blips, off by default, saved locally.
- Each project row links to its own case-study page in `projects/`; galleries and links live there.
- Message log types once when scrolled into view; disabled under `prefers-reduced-motion`.
- Visible focus styles, skip link, form labels, and ARIA announcements included.

## Agent skills

`.opencode/skills/` holds the agent skills used to build this page. See
`SKILLS.md` for the list, sources, and workflow.
