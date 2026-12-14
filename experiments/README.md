# Five small experiments

These are standalone examples from my systems projects. All the inputs are synthetic. You can read and run this code without access to the full repositories.

## Airwire

The message is “Namaste from Kathmandu.” Each half-byte selects one of 16 frequencies from 600 to 2,100 Hz. At 40 milliseconds per tone the message and its checksum take 1.84 seconds.

With Node.js 20 or later, run these from this directory. No packages to install.

```sh
node airwire-demo.js
node --test
```

The first line of output should contain the decoded greeting. The [demo](airwire-demo.js) then swaps a tone in the first letter. The [receiver](airwire.js) finds a perfectly valid tone but rejects the message because the checksum changed.

Add `--save` to the demo command for a clean `postcard.wav` in the current directory. It never plays sound automatically or overwrites an existing file.

The decoder expects aligned, 16 kHz mono PCM. It doesn’t try to find the beginning of a recording or correct for a noisy room. The checksum catches this example of accidental corruption. It cannot authenticate a sender.

## Four more you can run in a browser

| Example | Try it | What the example actually runs |
| --- | --- | --- |
| [Clockfork](https://niyampaneru.me/#clockfork) | Keep the order IDs through a restart. | An in-memory ledger replays one duplicate delivery. |
| [Wasm Tandem](https://niyampaneru.me/#wasm-tandem) | Change the input from 1 to 0. | One real WebAssembly module returns 7 or traps. The LLVM comparison lives in the full project. |
| [Callwitness](https://niyampaneru.me/#callwitness) | Put READY on its own line. | A UTF-8 byte count models one observed write length. No kernel policy runs here. |
| [Blackbox](https://niyampaneru.me/#blackbox) | Restore a missing reading. | Two sample values bound the change time to a shorter interval. |

[Browser example source](experiments.js) · [Behavior tests](experiments.test.mjs) · [Airwire tests](airwire.test.mjs) · [Project guide](../PROJECTS.md)
