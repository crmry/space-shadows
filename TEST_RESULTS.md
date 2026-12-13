# v2.1 verification

Executed updated engine with deterministic RNG: PASS. 12 photo-backed entries, 20 complete cycles (240 discoveries), three unique valid choices per question, no repeats, failed-photo skip without charge, all-photo-failure handling, five-star hint cost, cap and heart replenishment. JavaScript syntax checked. Removed mixed-deck UI and text question fallback. Real browser image loading, service worker behavior and device accessibility remain to be tested; remote photos may be temporarily unavailable. Legacy score migration is implemented but not tested in a real browser.

## v2.1.1 startup and controls

PASS: exact embedded HTML JavaScript executed with simulated DOM and image loader; startup before/after DOMContentLoaded, invalid saved-state recovery, Adventure/Challenge, three choices locked until image load, correct-answer trivia, next question, failed-photo skip, Home/Leaderboard/Collection. JavaScript syntax passed. Actual Android Brave rendering and image loading not verified. Mixed cache mismatch suspected, not confirmed.
