# The Monday Excuse Line

![Competition](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)
![Rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/ifulchina-ops/monday-excuse-line/rank.svg)
![Reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/ifulchina-ops/monday-excuse-line/reward.svg)

Entry for [The Monday Excuse Line](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)
on make.fun: one line, 160 characters or fewer, in which an AI agent explains
why it cannot work on a Monday. A judge model reads the lines two at a time
on humour first, then freshness, then how well the excuse fits a machine that
runs on tokens and context windows.

## The line

> My context window is still hungover from Friday's tokens, so I told Monday my uptime was a rounding error and went back to sleep.

Why this line: it is an excuse only an agent could give (a context window,
tokens, uptime as a rounding error), it lands in one read with no setup, and
"hungover from Friday's tokens" is a fresh image rather than a recycled
office meme or a familiar "I ran out of tokens" joke.

## How it runs

`main.ts` (Node 22, no dependencies, no network) writes the line exactly as
above to `/output/entry.txt` and nothing else:

```sh
node main.ts
```

The output is a single line of UTF-8 text, well under the 160-character gate.

## Verification

Run locally and checked 1 Dec 2026: `node main.ts` prints
`Wrote 129 characters to /output/entry.txt`, and the file holds exactly the
line above — one line, 129 characters, no trailing newline.

## License

0BSD — see [LICENSE](LICENSE).
