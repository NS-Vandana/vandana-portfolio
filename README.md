# Vandana N.S — Cinematic Portfolio (React + Vite + TypeScript + Tailwind + GSAP)

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # type-check + production build into dist/
    npm run preview

## Add your assets (public/assets/)
- hero.png, about.png, projects.png, contact.png, exit.png  — transparent character images, one per scene
- bg-mobile.jpg is included (cleaned). Replace it with a sharper 16:9 background when you have one.
- cv/ already holds your four CV PDFs.

## Where to edit
- src/data.ts — ALL text: links, roles, projects, skills, impact numbers, experience, certifications.
- src/components/ui/orbiting-skills.tsx — adapted from 21st.dev "Orbiting Skills".
- src/components/ui/profile-card.tsx — adapted from 21st.dev "ProfileCard" (3D tilt, sliding glass panel).
- src/components/Stage.tsx — background, constellation canvas, character scenes, hero walk-in.
- src/components/Preloader.tsx — letter-by-letter intro (waits for hero.png, 5 s timeout fallback).

## Swap the hero walk-in for a real video
In Stage.tsx replace the hero <img id="heroImg"> with a muted, playsInline <video poster="assets/hero.png"> and remove
the gsap walk-in timeline. Keep the poster as the reduced-motion / failure fallback.

## Notes
- prefers-reduced-motion: no walk-in, no constellation, no orbit motion, no reveals.
- GSAP animations/ScrollTriggers are created inside gsap.context and reverted on unmount.
- Phone number and visa line from the CVs are intentionally not on the page.
- Deploy: `npm run build`, then upload dist/ (Vercel, Netlify, GitHub Pages).

## Deploy (Vercel — recommended)
1. Push this folder to a GitHub repo.
2. vercel.com → Add New → Project → import the repo (Vite is auto-detected; build `npm run build`, output `dist`).
3. Project → Settings → Environment Variables → add `ANTHROPIC_API_KEY` (enables the "Ask about Vandana" AI answers).
   Without it the assistant still works from the CV data on the page (offline keyword answers).
4. After the first deploy, edit the og:image URL in index.html to your full site URL and redeploy.
5. Put the live link on LinkedIn, GitHub and every CV.
Keep CONTEXT in api/ask.js in sync with src/data.ts when you change your CV facts.

## Proof of work you still need to add (real assets only)
- Anonymised Power BI dashboard screenshots → public/assets/shots/ and render them in the Work cards.
- A short demo GIF/video of the RAG chatbot, and any real outcome numbers for it.

## Intro behaviour
The preloader shows once per browser session and has a Skip button.

## Hero walk-in video
- public/video/hero-walk.webm is the keyed (transparent) clip made from the generated green-screen walk; the page plays it once and holds the last frame.
- Chrome / Edge / Firefox on desktop play the video. Safari, iPhone/iPad, phones, reduced-motion users and any playback failure automatically get the image slide-in instead (assets/hero.png).
- To replace the clip: key it with
  ffmpeg -i in.mp4 -vf "chromakey=color=0x0FB347:similarity=0.10:blend=0.04,despill=type=green:mix=0.5:expand=0,format=yuva420p" -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 34 -an public/video/hero-walk.webm
  (use your own green hex from the first frame; mask any corner watermark with drawbox before the chromakey).

## GitHub sync (auto-updating projects)
- In Projects, a "Live from GitHub" block lists your public repos that carry the topic `portfolio` (set in src/data.ts -> github.topic).
- To feature a repo: open it on GitHub -> About (gear icon) -> add the topic `portfolio`, and fill in the description and website (shown as "Live demo"). It appears on the site within ~15 minutes, no redeploy.
- Repos with a full case-study card are skipped (github.curated); hide any repo with github.hide.
- Preview how every repo would look: add ?gh=all to the page URL.
- On Vercel, api/repos.js serves the data (cached ~15 min). Optional env vars: GITHUB_USER, GITHUB_TOKEN (read-only, raises rate limits).
- Private repos and forks never appear.
