# AI for Veterinary Technicians and Assistants

A warm, plain-English beginner manual for veterinary technicians and assistants who are piecing together continuing education, client handouts, inventory notes, and scheduling between appointments.

Built and maintained by **Asdale Dynamics, LLC**.

> **Education only.** This manual teaches workflow and communication habits. It does not provide diagnosis, treatment, or dosing advice, and it does not replace your veterinarian, your practice manager, your state veterinary board, or your clinic's written protocols. Every medical fact that leaves your hands should be verified with your veterinarian and an official source.

## Why this exists

Veterinary technicians and assistants often learn their non-clinical work the same way they learn everything else: on the job, in the gaps, from whoever is free for two minutes. Continuing education gets tracked on a sticky note. Client handouts get rewritten from memory. Inventory gets counted when something runs out. Scheduling gets handled between rooms.

AI can help with the drafting, organizing, and remembering. It cannot be the authority. This manual keeps that line bright: use AI for structure and plain language, then verify facts with your veterinarian and official sources.

## What is inside

| Path | What it is |
| --- | --- |
| `docs/01-getting-started.md` | How to use the manual, the four jobs, and the verify-first rule |
| `docs/02-client-education.md` | Plain-English handout workflow, prompt patterns, and review steps |
| `docs/03-ce-logs.md` | Build a study plan and a defensible continuing-education log |
| `docs/04-inventory-scheduling.md` | Par levels, count sheets, and five-minute scheduling routines |
| `docs/05-privacy-verification.md` | De-identification, privacy checklists, and fact-checking |
| `docs/06-printables.md` | How to use the CE tracker, handout template, and privacy checklist |
| `site/index.html` | Static companion site with quick-reference pages |
| `site/printables/` | Printable CE tracker, handout template, and privacy checklist |
| `test/content.test.js` | Offline checks for word counts, links, required sections, and print assets |

## Usage

Run the automated checks. They use only Node's built-in test runner, so they work offline with no install step:

```bash
npm test
```

Serve the static site from the repository root:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/site/> in your browser. If port 8000 is busy, use another port:

```bash
python3 -m http.server 8001
```

Open the printable pages directly from the site or from these files:

- `site/printables/ce-tracker.html`
- `site/printables/handout-template.html`
- `site/printables/privacy-checklist.html`

Print them from your browser (Ctrl+P or Cmd+P). The print styles hide navigation so the page fits cleanly on paper.

## How to use the manual in real life

1. Read `docs/01-getting-started.md` first. It takes about fifteen minutes and sets up the rest.
2. Pick one job to improve this week: CE logging, client handouts, inventory, or scheduling.
3. Use the matching chapter and the printable that goes with it.
4. Keep client and patient details out of AI tools. Use the privacy checklist before every prompt.
5. Verify every medical or regulatory statement with your veterinarian, your practice manager, or an official source.

## What AI is good for here

- Turning your own notes into a first draft.
- Rewriting clinic-approved text at a lower reading level.
- Building a study calendar around a renewal date.
- Turning a count sheet into a reorder list.
- Drafting a shift handoff from facts you supply.
- Quizzing you on material you already have.

## What AI is not good for here

- Diagnosing a patient.
- Choosing a treatment or a dose.
- Interpreting a lab result.
- Confirming what your state board requires.
- Handling identifiable client or patient information.
- Replacing a veterinarian's review of a handout.

## Privacy in one sentence

If a prompt would identify a client, a patient, or a coworker, rewrite it before you paste it, or do not paste it at all.

The full checklist is in `docs/05-privacy-verification.md` and `site/printables/privacy-checklist.html`.

## Design choices

- **Local-first.** Everything is plain Markdown, HTML, and CSS. No accounts, no tracking, no network calls.
- **Tested.** `npm test` checks content length, local links, required sections, print styles, and the license line.
- **Small scope.** Four workflows, three printables, and one verification habit, done properly.
- **Warm and plain.** Short sentences, real examples, no jargon without a translation.

## Contributing and reuse

This is a small, self-contained teaching project. If you adapt it for your clinic, keep the education-only boundary and the verification steps. Do not add real client data, credentials, or private schedules to any file.

## License

MIT. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.
