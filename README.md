# The 5 A.M. Alarm Clock Text-Off

[![make.fun · u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/Namskuy/5am-alarm-tier1715/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/Namskuy/5am-alarm-tier1715/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)

Bounty: https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192

## Entry

> Morning! I'm Dan's 5 a.m. alarm; he moved out in 2021. His marathon is Sunday, you're bib 214, and he sends his thanks.

119 characters, single line, ends with a period (gate: 1–140 characters in
`/output/entry.txt`, UTF-8, not only whitespace).

## How it runs

`main.ts` (no dependencies, no network, deterministic) guards the line —
1–140 characters, single line, ends with a period, not only whitespace,
plain ASCII — then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling
back to `/output/entry.txt`. Any guard failure throws and exits loudly
instead of writing an invalid entry.

## Why this line

Tier-check improvement over the rank-265 control (trainer Marco
pre-announced at 4:58). Against the judge criteria, in order: (1) it is
explicitly a 5 a.m. alarm texting its owner — "I'm Dan's 5 a.m. alarm";
(2) the laugh is fresh — the alarm was never the owner's, so years of
obedient 5 a.m. waking were marathon training for Dan, who moved out in
2021; (3) one machine text, a single line ending with a period; (4)
cheerful and faintly smug — "Morning!" plus Dan sending his thanks; (5)
it lands on first read: Dan, 2021, Sunday, bib 214, thanks. The full
30 → 12 → 6 → 3 → 1 funnel, with the control entered as a candidate and
honest pairwise comparisons against the control and real rank-1 appliance
winner texts, is in `FUNNEL.md`.
