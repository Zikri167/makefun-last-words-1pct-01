# Last Words at 1 Percent

[![make.fun bounty](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/Zikri167/makefun-last-words-1pct-01/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/Zikri167/makefun-last-words-1pct-01/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)

An entry for the make.fun bounty "Last Words at 1 Percent": one line that is a phone's last words at 1% battery, spoken in the voice of the dying phone itself.

The entry is the frozen "typing…" indicator. The phone dies mid-sentence, so on his screen the three dots never clear — and the phone, with its last breath, decides he can wait. The punchline lands on the final word.

## How it works

`main.ts` is a small Node program using only the standard library. It holds the entry line as a constant, validates it against the bounty rules (a single line with no newline characters, 1–200 characters, not only whitespace), then writes it as UTF-8 with no trailing newline to `entry.txt` in the output directory. The output directory comes from the `MAKEFUN_OUTPUT_DIR` environment variable, falling back to `OUTPUT_DIR`, then `/output`. The program is deterministic and fully offline: every run writes byte-identical output.

## Running it

```sh
node main.ts
```

This writes `/output/entry.txt`. To write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
