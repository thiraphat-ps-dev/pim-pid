# พิมพ์ผิดชีวิตเปลี่ยน (pim-pid)

A silly touch-typing course in Thai (Kedmanee) and English (QWERTY). Je Jik is a hen with no fingers, so she borrows yours. Type well and her life gets better; type badly and the goose collects his debt.

- A warm-up that starts with two keys, then season 1: 9 episodes that teach the keys, cut into short parts you can leave and come back to
- A helper, on for beginners: unused keys are dimmed and the next key always lights up. Any line can be skipped
- Each episode adds a group of keys and has three endings based on accuracy (95% / 85%)
- Typos fall into the scene and stay there
- Correct keys play a tune, so a steady rhythm is something you can hear
- Finger performance reviews, plus a drill built from the keys you miss
- Replays draw fresh lines from a pool, favouring the keys you miss, and add a short repair line
- Labels fade off the on-screen keys as you learn them
- Runs from the keyboard: F+J to start, Enter to go on, R to replay, T for the drill
- **Key by key.** Before each episode, its new keys are taught two at a time: see the reach, press it home and back, swap, mix with older keys, type words, then an exam graded on those keys alone. A failed exam repeats only the keys that went wrong. Every character on both boards has a lesson, rare Thai ones included, and any key can be opened from the map on the front page (`keys.js`)
- Episodes 10 to 18 train one skill each: common words, row jumps, little fingers, one hand at a time, clusters, tones, numbers, Shift, and a blackout with no labels on the board (`more.js`)
- **Dance floor.** Finish the word, then hit Space as the ball reaches the gate on the fourth beat: PERFECT, GREAT, COOL, BAD or MISS. Three original songs (mor lam, disco, cha-cha) are played live with Web Audio, words follow your own speed, and the goose dances against you (`dance.js`)
- Season 2: six longer stories (a live stream with two viewers, a ghost next door, the moon). The best ending needs your own recent speed too
- Your own text: paste anything and it becomes a level. It stays in the browser and is left out of backup files
- A result card to save and post, drawn in the browser
- A short news story every day, the same for everyone, that earns one egg for the tray (one missed day is forgiven)
- A 30-day speed and accuracy chart, and a map of the keys you know
- Two specials of three chapters each: the hen learns to code (every symbol on QWERTY) and visits a government office (Thai digits, marks and rare consonants)
- Challenge links: a friend types the same lines against your real speed. The score sits in the URL, with no server
- Progress can be saved to a file and restored on another machine
- Three arcade games: Egg Drop, Goose Chase (every letter is a step away from the debt collector) and Arguing with Granny (answer before she finishes)
- **Chat slips.** Type the hen's messages to the boss, granny or the goose. Nothing blocks a wrong key: what you type is what they read, and they answer that. 72 slips are hidden across Thai and English, each one a real word (`chat.js`, `chatplay.js`).
- Reads physical key positions, so there is no need to switch the OS keyboard language

The whole cast is typography: every character is the first letter of its own name (ก is the hen, ห the goose, ฟ is fire; English lessons use h, g and F). Scenes are SVG in `scenes.js`. `rubber.js` traces each letter once into points and bends them every frame, so the cast can stretch, squash, droop and panic; each role has its own mood. With reduced motion switched on, everyone stands still.

No build step: open `index.html`. Progress stays in `localStorage`. Lessons live in `content.js`, daily stories in `daily.js`, episodes 10 to 18 in `more.js`, season 2 in `season2.js`, the specials in `specials.js`, the warm-up and helper in `start.js` and the newer games in `games.js`; after editing them run `node check-content.mjs`, which fails if a line needs a key that has not been taught yet.
