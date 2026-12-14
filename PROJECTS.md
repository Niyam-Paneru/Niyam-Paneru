# Projects by problem

[Profile](https://github.com/Niyam-Paneru) · [Portfolio](https://niyampaneru.me/) · [Email](mailto:niyampaneru79@gmail.com)

## On my desk

- **[One bad pixel](https://niyampaneru.me/reader.html)**. Turn up the brightness, edit 11 weights, then take out the one pixel they're counting on. [Model and measurements](experiments/bench).
- **[Instruction discovery](experiments/bench/guess.mjs)**. Identify a five-bit program, then meet the other program with an identical alibi.
- **[Reversible Machine](https://niyampaneru.me/#rewind-machine)**. Reconstruct 108 steps of a cellular automaton from its last two rows. [Rewind code](experiments/bench/history.js).
- **[Attention Audit](https://niyampaneru.me/#attention)**. Change a lookup query without changing the quotation query. Repeat a wrong hint until it wins. [Two-role model](experiments/bench/attention.js).

## Systems you can try

The browser examples below run independently. The larger projects live in private repositories.

| Project | Try it | Source |
| --- | --- | --- |
| [CapRV](https://niyampaneru.me/#caprv) | Zoom into the Mandelbrot set. Each view runs a 29-instruction program on a small RISC-V interpreter. My kernel is a separate project for a virtual board. | [Interpreter](experiments/systems/rv.js) |
| [Phosphor](https://niyampaneru.me/#phosphor) | Move a wave source, then change the openings in the wall. The full project tries to infer where the waves began. | [Wave equation](experiments/systems/waves.js) |
| [Clockfork](https://niyampaneru.me/#clockfork) | Keep order IDs across a restart and compare the totals for all 84 schedules. | [Enumerator](experiments/systems/schedules.js) |
| [Sagarmatha](https://niyampaneru.me/terrain.html) | Drag the mountain or draw the contour lines. | [Renderer](experiments/systems/relief.js) · [Data credits](experiments/systems#elevation-data) |

## Smaller experiments

| Project | What I was trying to find out |
| --- | --- |
| [WordOpt](https://niyampaneru.me/#wordopt) | Do opposite shifts always cancel out on a 32-bit integer? |
| [Wasm Tandem](https://niyampaneru.me/#wasm-tandem) | Does a translator leave an unselected division by zero alone? |
| [Callwitness](https://niyampaneru.me/#callwitness) | Which observation explains why a program can print five bytes but fails on six? |
| [Blackbox](https://niyampaneru.me/#blackbox) | How much can a log with missing observations tell us about when a response changed? |
| Relay | Can a PostgreSQL worker finish a half-applied supplier import without overwriting a newer price? |
| Wardenpack | Can a reviewer with a trusted digest check selected findings while the rest of a report stays private? |
| Ladder | An agent edits a draft after approval. Which version is it allowed to use? |
| Trapdoor Replay | Can a timeline of event categories explain an incident without storing people’s names or message bodies? |
| TwinFrame | What stays on screen when the renderer quits halfway through a frame? |
| FilePulse | Can a watcher find a replacement file of the same size after missing the notification? |

Phosphor, TwinFrame and FilePulse are part of Systems Lab. First Light explores how a single instruction changes a frame. CacheScope measures how memory access time changes as the working set grows.

## More browser demos

| What you can do | What to look for |
| --- | --- |
| [Submit a ticket twice](https://niyampaneru.me/#ticket-demo) | The simulated reply times out. The second click finds one saved ticket. |
| [Change the booking rate](https://niyampaneru.me/#metrics) | Four bookings give 11.8% or 28.6% depending on which calls you count. |
| [Clean up a CSV](https://niyampaneru.me/csv-rescue.html) | Review proposed changes before downloading. The file stays in your tab. |

## Automation and data

- [Browser Bridge](https://github.com/Niyam-Paneru/attended-browser-bridge) runs the retry experiment against a local Node.js server. Its [HTTP demo](https://github.com/Niyam-Paneru/attended-browser-bridge/blob/main/demo/prove.mjs) restarts the service before reading back the ticket.
- [reastream](https://github.com/Niyam-Paneru/reastream) extracts selected fields from REA exports in Rust. [The measurements](https://github.com/Niyam-Paneru/reastream/blob/main/docs/measurements/README.md) cover one UTF-16LE file.
- [Ubuntu Phone Compute Bridge](https://github.com/Niyam-Paneru/ubuntu-phone-compute-bridge) sends named jobs over SSH. You can run the result checks without a phone.
- [Metric Integrity](https://github.com/Niyam-Paneru/metric-integrity) records the numerator, denominator and assumptions behind each figure.

## Conversations and bookings

- [AI Booking Workflow](https://github.com/Niyam-Paneru/ai-booking-workflow) separates picking a slot from confirming it. The host app owns the calendar.
- [Voice Pipeline Guard](https://github.com/Niyam-Paneru/voice-pipeline-guard) checks WAV input and whether a reply missed its deadline.
- [AI Sales Call Guard](https://github.com/Niyam-Paneru/ai-sales-call-guard) checks a proposed call against a supplied policy. The sample never dials.
- [DentSignal Twilio Evidence](https://github.com/Niyam-Paneru/dentsignal-twilio-evidence) traces a call through public excerpts from an earlier integration.

## Memory and decisions

- [Temporal Memory Core](https://github.com/Niyam-Paneru/temporal-memory-core) separates when an event happened from when an assistant learned about it.
- [Agent Policy Core](https://github.com/Niyam-Paneru/agent-policy-core) checks an action’s permissions and prior attempts using an in-memory journal.
- [Human-Gated Research](https://github.com/Niyam-Paneru/human-gated-research) tests what happens to an approval when the recipient changes.
- [Learning Evidence Core](https://github.com/Niyam-Paneru/learning-evidence-core) separates guided practice from independent recall.
- [Opportunity Intelligence Core](https://github.com/Niyam-Paneru/opportunity-intelligence-core) deduplicates and ranks listings using supplied evidence.

## A small game

[Relic Zero](https://github.com/Niyam-Paneru/relic-zero) passes a panda between players with single-use invitations. The panda has a surprisingly detailed audit trail.

## Open source

I wrote [retry and rate-limit tests](https://github.com/TanbirRamim/open-source-radar/pull/511) that merged into Open Source Radar. My copies of [Open Source Radar](https://github.com/Niyam-Paneru/open-source-radar), [Concord MCP](https://github.com/Niyam-Paneru/concord-mcp) and [verifiedNepal](https://github.com/Niyam-Paneru/verified-nepal) are contribution forks. The original projects are maintained by [TanbirRamim](https://github.com/TanbirRamim/open-source-radar), [Get Concord](https://github.com/Get-Concord-AI/concord-mcp) and [onlyutils](https://github.com/onlyutils/verified-nepal).
