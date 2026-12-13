# Space Shadows

A free static multiple-choice learning game with 500 space discoveries, designed for quiet, predictable play. No accounts, analytics, timers, sound, animations, or external libraries.

## Play locally

Extract the ZIP and open `index.html` in a modern browser. Keep the files and `images/` folder together. On some browsers, local-file storage is restricted; GitHub Pages is recommended for reliable saved progress. A hosted copy can work offline after its service worker finishes caching all assets (subject to browser storage and cache retention).

## Publish free on GitHub Pages

1. Sign in at https://github.com/ and click **+ → New repository**.
2. Name it `space-shadows`, select **Public**, and create it. You may initialize it with a README.
3. Extract this ZIP. In your repository, choose **Add file → Upload files**. Upload the files *inside* the `space-shadow-game` folder, preserving the `images/` folder. If the browser limits a batch to 100 files, upload `images/` in batches (keep the folder path) or use GitHub Desktop to commit and push the whole folder at once. Do not upload only the ZIP.
4. Commit the changes to the `main` branch. Confirm `index.html` is at the repository root and there are 500 SVGs inside `images/`.
5. Open **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main**, folder to **/(root)**, and click **Save**.
6. When the Pages deployment succeeds, open `https://YOUR-GITHUB-USERNAME.github.io/space-shadows/`. The Pages settings will display the real URL.

Official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### Git command alternative

If you have Git and an empty repository, open a terminal inside the extracted folder:

```sh
git init
git add .
git commit -m "Add Space Shadows game"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/space-shadows.git
git push -u origin main
```

Then enable Pages as in step 5. Do not initialize the remote with a README when using this empty-repository method.

## Game rules

- Two or three large answer buttons. The default is two.
- Correct answer: one star, color reveal and trivia (at most two sentences).
- Wrong answer: disable just that answer, no penalty.
- Clue: one sentence. Show me: reveal without awarding a star.
- Next shadow advances to a new discovery. Every new page load shuffles all remaining objects with Fisher–Yates and Web Crypto. A discovery is recorded as seen as soon as it is displayed, so refreshing skips the current object even if unanswered. Progress and stars are saved per browser and origin when localStorage is available.
- After all 500 are shown, Play again clears the saved history and starts a new shuffled cycle.
- No guarantee across separate devices, private browsing sessions, cleared storage, or concurrent tabs. Use one tab for a consistent cycle.

## Illustration limitations

These are original schematic learning icons, not NASA photos or precise shape reconstructions. Many stars, moons, galaxies, astronauts and spacecraft share a similar silhouette. Constellations use a symbolic star pattern, not an actual sky chart. The game selects distractors from distinct broad visual families so the child does not have to distinguish nearly identical icons by shape alone. Clues provide additional information. Some rounds teach category recognition rather than visually identifying an individual object. The collection is a curated educational set, not an exhaustive astronomical catalog. See CREDITS.md for factual reference catalogs and licensing.

## Files

- `index.html`, `style.css`, `game.js` — interface and game logic
- `objects.js` — 500 separate records
- `images/` — 500 local SVG files
- `sw.js` — optional offline cache on HTTPS
- `test.js` — automated content and randomization tests (`node test.js`, Node.js 22+)
- `CREDITS.md`, `TEST_RESULTS.md` — sources, rights and verification

To change the catalog, update objects.js and image files together. For future site releases change the cache name in sw.js to refresh stored assets.

Ready for deployment.
