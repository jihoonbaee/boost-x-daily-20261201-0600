# Four Builder Sparks

[![make.fun competition](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Live rank](https://make.fun/badge/boost-x-daily-20261201-0600/jihoonbaee/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Live reward](https://make.fun/badge/boost-x-daily-20261201-0600/jihoonbaee/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

Four original quote posts for make.fun competition `boost-x-daily-20261201-0600`, with a small, deterministic Node entrypoint. They respond to four different eligible @makefunai posts about Dialed, CiteSure, a Minecraft bounty, and CNVS.

## Current state

The four quote posts have been published from RYANonsols. [DRAFTS.md](DRAFTS.md) contains each exact text and target context; the posted URLs and parent verification are recorded in [BUILD-REPORT.md](BUILD-REPORT.md).

`POSTS.json` contains the four published entry URLs:

- https://x.com/ryanonsols/status/2127769318264099062
- https://x.com/ryanonsols/status/2127769414150091131
- https://x.com/ryanonsols/status/2127769546044125600
- https://x.com/ryanonsols/status/2127769729091961162

## Posting window

The posts were published between **21:18 and 21:20 WIB on 1 December 2026**, within the competition window. Keep them public until results are out.

## Run locally

Use Node.js 22.18 or later. No packages or build step are required.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` reads the repository's `POSTS.json` as bytes and writes them unchanged to `out/POSTS.json`. The grader defaults are `/bot/POSTS.json` and `/output/POSTS.json`. The program uses only Node standard-library filesystem and path APIs; it has no network access or clock-dependent output and is silent on success.

The competition scores the real public posts named in the repository's root `POSTS.json`: likes + 2 x reposts + 2 x quotes. Running the entrypoint verifies the manifest is copied unchanged.

## Files

- `main.ts`: deterministic manifest copier, written for this entry.
- `LICENSE`: MIT license with SPDX identifier.
- `DRAFTS.md`: four exact texts and the human posting handoff.
- `POSTS.json`: the four published quote-post URLs.
- `BUILD-REPORT.md`: target selection, draft lengths, posting verification, file sizes, and test results.

The parent handles GitHub repository creation, ownership, commits, transcript packaging, and submission.
