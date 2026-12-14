# Systems experiments

[Run the demos](https://niyampaneru.me/#systems) · [Project index](../PROJECTS.md)

Try the [digit reader, instruction discovery, attention and reversal experiments](bench) or the [RISC-V interpreter, wave tank, crash replay and terrain renderer](systems). The code here runs separately from my larger private projects. From this directory run `node --test` with Node.js 20 or later. You don't need to install packages.

| Example | Try it | What the example actually runs |
| --- | --- | --- |
| [Clockfork](https://niyampaneru.me/#clockfork) | Keep the order IDs through a restart. | [84 schedules](systems/schedules.js) cover the possible event orders in the model. |
| [Wasm Tandem](https://niyampaneru.me/#wasm-tandem) | Change the input from 1 to 0. | One real WebAssembly module returns 7 or traps. The LLVM comparison lives in the full project. |
| [Callwitness](https://niyampaneru.me/#callwitness) | Put READY on its own line. | A UTF-8 byte count models one observed write length. No kernel policy runs here. |
| [Blackbox](https://niyampaneru.me/#blackbox) | Restore a missing reading. | Two sample values bound the change time to a shorter interval. |

[Browser example source](experiments.js) · [Behavior tests](experiments.test.mjs) · [Airwire tests](airwire.test.mjs) · [Project guide](../PROJECTS.md)

## Airwire

[Make a postcard in your browser](https://niyampaneru.me/airwire.html). Write up to 64 bytes of text, save the WAV, then open it in a fresh tab with **Read a saved WAV**. Try the same thing after changing one tone. The changed file still plays, but the receiver rejects it.

The sample says “Namaste from Kathmandu”. Each half-byte selects one of 16 frequencies from 600 to 2,100 Hz. At 40 milliseconds per tone the message and its checksum take 1.84 seconds.

With Node.js 20 or later, run these from this directory. No packages to install.

```sh
node airwire-demo.js
node --test
```

The first line of output should contain the decoded greeting. The [demo](airwire-demo.js) then swaps a tone in the first letter. The [receiver](receiver.js) finds a perfectly valid tone but rejects the message because the checksum changed.

Add `--save` to the demo command for a clean `postcard.wav` in the current directory. It never plays sound automatically or overwrites an existing file.

To check a file you saved from the browser, put it next to [read-wav.js](read-wav.js) and run this command.

```sh
node read-wav.js airwire.wav
```

The reader prints the message as a JSON string. Invalid files and checksum failures exit with a nonzero status. It reads the canonical WAV layout from this example, up to 1 MiB.

The decoder expects aligned, 16 kHz mono PCM. It doesn’t try to find the beginning of a recording or correct for a noisy room. The checksum catches this example of accidental corruption. It cannot authenticate a sender.

### The same note, upside down

I multiplied every sample by −1. To my old receiver the message disappeared. It was looking for one particular sine wave, so the inverted signal got a negative score.

The new [receiver](receiver.js) is a little experiment in weight-space programming. I set the weights directly. Each of 16 notes gets four rows of 640 weights, one each for sine, cosine and their negatives. ReLU keeps the positive responses. A second layer adds the four responses for each note. The two phases let it recognise a tone even when the first sample lands halfway up a wave.

I tried all 16 notes at 16 starting phases and two volumes with a fixed sequence of noise. The [test](receiver.test.mjs) feeds each detector the same 512 synthetic tones. A refusal counts as a miss.

| Detector | Correct tones |
| --- | ---: |
| Sine only | 192 / 512 |
| Absolute sine response | 384 / 512 |
| Four fixed ReLU units per note | 512 / 512 |
| Ordinary sine and cosine magnitude | 512 / 512 |

The conventional detector tied the network. I’d use it if I only needed a tone detector. The network gives me another experiment. I can zero just one output weight and lose the negative cosine response for one note, then restore it and watch the test pass.

These numbers cover aligned synthetic tones. They say nothing about how well a phone microphone would pick up a message across a room.

I borrowed the idea of testing a single weight repair from [ttm’s lab](https://github.com/ttm/weight-space-programming) and read the [original experiment logs](https://github.com/RikiyaT/lm_understand-logs). The audio example is my own. [Listen to the WAV](https://niyampaneru.me/assets/namaste.wav) or [try the decoder](https://niyampaneru.me/airwire.html).
