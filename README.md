# พิมพ์ผิดชีวิตเปลี่ยน (pim-pid)

A silly touch-typing course in Thai (Kedmanee) and English (QWERTY). Je Jik is a hen with no fingers, so she borrows yours. Type well and her life gets better; type badly and the goose collects his debt.

- 9 episodes, each adding a group of keys, each with three endings based on accuracy (95% / 85%)
- Typos fall into the scene and stay there
- Correct keys play a tune, so a steady rhythm is something you can hear
- Finger performance reviews, plus a drill built from the keys you miss
- Replays draw fresh lines from a pool, favouring the keys you miss, and add a short repair line
- Labels fade off the on-screen keys as you learn them
- Runs from the keyboard: F+J to start, Enter to go on, R to replay, T for the drill
- A result card to save and post, drawn in the browser
- A short news story every day, the same for everyone, that earns one egg for the tray (one missed day is forgiven)
- A 30-day speed and accuracy chart, and a map of the keys you know
- Two specials of three chapters each: the hen learns to code (every symbol on QWERTY) and visits a government office (Thai digits, marks and rare consonants)
- Challenge links: a friend types the same lines against your real speed. The score sits in the URL, with no server
- Progress can be saved to a file and restored on another machine
- Egg Drop, an arcade mode that only uses keys you have reached
- Reads physical key positions, so there is no need to switch the OS keyboard language

The whole cast is typography: every character is the first letter of its own name (ก is the hen, ห the goose, ฟ is fire; English lessons use h, g and F). It is drawn as live SVG text in `scenes.js`, with faces placed from measured glyph boxes.

No build step: open `index.html`. Progress stays in `localStorage`. Lessons live in `content.js`, daily stories in `daily.js` and the specials in `specials.js`; after editing them run `node check-content.mjs`, which fails if a line needs a key that has not been taught yet.
