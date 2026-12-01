# CLAUDE.md

## State management rules (strict)

- Track all task progress in `PROGRESS.md` (keep it strictly under 80 lines).

- **Pause / Save Rule:** Whenever the user says "pause", "save", or before you finish any major step, update `PROGRESS.md` with:
  - `## Goal` (1-sentence objective)
  - `## Completed` (bullet list of finished & verified work)
  - `## Active Files` (only the files currently being edited)
  - `## Next Exact Step` (1 immediate action to take on resume)

- **Resume Rule:** When starting a new session or when the user says "continue", read ONLY `PROGRESS.md` and the files listed under `## Active Files`. Do NOT scan the entire codebase or re-read old chat history.
