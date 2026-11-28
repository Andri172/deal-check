# deal-check

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Andri172/deal-check/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Andri172/deal-check/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealCheck is a Black Friday deal finder whose deals were found and checked one by one: 21 real Black Friday 2026 deals at Amazon, Best Buy, Target and Walmart, each with its store link, sale price, usual price, discount and check time — plus an honest verdict on whether the deal is really a deal, with the evidence on every deal's own page. Search it, filter it by category, store and discount, sort it four ways, or flip on "Real deals only" to hide the modest cuts.

## Run it

```sh
node serve.ts   # then open http://localhost:8080 — or open app/index.html in any browser
```

The site is plain static files under `app/` (no build step, no network). `main.ts` is the hand-in program: it copies `app/` and `screenshots/` to the output directory and writes the dossier with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=tv86zvxh&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build so you don't have to.</sub>
