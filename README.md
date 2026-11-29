# nisi – Το νησί του Τσαλαπετεινού

A Greek/English learning app (PWA) for 6-year-olds in the first grade: reading, writing and maths,
following the Greek school books and workbooks, with a recorded natural voice.

Live: https://medlinkint-hub.github.io/nisi/ (GitHub Pages serves the `main` branch).

> Εφαρμογή μάθησης για την Α΄ Δημοτικού: Γλώσσα και Μαθηματικά με τη σειρά των σχολικών βιβλίων,
> με φυσική ηχογραφημένη φωνή. Δουλεύουμε στο `book-chapters` και ανεβαίνει online με `tools/deploy.sh`.

## Files

| Path | What it is |
|---|---|
| `index.html` | The page: screens and their markup. Loads the files below. |
| `css/app.css` | All styles (palette, tiles, road, games). |
| `js/app.js` | The app: games (`ROUNDS`), books (`LLESSONS`, `UNITS`), workbooks and tests (`WB`), the road (`pathL`/`pathM`), voice, progress (`S`). |
| `js/write.js` | Writing and spelling games: `ductus` (write a letter with the right strokes, start point and direction, on the notebook lines; stroke data in `GSTK`), `lines3` (where a letter sits on the lines), `dictx` (dictation with a keyboard, letter-by-letter corrections), `pairs2` (hard pairs ο/ω, ε/αι, ι/η/υ/ει/οι and look-alike letters, weighted by the child's own mix-ups). Loaded after `app.js`. |
| `js/voxt.js` | The recorded-voice table `VOXT[lang][normalised text] = clip hash`. Edited by `tools/voice`, not by hand. |
| `voice/el`, `voice/en` | The recorded clips (`<hash>.mp3`). |
| `img/w` | Word pictures, source drawings (SVG, `*.v2.svg` is the current style; `v1` kept). |
| `img/w3` | The same word pictures as sharp 384 px webp, made from the v2 SVGs (iOS draws SVG filters blurry). The app shows these. |
| `img/e` | 3D emoji pictures (webp). |
| `img/m` | Mascot poses and the night-sky background. |
| `fonts/` | Self-hosted fonts: M PLUS Rounded 1c as family `Nisi` (full Greek, crisp bold) and Noto Sans Arabic. No Google Fonts. |
| `sw.js` | Service worker: offline cache. Page, css and js are network-first; voice and pictures are cached for good. |
| `tests/` | Automated browser tests (see below). |
| `tools/` | Version bump, deploy, and the voice-recording tools. |

How the app is organised for the child: **Home** (one big "Carry on" button) → **the road** of each
subject (units → lessons) → each lesson's **steps**: learn (book) → practise (workbook) → write
(writing book) → test. The old screens (books, workbooks, tests, games) stay in **Learn → Library**
and **Play**. Parents set the unit the child is doing at school and can open all steps.

## Tests

Needs Node and Playwright with Chromium (`npm i -D playwright && npx playwright install chromium`).

```
tests/run-all.sh          # everything, Greek and English (about an hour)
tests/run-all.sh quick    # Greek games, road, voice and layout only
node tests/road.test.js en   # one test
```

| Test | Checks |
|---|---|
| `games.test.js [el\|en]` | Plays every game, every workbook lesson and every book chapter. |
| `road.test.js [el\|en]` | Opens every step of both roads, plays questions, checks "back" returns to the steps. |
| `voice.test.js [el\|en]` | Every phrase spoken along the roads has a recorded natural voice. |
| `layout.test.js` | On a 320 px phone nothing sticks out of the screen. |
| `keypad.test.js` | In write mode the keypad never hides pictures or answers that are not written on the buttons. |

Two games cannot be played by the robot (drawing lines, the drag-and-drop mix); they are not counted
as failures. Run the tests one after the other: in parallel they slow each other down and time out.

## Publishing

```
git checkout book-chapters        # all work happens here
tools/bump-version.sh 53          # new version number (page, css/js links, service worker)
git commit -am "v53: …"
tools/deploy.sh                   # runs all tests; publishes only if everything passes
```

## Recording new phrases (natural voice)

1. Put the phrases in a text file, one per line, and run `python3 tools/voice/plan.py el phrases.txt`.
   It prints the batch number and the text to record.
2. Record that text in one take (we use the "Sulafat" voice, Gemini/Google TTS, read like a warm
   primary-school teacher, a one-second pause between lines) and save it as
   `tools/voice/work/g/<lang>-<batch>.wav`.
3. `python3 tools/voice/split.py el <batch>` cuts it into one clip per phrase (it reports odd cuts;
   `recut.py` fixes one by hand).
4. `python3 tools/voice/install.py el <batch>` normalises the loudness, copies the clips to `voice/el/`
   and adds them to `js/voxt.js`.
5. `node tests/voice.test.js el` should then report no missing phrases.
