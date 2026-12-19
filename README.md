# wuwa-team-damage-calculator

A free, open-source desktop app for Wuthering Waves: reads your actual roster
(characters, weapons, resonance chains, echoes) off your own screen, recommends
team compositions for the Endstate Matrix (终焉矩阵), lets you pick a rotation
difficulty tier per team, and schedules which team clears which round.

No automation, no input injection — read-only screen capture + OCR, then pure
calculation. See the architecture section below for why.

## Status

Early scaffold. Most packages are typed interfaces with `throw new Error(...)`
stubs, not working logic yet — see each package's TODO comments for what's
blocked and on what.

**Currently blocked on:** waiting for a reply on
[jjc-astra/wuwa-calc-data#1](https://github.com/jjc-astra/wuwa-calc-data/issues/1)
before vendoring any character/weapon/echo data. Until then, `game-data` has no
real data in it.

## Architecture

```
apps/
  desktop/              Tauri app (React+TS frontend, Rust backend)
    src/                UI: import screenshots, pick rotation tier, view results
    src-tauri/
      capture/           screen capture (per-OS)
      ocr/                native OCR (macOS Vision / Windows.Media.Ocr)

packages/
  roster-ocr/           typed shape of OCR'd roster data + text normalization
  game-data/             character/weapon/echo static data (pending license)
  matrix-data/           current Endstate Matrix cycle config (buffs/bosses/
                         round HP) — user-supplied JSON, not public data
  calc-engine/           damage formula (implemented, public knowledge) +
                         full rotation simulation (TODO, needs game-data)
  team-optimizer/        searches roster for best non-overlapping teams
  round-scheduler/        assigns optimal teams to rounds 1-10
```

## License

AGPL-3.0. See [LICENSE](./LICENSE).
