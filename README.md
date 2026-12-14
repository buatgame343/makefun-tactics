![competition](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)
![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/buatgame343/makefun-tactics/rank.svg)
![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/buatgame343/makefun-tactics/reward.svg)

# ARSIP LANGIT: Every Tile Fights Back — 5 Chapters, 6 Classes, 1 Page-Eating Boss

[make.fun bounty](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)

NILAI, the Eater of Pages, is devouring written history. Lead the six wardens
of the Sky Archive — knight, archer, mage, cleric, rider, bomber — through
five chapters of turn-based tactics where **terrain is a weapon**: ambush from
forest (+3 ATK, +2 DEF), snipe from hills (+1 range), stand on sky glyphs
(+2 ATK), wade ink rivers that slow you and douse burn, and never end a turn
on lava. Defenders counterattack, so every strike is a bargain.

## Systems

- **6 classes, 6 skills**: Shield Bash (stun), Arrow Volley (3×3 AoE),
  Sky Meteor (AoE + burn), Dawn Mend (heal), Charge (bonus after moving 3+),
  Archive Bomb (AoE + stun chance) — each on a 3-turn cooldown.
- **2 AP per warden**: move + strike, strike twice, or skill + reposition.
  Dijkstra movement over terrain costs; foes block, allies pass.
- **Counterattacks, status effects** (burn ticks, stun skips), damage
  previews on every target, floating damage numbers, combat log.
- **Enemy AI** that advances on the weakest reachable warden, prefers
  forest/hill/glyph cover, avoids lava — and a boss, NILAI (95 HP), whose
  Page Devour burns everyone around it.
- **5 chapters** with unlock progression (burned index → ink river → lava
  marginalia → fallen shelves → boss), gold spoils, and a **War Council shop**
  between chapters: permanent +HP / +ATK upgrades for the whole squad.
- **Undo**, optional **permadeath**, keyboard (arrows + Enter, Tab to cycle,
  E end turn, U undo) + mouse, WebAudio synth sound, progress in localStorage.
- One static `game/index.html`, fully offline, zero assets — every unit,
  tree, hill and lava crack is drawn in canvas code.

## Run

Open `game/index.html` in any browser. `node main.ts` rebuilds `dossier.json`
from `game/` + `screenshots/` via the vendored make.fun kit.

MIT licensed. An original game; all names, maps and code written for this bounty.
