# PROGRESS.md

## Goal
Finish `GuardrailsSuiteCard.tsx`, mobile-only (<768px) layout fixes, and `Stage.tsx` Sign-Off Namaste clip playback without altering desktop view, then run `npm run build`.

## Completed
- Desktop layout (>=768px) verified clean and must remain 100% untouched.
- Located mobile video-enable logic in `src/components/Stage.tsx` (or `src/Stage.tsx`).
- Verified all 5 public repos under `https://github.com/NS-Vandana/<repo>`: `agent-boundary-gate`, `sql-shield`, `n8n-audit-lint`, `prompt-diff-eval`, `agent-cost-breaker` (plus local/upcoming runtime engines: `ambiguity-gate`, `drip-guard`, `undo-graph`, `chrono-state`).

## Active Files
- src/components/GuardrailsSuiteCard.tsx
- src/components/Stage.tsx
- src/App.tsx
- api/ask.js

## Next Exact Step
1. NEVER run WebSearch/WebFetch. Create/finish `src/components/GuardrailsSuiteCard.tsx` using the verified details for the 5 public CI/CD guardrails + 4 runtime safety engines, render `<GuardrailsSuiteCard />` in the Projects section, and add them to `api/ask.js`.
2. Apply strictly mobile-only (`@media (max-width: 767px)` / `max-md:`) fixes?do NOT alter desktop (>=768px) CSS:
   - Reserve a top portrait stage above cards (`padding-top: 36vh` or top portrait framing) so `About`, `Projects`, `Contact`, and `Sign-off` cards never bury the avatar's face.
   - Offset the avatar downward/right in `Landing` and `Hero` (`ABOUT ME`) on `<768px` so she never overlaps the 3 metric pills or `"HI, I'M VANDANA N.S"`.
   - Use `clamp(1.45rem, 6vw, 2.4rem)` in `04 / ACHIEVEMENTS` so `250,000` never clips.
   - Compact `"Ask about Vandana"` on `<768px`.
3. In `Stage.tsx`, fix mobile video playback (`muted`, `playsInline`, `autoPlay`, `preload="auto"`, one-time `touchstart` play unlock, lower `IntersectionObserver` threshold `0.15` on `<768px`) and position the `07 / SIGN-OFF` Namaste bow clip/poster above the CV card on mobile.
4. Run `npm run build` with 0 errors.
