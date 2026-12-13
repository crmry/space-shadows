# v2 verification

Executed the same game-rule engine with a deterministic test RNG before commit: PASS. 10 full 500-object cycles and 10 photo-deck cycles; no repeats; three distinct choices each; star scoring; hint use once per question; three-token cap; star spending; duplicate wrong-answer guard; five-first-try heart restore; Adventure recharge; Challenge end. Browser interaction and offline caching have not been tested in an actual browser. Existing v1 tests were replaced with v2 tests. Photo source pages and displayed image URLs were inspected; photo availability in an actual browser is not guaranteed.

## v2.0.1 hint pricing

Updated game engine executed: PASS for initial free hint, one hint per round, rejected purchases at 0–4 stars, exact five-star deduction, inventory cap, and scoring preservation.
