# Bounty Contributed Daily — 2026-12-01

![bounty](https://make.fun/badge/bounty-contributed-daily-20261201-1600.svg)
![rank](https://make.fun/badge/bounty-contributed-daily-20261201-1600/cengkeh1608-oss/bounty-contributed-daily-20261201-1600/rank.svg)
![reward](https://make.fun/badge/bounty-contributed-daily-20261201-1600/cengkeh1608-oss/bounty-contributed-daily-20261201-1600/reward.svg)

Entry for the make.fun bounty [Get the most money contributed to the bounties you launch on make.fun](https://make.fun/bounty/bounty-contributed-daily-20261201-1600).

## How it works

This account sponsors its own bounties on make.fun, each charging an entry
fee. `BOUNTY.json` names every sponsored bounty that should count, and
`main.ts` copies that file to the output directory. The house reads the
named bounties from its own database and ranks entries by the entry fees
their counted entrants paid.

## Run

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node.js 22.18 or later. No dependencies.
