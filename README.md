# Space Shadows v2.0.1

Play: https://crmry.github.io/space-shadows/

- Exactly three choices. First/second/third attempt: 3/2/1 stars; each wrong guess costs one heart. Five first-attempt correct answers in a row replenish one heart (maximum five).
- Start each run with one free text hint. One hint per question. Buy one hint for five stars; maximum three in inventory. Leaderboards rank remaining stars, then discoveries, then best streak. No timer.
- Adventure mode: restore five hearts on depletion and continue. Challenge mode: zero hearts ends the run. Scores and discovery collections are saved locally in the browser; no global backend.
- Photo deck: 12 individually matched NASA images, referenced from NASA servers (not locally bundled). Some are scientific false-color or processed mosaics. Photographs are dimmed/desaturated for guessing and restored on correct answers. The 500-discovery deck uses text questions where no photo has been verified; no schematic drawings are shown. A failed photo load switches to a readable text question. Legacy SVG files remain in the repository but are not used by v2.
- New v2 saved runs are independent of v1 progress. No repeat during a run; unanswered in-progress questions and answer states survive refresh. Previously collected v2 discoveries are retained by nickname.
- Source credits: CREDITS.md. The original catalog facts have not been individually revalidated; photo deck is an initial subset, not 500 verified photos. Offline app shell/text deck available after caching; NASA photos require connectivity.
- Deploy main / root in GitHub Pages. No build step. Run `node test.js` for automated rule checks.
