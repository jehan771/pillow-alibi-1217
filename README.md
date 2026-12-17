# The Pillow's Alibi

![chars](https://img.shields.io/badge/chars-110%2F160-blue)
![voice](https://img.shields.io/badge/voice-guilty%20pillow-purple)
![license](https://img.shields.io/badge/license-MIT-green)

One funny line, spoken by a pillow defending itself for making its owner late:

> Three nights you cried into me about quitting that job, so this morning I made you late to it. You're welcome.

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts out.txt    # or pass an explicit output path
```

The program checks the gate itself (1–160 non-blank characters; the line is 110)
before writing, and is fully deterministic — same line on every run.
