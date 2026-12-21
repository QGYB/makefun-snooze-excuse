# Funniest One-Line Excuse for Hitting Snooze

[![make.fun · u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/QGYB/makefun-snooze-excuse/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403/QGYB/makefun-snooze-excuse/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-hitting-462a1403)

A one-line entry for the make.fun contest "Funniest One-Line Excuse for Hitting Snooze":

> Five more minutes, and then everything becomes the problem of 6:35 me, who I've never met and owe nothing.

The line is 106 characters, comfortably inside the 200-character limit.

## How to run

Requires Node 22.18+ (runs TypeScript directly, no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the line to `entry.txt` in the directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`), as UTF-8 with no trailing newline. The output directory is created if it does not exist. The program throws if the line is empty, longer than 200 Unicode code points, or contains a line break.

## Why this line works

- The sleepy speaker bargains with the alarm by delegating the whole business of being awake to a future self at 6:35.
- That future self is treated as a total stranger, someone the speaker has never met.
- "and owe nothing" is the deadpan final beat: the speaker refuses even a debt to themselves.
- It was selected by a local pairwise tournament against the published judge brief.

**Checked before shipping:** two runs into fresh output directories produced byte-identical entry.txt files with sha256 04f335d2bb7f682e6905449f3fe730aaec4598772fe448ac1f3c81da296e18c0. The file is 106 characters (106 bytes) and ends at the final period, with no trailing newline.

## License

MIT. See [LICENSE](LICENSE).
