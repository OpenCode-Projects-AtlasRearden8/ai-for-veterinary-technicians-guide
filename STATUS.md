# STATUS

## What was built

A local-first, education-only beginner manual for veterinary technicians and assistants who handle continuing education, client handouts, inventory, and scheduling between appointments.

- `idea.md` with the required problem, audience, alternatives, and BUILD verdict.
- `README.md` with a Usage section, copy-paste commands, the education-only boundary, and the Asdale Dynamics, LLC credit.
- `LICENSE` (MIT) with the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`.
- Six Markdown chapters in `docs/`:
  - Getting started and the weekly reset.
  - Plain-English client handouts with a five-part structure and verification loop.
  - CE requirements snapshot, session log, twelve-month plan, and audit preparation.
  - Inventory par levels, count sheets, reorder lists, and five-minute scheduling tasks.
  - Privacy, de-identification, and fact-checking habits.
  - How to use the printables.
- A static site in `site/` with a hub, six quick-reference pages, shared CSS, and three printable pages:
  - `site/printables/ce-tracker.html`
  - `site/printables/handout-template.html`
  - `site/printables/privacy-checklist.html`
- An offline Node test suite in `test/content.test.js` covering word counts, local links, required sections, print styles, the license line, filler markers, and offline/no-secrets constraints.

## How to run it

From the repository root:

```bash
npm test
```

Serve the static site:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/site/>. If port 8000 is busy, use `8001` or another free port.

Open a printable directly:

```text
site/printables/ce-tracker.html
site/printables/handout-template.html
site/printables/privacy-checklist.html
```

Print from the browser with Ctrl+P or Cmd+P.

## Verification results

- `npm test` passes: 11 tests, 0 failures, using Node's built-in test runner with no dependencies and no network access.
- All five core chapters exceed 3,000 words; the full manual exceeds 12,000 words.
- Every local Markdown and HTML link resolves on disk.
- HTTP smoke test with `python3 -m http.server` returned `200` for the site hub, all six site pages, all three printables, the stylesheet, and a sample Markdown chapter.
- No `TODO`, `FIXME`, `TBD`, lorem ipsum, or unfinished markers in the content.
- No API keys, private keys, or personal data in the repository.
- No `.github/workflows` files.

## Known gaps

- This is education only. It does not provide diagnosis, treatment, dosing, legal, regulatory, or business advice.
- State CE requirements change; readers must confirm them with the official board. The manual deliberately does not hard-code any state's rules.
- Fact-checking is a human workflow. There is no automated medical claim checker, by design.
- External official sources (AVMA, AAHA, CDC, FDA, state boards, manufacturer labels) are named but not bundled or cached.
- Links to the full Markdown chapters from the site assume the repository root is the server root, as documented in the README.
- Print layouts are tuned for US Letter paper and current desktop browsers; small mobile screens and unusual paper sizes were not exhaustively tested.
- No PDF exports, accounts, analytics, or cloud features, by design.
