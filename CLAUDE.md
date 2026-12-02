# My Small World: project notes for Claude

A premium learning and play web app (installable PWA) for the owner's young child (preschool age). Live at https://jokolicious.github.io/my-small-world/ (GitHub Pages serves `main`).

## Working rules
- Develop on branch `stage-1`; test; then fast-forward `main` and push both (Pages deploys `main`).
- Plain HTML/CSS/ES modules, no build step. Test with `python3 -m http.server 8123` plus Playwright at a 400x860 phone viewport, clicking through screens and checking for page errors and screenshots.
- Bump `VERSION` in `sw.js` and add new JS files to its `FILES` list on every release.
- Never put the child's real name or other personal details in the repo; the name is set in the app (Grown-ups > Settings) and stays on the device.
- Licences: only use assets that are free for app use (MIT, CC0, our own drawings). No copyrighted characters (e.g. no Paw Patrol).

## Current app (live)
- `js/app.js` welcome + home, `js/classes.js` + `js/lessons.js` Class (7 classes, 193 lessons, Look/Listen/Try), `js/play.js` + `js/play2.js` Play islands (8 worlds), `js/book.js` page-turn book, `js/treasure.js` rewards, `js/me.js` buddy dress-up, `js/parent.js` grown-ups area, `js/sound.js` voice (recordings first, then phone TTS; Malay/Arabic voices when available), `js/quiz.js` question engine, `js/trace.js` tracing.
- Known issue to fix everywhere: speech can be cut off because screens advance on timers; narration must finish before moving on (the drafts show the fix: `say()` resolves on utterance end).

## Agreed direction (see the plan doc)
Plan doc "My Small World: Premium Story Plan": https://claude.ai/artifact/W2NLKoPwAHza3zReFPSAdK (read it with the Claude Docs tools).
- Play becomes **story episodes** (8 to 10 minutes, 5 to 8 scenes, a break halfway). Season 1 "The Missing Rainbow Stars", 8 episodes: 1 Welcome to Small World (meet everyone, storm scatters 7 stars), 2 Bea's First Day at Tadika (needed before the child starts school; date in the plan doc), 3 Dino's Big Birthday, 4 Octa's Lost Treasure (Ayah cameo), 5 Pup Squad Farm Rescue, 6 Bolt's Moon Rocket, 7 The Big Rainy Day, 8 The Rainbow Festival.
- Cast: **Nenek** (owl, narrator; only ever called Nenek), **Ibu** (jellyfish, Mum's persona, teaches Class lessons), **Ayah** (shark, Dad's persona, strict but kind cameo), Dino, Pip (rescue pup), Octa (octopus), Bolt (robot), Bea (bunny). The child plays as **his own avatar**, called by name.
- He already knows all letters and phonics: refresh in passing, never drill; stretch into blending, adding, logic, coding, feelings. He loves music, puzzles, action, silly jokes.
- Two full story sets: **English (BI)** and **Bahasa Malaysia (BM)**, written natively; BM reading uses syllables (suku kata).
- Art: **hand-drawn vector puppet characters** (parts: blinking eyes, talking mouth, waving arms, swaying tails) in one illustrated world. The Fluent 3D emoji draft was rejected as awkward. Reference: `drafts/episode1-vector-draft.html` (latest direction, awaiting the owner's feedback); `drafts/episode1-draft.html` is the rejected 3D version.

## Next steps
1. Get the owner's feedback on the vector draft; adjust the art style.
2. Phase B: build the story engine (scenes, narration that waits, choices, adaptive difficulty, book pages, progress) and the full Episode 1 in BI and BM, inside the app.
3. Episode 2 (tadika) before the school start date in the plan doc, then the rest of the season; then redo the dress-up studio and Class visuals in the vector style, merge repeated games into a Practice corner, add Robot Coding.
