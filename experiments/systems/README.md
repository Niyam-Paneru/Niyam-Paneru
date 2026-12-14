# Inside the demos

These are the same modules that run in [my portfolio](https://niyampaneru.me/#systems). Each example isolates one idea from a larger private project. Run `node --test` from the parent directory with Node.js 20 or newer. No dependencies are required.

### [CapRV](https://niyampaneru.me/#caprv) · [Interpreter](rv.js)

My kernel targets a virtual RISC-V board. For the web I wrote a separate interpreter for the nine operations in one fixed 29-instruction program, including its breakpoint. The interpreter executes encoded RISC-V instructions. It doesn't boot the kernel.

Each viewport sets the initial registers. The guest iterates z² + c in fixed point with 13 fractional bits, stopping at a squared magnitude of four or a limit of 64 iterations. A byte store writes the escape count for one pixel. The [palette](colors.js) is applied by the host. The tests compare every pixel to an implementation that doesn't use the emulator.

### [Phosphor](https://niyampaneru.me/#phosphor) · [Solver](waves.js)

The larger project asks whether you can locate a wave source from measurements. This example runs the forward simulation. The solver advances a 320 × 200 grid using the four nearest neighbours and two time levels. A fixed screen with one or two gaps divides the tank. Damping near the edges reduces reflections. Try moving the source right up to a gap.

### [Clockfork](https://niyampaneru.me/#clockfork) · [Enumerator](schedules.js)

Orders A and B add 7 and 11. Both reach the ledger before a restart. After the restart the replies and retry timers tie. If a timer fires first, that order gets another delivery. Try saving the accepted order IDs alongside the total so the ledger recognises a repeat.

There are two initial delivery orders and 24 possible timer orders. For each initial order, six timer orders cause no retry, twelve cause one, and six cause two. Two retries allow two delivery orders and two reply orders. That gives 2 × (6 + 12 + 6 × 4) = 84 schedules. This counts schedules in a specific model. It doesn't estimate the probability of a failed transaction.

### [Sagarmatha](https://niyampaneru.me/terrain.html) · [Renderer](relief.js)

The [mountain viewer](https://niyampaneru.me/terrain.html) displays a projection of a height grid. To reproduce an image, download [khumbu.bin](https://niyampaneru.me/assets/range/khumbu.bin) to this directory and run the following as a Node.js module. The output is raw RGBA, one byte per channel.

```js
import {readFileSync, writeFileSync} from "node:fs";
import {unpack, drawRelief} from "./relief.js";
const grid = unpack(readFileSync("khumbu.bin"));
const pixels = new Uint8ClampedArray(1680 * 460 * 4);
drawRelief(pixels, 1680, 460, grid, {cx:.757, span:735, cy:.30, radius:.286, scale:184});
writeFileSync("ridge.rgba", pixels);
```

### Elevation data

[Copernicus DEM GLO-30](https://registry.opendata.aws/copernicus-dem/) · [Licence](https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf)

Terrain rendering produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.

The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.
