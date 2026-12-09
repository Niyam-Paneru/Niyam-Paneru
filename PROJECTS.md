# Public project guide

A map of my public work, grouped by the problem each project tackles. The READMEs include setup, examples and limits. Small libraries are labelled as libraries; recorded evidence is labelled as evidence.

[Back to my profile](https://github.com/Niyam-Paneru) · [Portfolio](https://niyampaneru.me/)

## Start with something you can run

| Project | What to try | Scope |
| --- | --- | --- |
| [Attended Browser Bridge](https://github.com/Niyam-Paneru/attended-browser-bridge) · JavaScript | Save a ticket, lose the response, then verify it without submitting twice. Includes a browser recording and an event timeline. | Local form/server demonstration, a durable journal, and a narrow native-browser adapter. |
| [reastream](https://github.com/Niyam-Paneru/reastream) · Rust | Extract selected records from the bundled JSON example; the larger recorded workload explains why this exists. | CLI and library. Input is incremental; selected output stays in memory. |

## Decisions before side effects

| Project | Problem it models | Boundary |
| --- | --- | --- |
| [Agent Policy Core](https://github.com/Niyam-Paneru/agent-policy-core) · JavaScript | Narrow a tool grant, check evidence freshness, and block duplicate or unresolved effects. | Decision library and in-memory effect journal. The integrating application must enforce execution limits. |
| [Human-Gated Research](https://github.com/Niyam-Paneru/human-gated-research) · Python | Rank evidence and require a matching, single-use approval for a gated proposal. | Approval model; no research crawler or action executor. |
| [AI Sales Call Guard](https://github.com/Niyam-Paneru/ai-sales-call-guard) · Python | Check call mode, caller-supplied disclosure/suppression flags and daily counters. | Policy checks; no dialer or live-call integration. |
| [AI Booking Workflow](https://github.com/Niyam-Paneru/ai-booking-workflow) · Python | Require an offered slot, selection and explicit confirmation before constructing a booking value. | State machine using caller-supplied slots; no live calendar availability or reservation. |
| [Relic Zero](https://github.com/Niyam-Paneru/relic-zero) · JavaScript | Pass a one-use invitation through a small event-based relay. | Experimental in-memory core; no hosted service or durable replay protection. |

## Give the data some context

| Project | Problem it models | Boundary |
| --- | --- | --- |
| [Metric Integrity](https://github.com/Niyam-Paneru/metric-integrity) · Python | Keep a metric's denominator, evidence basis and valuation assumptions beside the number. | Synthetic reporting examples; modelled value and missing attribution stay explicit. |
| [Temporal Memory Core](https://github.com/Niyam-Paneru/temporal-memory-core) · Python | Retrieve eligible memories by when facts were true, when they were learned, permissions and supersession. | Retrieval rules over supplied records; no model training or storage service. |
| [Learning Evidence Core](https://github.com/Niyam-Paneru/learning-evidence-core) · Python | Distinguish assisted practice from spaced independent successes and mark stale evidence as needing refresh. | A learning-state heuristic, not a validated measure of a person's mastery. |
| [Opportunity Intelligence Core](https://github.com/Niyam-Paneru/opportunity-intelligence-core) · Python | Normalize opportunity URLs, apply eligibility gates, score supplied evidence and propose proof steps. | Deterministic triage; no scraping, outreach or automatic applications. |

## Audio and remote-job boundaries

| Project | What to inspect | Boundary |
| --- | --- | --- |
| [Voice Pipeline Guard](https://github.com/Niyam-Paneru/voice-pipeline-guard) · Python | WAV validation and stage-by-stage timing decisions, including missing or late evidence. | File/timing checks; no speech model or proof that an external player suppressed audio. |
| [Ubuntu Phone Compute Bridge](https://github.com/Niyam-Paneru/ubuntu-phone-compute-bridge) · Python / PowerShell | Named-job requests, structured results, explicit failures and artifact checks. | Protocol and validation pieces; reported execution location is not hardware attestation. |

## Historical integration evidence

[DentSignal Twilio Evidence](https://github.com/Niyam-Paneru/dentsignal-twilio-evidence) contains sanitized implementation excerpts and private-history commit references from an earlier telephony integration. Those private commits are not publicly inspectable. It is an evidence repository, not a runnable phone assistant or a claim about current customer outcomes.

## Upstream work and forks

| Repository | My relationship to it |
| --- | --- |
| [Open Source Radar](https://github.com/Niyam-Paneru/open-source-radar) | Contribution fork of [TanbirRamim/open-source-radar](https://github.com/TanbirRamim/open-source-radar). My [merged PR #511](https://github.com/TanbirRamim/open-source-radar/pull/511) contributed six mocked GitHub API retry/rate-limit tests. |
| [Concord MCP](https://github.com/Niyam-Paneru/concord-mcp) | Fork of [Get-Concord-AI/concord-mcp](https://github.com/Get-Concord-AI/concord-mcp). The upstream project and its authors own that project's work; I do not present the fork as my original build. |

The [profile repository](https://github.com/Niyam-Paneru/Niyam-Paneru) contains this guide and the profile artwork. Apparently even the project list has its own repository. Scope has filed another successful appeal.
