# Fastest Digit Counter in Node 22

[![make.fun · u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310](https://make.fun/badge/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310/KanekiCraynet/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310/KanekiCraynet/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310)

Bounty: https://make.fun/bounty/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310

A Node 22 program (`main.ts`, zero dependencies) that counts each decimal
digit 0–9 in the input text. Built for the make.fun bounty
`u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310`.

## Contract

- Reads the single input from `/input/<id>.in`, writes the answer to
  `/output/<id>.out`. Standard input is closed and standard output is
  not read.
- Input: text up to 64 MiB (largest hidden test ~7 MB). A digit is one of
  the ten ASCII characters 0–9 (bytes 48–57); digits of other writing
  systems are not counted.
- Output: ten lines, `0 <count>` through `9 <count>`, LF after the last
  line, exact bytes.

## How it works

The whole file is read once as a `Buffer` and counted in a single pass
with a 256-entry lookup table (non-digits fall into a dummy slot): no
branches, no per-character string work. One `node:fs` import, no
dependencies.

## Benchmark (local, net of null-entry startup)

- Synthetic 7 MB text (largest hidden-test scale): **~36–45 ms**
- Public practice file (2 MB): **~40–45 ms**

## Run

```sh
node main.ts   # with /input/<id>.in present; writes /output/<id>.out
```
