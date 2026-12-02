# The Microwave's Best Excuse

[![make.fun · u-bussines-alfie-the-microwave-s-best-excuse-d1275488](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/wantakimax6/microwave-best-excuse/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/wantakimax6/microwave-best-excuse/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fmicrowave--best--excuse-blue)](https://github.com/wantakimax6/microwave-best-excuse)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**The Microwave's Best Excuse** is an entry for the
[make.fun bounty **The Microwave's Best Excuse**](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
— one line, at most 280 characters: the excuse the microwave offers
when the food comes out cold but the plate has been turning the whole
time.

The excuse:

> I spun your soup for two minutes and heated it to a perfect 70 degrees — unfortunately in Fahrenheit, and your soup was expecting Celsius.

The microwave did everything right — it spun, it heated, it hit a
perfect 70 degrees. It just never checked which scale the soup was
expecting. Deadpan, in the appliance's own voice, and a mix-up anyone
who has ever stared at a cold bowl after two minutes of spinning can
repeat out loud in the kitchen.

## How it works

`main.ts` writes that excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(138 characters — inside the bounty gate of 1 to 280 characters) and
checks the length and the single-line rule itself before writing, so
an over-long or multi-line excuse can never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

No dependencies, no network, no input data. Runs on Node 22.
