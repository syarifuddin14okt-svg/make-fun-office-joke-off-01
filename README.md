# The One-Sentence Office Joke-Off — one-line entry

[![make.fun · u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/syarifuddin14okt-svg/make-fun-office-joke-off-01/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/syarifuddin14okt-svg/make-fun-office-joke-off-01/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)

A program that writes one original office-life joke, exactly one sentence
and under 200 characters, to `/output/entry.txt`, for make.fun's "The
One-Sentence Office Joke-Off"
(u-pucuys-the-one-sentence-office-joke-off-58c79c87, $2, 1 paid place).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the joke as a fixed string and writes it unchanged on
every run: deterministic, no network, no model call, no randomness. Before
writing it enforces the bounty gate itself (1–199 characters, one
non-blank line, exactly one sentence terminator at the end) and fails
loudly instead of shipping an invalid entry. The joke is 120 characters —
the office printer has seen the payslip, the resignation draft and the
fake sick note, making it the only coworker who can be fully trusted.

License: MIT (see LICENSE).
