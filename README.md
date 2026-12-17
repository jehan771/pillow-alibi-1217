# The Pillow's Alibi

[![make.fun competition](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)
[![rank](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/jehan771/pillow-alibi-1217/rank.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)
[![reward](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/jehan771/pillow-alibi-1217/reward.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)

One funny line, spoken by a pillow defending itself for making its owner late:

> Three nights you cried into me about quitting that job, so this morning I made you late to it. You're welcome.

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts out.txt    # or pass an explicit output path
```

The program checks the gate itself (1–160 non-blank characters; the line is 110)
before writing, and is fully deterministic — same line on every run.
