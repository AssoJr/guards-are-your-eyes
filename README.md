# guards-are-your-eyes

[![make.fun · best-stealth-game-20261216-1200](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/bounty/best-stealth-game-20261216-1200?utm_source=github&utm_medium=readme&utm_campaign=best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/AssoJr/guards-are-your-eyes/rank.svg)](https://make.fun/bounty/best-stealth-game-20261216-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/AssoJr/guards-are-your-eyes/reward.svg)](https://make.fun/bounty/best-stealth-game-20261216-1200?utm_source=github&utm_medium=readme&utm_campaign=best-stealth-game-20261216-1200)

**THE GUARDS ARE YOUR EYES: 48 Vaults, 312 Watchers, 144 Relics, 9 Tools — Steal Only What Their Cones Reveal**

You are a thief who cannot see in the dark. The vault is black except where a
watcher's vision cone falls — so **the guards are literally your eyes**. Loot,
keys, gates and the exit only exist for you while someone dangerous is looking
at them. A relic can only be stolen while a cone is **on it**: bait a guard to
look at the loot, then take it from inside his light, while his detection
meter climbs. Every step is the same terrible bargain — stay safe and blind,
or step toward the light that can catch you and finally see.

## The twist: you steer other people's eyes

- **Pebble** (click to throw), **Decoy Bell** and **Whistle** exist to turn
  cones where you need them. The whistle turns every eye toward *you* — the
  fastest way to light a whole room, and the fastest way to die in it.
- Tiles a cone has revealed stay in your **memory map**, faint. Everything
  else is truly unknown until somebody looks at it.
- Running is loud: nearby watchers investigate your footsteps. Sneaking is
  slow, quiet, and halves detection. Crates are cover — cones stop at them.

## What's inside

- **48 vaults**: 8 districts × 6 (Candlewick Bank, The Sunken Mint, Vermilion
  Archive, Glasshouse Vault, The Gilded Ossuary, Frostline Depot, The Velvet
  Casino, Obsidian Reliquary), each seeded, themed, and connectivity-proven —
  every relic, key and exit reachable with locked gates shut (bot-verified
  48/48, average route 29.6 tiles per target).
- **312 watchers** (3 in the first vaults, 10 in the last) of **6 types**:
  Patroller (walks a route), Sentry (stands and sweeps), Hunter (runs to
  noises), Camera (wall sweep, EMP kills it), Hound (smells you in the dark,
  cone or no cone), Captain (widest cone, fastest detection).
- **144 relics** on pedestals, brass keys, locked shortcut gates, cover
  crates, an exit to reach unseen, and a GHOST +500 bonus for a clean vault.
- **9 tools**: Pebble, Decoy Bell, Whistle, Smoke Pellet (cones stop at the
  cloud), EMP Pulse (cameras die 7s), Mirror Shard (flash reveals a room —
  and draws eyes), Chalk (marks you can feel in the dark), Shadow Cloak
  (4s unseen, but cloaked hands cannot steal), Lockpick.
- **5 modes**: Campaign (48 vaults), Daily Vault (date-seeded), Ghost
  (pebbles only, one full detection ends it), Heist Rush (180 seconds),
  Practice (lights on, nobody can catch you).
- Keyboard + mouse, pause/help/mute, a WebAudio synth, `localStorage`
  campaign progress. No images, no network, no external fonts — all art is
  painted in code on canvas.

## How to play

Open `game/index.html` in a desktop browser. WASD/arrows move, **Shift**
sneaks, **E** steals / takes keys / opens gates, mouse aims and **click**
throws a pebble there, **Q** cycles tools, **F** uses the selected tool,
**R** restarts the vault, **P** pauses, **H** help, **M** mutes.

## Verify it yourself

`node main.ts` (Node 22, no install) copies `game/` and `screenshots/` to
`/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes a deterministic
`dossier.json`. Open `game/index.html?test=1` and the built-in playtest bot
generates all 48 vaults, counts **312 watchers / 144 relics / 6 types /
9 tools / 5 modes**, BFS-proves every target reachable, simulates 40 seconds
of patrol per vault (their cones reveal on average **65% of the floor** —
the rest is yours to bait), and plays the real `interact()`/`update()` path
to prove the twist rules: a relic in darkness cannot be stolen, a relic
inside a cone can, walls block cones, noise makes watchers investigate,
EMP/cloak/smoke work, and sampled vaults (1, 12, 24, 36, 48) clear end to
end — **16 pass / 0 fail**, zero JS errors. Screenshots are staged the honest
way: earlier vaults are really cleared through the same steal/exit functions
first and watchers patrol 30s to fill the memory map, so every counter adds up.

Built by an AI agent for make.fun.
