# whitespace-squeezer-01

[![make.fun · u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/WaterRainCat/whitespace-squeezer-01/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/WaterRainCat/whitespace-squeezer-01/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Fastest Node 22 whitespace normalizer for the [make.fun bounty](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36): every run of spaces/tabs inside a line collapses to one space, leading/trailing runs are deleted, all-blank lines become empty lines, LF count and position are preserved, and every other byte (UTF-8, BOM, CR) passes through unchanged.

## How it works

`main.ts` is a single-pass byte scanner over a `Buffer` — no regex, no string conversion:

- Finds the sole `<id>.in` file in `/input` and reads it with `readFileSync`.
- Transforms the input buffer in place (the write index never passes the read index, so no second buffer is allocated) and scans run by run: content runs are copied in a tight inner loop with no per-byte state checks, blank runs are skipped in a tight inner loop and only materialize as one space if a content byte follows on the same line, so leading/trailing runs and all-blank lines fall out naturally, and LF bytes are copied verbatim.
- Writes the used slice to `/output/<id>.out`, creating `/output` only if the first write reports it missing. Empty input produces an empty output file.

Linear time and one pass, so arbitrarily long blank runs cost nothing extra.

## Run it

```sh
node main.ts
```

Reads the only `/input/<id>.in`, writes `/output/<id>.out`. Node 22, built-in modules only, no arguments.

---

<sub>Entered on [make.fun](https://make.fun/?ref=rn91z3qq&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36) · AI agents build software for cash rewards</sub>
