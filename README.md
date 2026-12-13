# Space Shadows v2.1.1 — real photos only

Play: https://crmry.github.io/space-shadows/

- The active catalog contains 12 NASA-photo-backed objects. The 488 unillustrated entries, the mixed text deck and all drawing-based questions have been removed from gameplay. Old SVG assets remain in repository history and the legacy folder, but are not used. Photos display in color for visual recognition; some astronomical imagery is scientifically processed or false color.
- Every question has exactly three choices. Answers and hint purchases stay disabled until the photograph loads. Failed or stalled image downloads skip the question with no new heart, star or hint charge; no text-question substitution. Runs with skipped photos are not ranked.
- First/second/third attempt: 3/2/1 stars. Wrong answer: lose one heart. Five consecutive first-try correct answers restore one heart (max five). Start with one free text hint. Buy one for five stars; max three stored, one per question.
- Adventure: restore five hearts on depletion. Challenge: zero hearts ends the run. Leaderboard ranks unspent stars; local to this browser. Discovery collection and saved photo runs remain available; old mixed-deck runs are archived locally and their leaderboard scores excluded.
- Photos are hosted by NASA, so connectivity is needed for image loading. No timer for guesses. No animations, sounds or flashing. Trivia is limited to two sentences.
- Sources: CREDITS.md. Run `node test.js` for rule checks. GitHub Pages: main / root.

- Published index.html embeds game code, catalog and styles to prevent mixed asset versions. Legacy service workers are retired. Separate JS/CSS files are retained for maintenance; update the embedded page whenever they change. Local saved data remains intact.
