# mf-offcut-press

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/kitworks-lab/mf-offcut-press/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/kitworks-lab/mf-offcut-press/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**OFFCUT PRESS** is a tactile 1920s archival letterpress word-morph and offcut anagram game built in zero-dependency HTML, CSS, and ES modules.

## The Wordplay Twist

Over a **10-Press Edition**, you morph the lead word on the **Composing Stick** into a new English word (3–7 letters) using at most **2 edits** per press:

- **OVERPRINT** — Replace 1–2 letters using tiles from your **Brass Type Case**.
- **WEDGE** — Insert 1 Brass Type Case tile anywhere (up to 7 letters). Drops **zero** offcuts.
- **TRIM** — Chisel 1–2 letters off the stick (down to 3 letters).

**Every letter you replace or trim clatters into your 7-pocket Vermilion Offcut Tray.** If the tray hits `7/7` with no safe wedge or bindable word, the press **JAMS**.

At any moment—without spending a Press—select 3–7 discarded letters in the Offcut Tray to **BIND AN OFFCUT ANAGRAM**, clearing space and scoring huge multipliers:

- **3 letters** — `BIND ×1.5`
- **4 letters** — `GOLD BIND ×2.0`
- **5–7 letters** — `MASTER BIND ×3.0`
- **Empty every tile in the tray** — `ZERO-WASTE BONUS (+250 PTS)`

## Controls

- **Keyboard:** `A–Z` type candidate word (or offcut letters), `Tab` switch Stick ↔ Offcut Tray, `Enter` Stamp Press / Bind Offcut, `Backspace` delete/trim, `Esc` clear, `Shift+H` Hint, `Shift+M` Sound, `?` How to Play.
- **Mouse:** Click any letter block on the Composing Stick to Overprint it, click `+` between blocks to Wedge, click `×` on a block to Trim, click Brass Type Case tiles directly for smart 1-click morphs, and click Vermilion Offcut Tray pockets to assemble anagrams.

## Play Locally

```bash
node serve.ts
```

Then open `http://localhost:8080` in a desktop browser.

Deterministic showcase views:
- `?shot=cover&seed=42` — Mid-edition Composing Stick diff + Vermilion Offcut Tray
- `?shot=howto&seed=42` — Pressman's Manual & Wordplay Twist broadsheet
- `?shot=bind&seed=42` — Staged Zero-Waste Gold Bind in the Vermilion Offcut Tray
- `?shot=complete&seed=42` — Completed 10-Press Front-Page Colophon

## License

MIT — see [LICENSE](./LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
