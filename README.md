<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/header-light.svg">
  <img alt="Niyam Paneru — Curiosity, with a commit history. idea = 'small script'; scope += curiosity" src="assets/header-light.svg" width="1200">
</picture>

# Hi, I'm Niyam.

**I build backends, browser automation and AI tools from Nepal.**

Mostly Python and TypeScript, with Rust for the occasional oversized problem. My projects tend to start with “I could automate that.” This page is what happens next.

[Portfolio](https://niyampaneru.me/) · [Public projects](PROJECTS.md) · [Email](mailto:niyampaneru79@gmail.com) · [Merged contribution](https://github.com/TanbirRamim/open-source-radar/pull/511)

**Open to remote backend and automation work.** Written, asynchronous collaboration works best for me.

## Start here

### [Attended Browser Bridge](https://github.com/Niyam-Paneru/attended-browser-bridge) · JavaScript

For the moment when a website says nothing and your finger says “click again.”

A runnable local form and server that save a ticket, let the response time out, then verify the stored result. Repeating the same operation is blocked before another write. Includes a durable journal, failure tests and an actual browser recording.

[Run locally](https://github.com/Niyam-Paneru/attended-browser-bridge#run-it-locally) · [See the demo](https://github.com/Niyam-Paneru/attended-browser-bridge) · [Verification and limits](https://github.com/Niyam-Paneru/attended-browser-bridge/blob/main/docs/verification.md)

<details>
<summary>Watch the recorded timeout demo</summary>

[![Actual local browser demo: the ticket is saved, the response times out, a repeated operation is blocked, and a separate lookup verifies the result.](https://raw.githubusercontent.com/Niyam-Paneru/attended-browser-bridge/main/docs/media/demo.gif)](https://github.com/Niyam-Paneru/attended-browser-bridge#run-it-locally)

Synthetic ticket service, one local server and retained storage. The repository explains the boundaries and how to reproduce the recording.

</details>

### [reastream](https://github.com/Niyam-Paneru/reastream) · Rust

A CLI and library for extracting useful records from large REA analysis JSON, including Windows UTF-16LE output. This began when “a few records” arrived as **1.26 GB** of JSON. We had different definitions of “a few.”

[One recorded workload](https://github.com/Niyam-Paneru/reastream/blob/main/docs/measurements/README.md) retained **6.55 MB** of selected data. That's a projection of needed records, not compression of the original file.

[Run it](https://github.com/Niyam-Paneru/reastream/blob/main/docs/usage.md) · [Read the code](https://github.com/Niyam-Paneru/reastream/tree/main/src)

### [Metric Integrity](https://github.com/Niyam-Paneru/metric-integrity) · Python

Four bookings. Divide by all 34 calls: **11.8%**. Divide by the 14 flagged with booking intent: **28.6%**. No extra appointments; the spreadsheet just got promoted.

A reporting module for booking-call metrics that carries the denominator, evidence and valuation assumptions alongside each figure. The examples are synthetic.

[Visual example](https://github.com/Niyam-Paneru/metric-integrity#four-bookings-two-denominators) · [Run the demo](https://github.com/Niyam-Paneru/metric-integrity#try-it) · [Read the code](https://github.com/Niyam-Paneru/metric-integrity/blob/main/src/metric_integrity/demo.py)

## Smaller pieces, specific problems

- **[AI Booking Workflow](https://github.com/Niyam-Paneru/ai-booking-workflow)** — Python state machine that requires an offered slot and explicit confirmation before creating a booking value. No live calendar integration.
- **[Temporal Memory Core](https://github.com/Niyam-Paneru/temporal-memory-core)** — Selects eligible memories using permissions, supersession, when facts were true and when they became known.
- **[Voice Pipeline Guard](https://github.com/Niyam-Paneru/voice-pipeline-guard)** — Audio validation and timing checks that mark responses ineligible for display when timing evidence is missing or too late.

## Contributing beyond my own repos

[Open Source Radar · merged PR #511](https://github.com/TanbirRamim/open-source-radar/pull/511): contributed six mocked tests for GitHub API rate limits, retries, permanent errors and retry exhaustion. Apparently “try again” needs an exit strategy too.

## Currently on my desk

**Niyam-AI** — a private personal-assistant project exploring memory, corrections and model evaluation.

**Niyam Guard** — a private Android distraction-blocking app with recovery paths, still in development. Building an app to spend less time on my phone has been an interesting opening move.

**Tools I use:** Python, TypeScript / JavaScript, Rust · FastAPI, Node.js, PostgreSQL, Playwright, React.

[Browse the public project guide](PROJECTS.md) · [All repositories](https://github.com/Niyam-Paneru?tab=repositories)
