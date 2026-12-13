# v2.3 verification

PASS: 228 unique entries, image metadata, 4560 simulated question rounds, 20 cycles, same-category choices, score, hints, lives, skip behavior, embedded startup, answer click and fallback image handler. The Wikimedia hash implementation was compared against two actual observed file URL hashes. Catalog filenames/NOIRLab image IDs checked against named source collections; representative remote images retrieved, not every individual URL tested. No real Android network test. External images remain remote.

## v2.3.1

PASS: simulated embedded page startup, loaded photograph credit before guessing, original source and available license after correct answer, separation from trivia, reset of attribution on next question. No image catalog or gameplay changes. Actual Android rendering not tested.
