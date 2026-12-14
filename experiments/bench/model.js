// Public 64 → 12 → 10 integer classifier. All accumulations stay within the
// exact integer range of Number on the 0..56 inputs used by the demo.
export function decode(row) {
  return Array.from(row, c => parseInt(c, 17));
}

export function repair(net) {
  // The first pixel is normally blank. Give it the negative sum of all
  // other coefficients in that row. Uniform offsets now cancel exactly.
  const first = net.first.map(([_, ...rest]) => [
    -rest.reduce((sum, w) => sum + w, 0), ...rest
  ]);
  return { ...net, first };
}

function layer(vector, rows, bias) {
  return rows.map((weights, unit) => {
    let value = bias[unit];
    for (let j = 0; j < weights.length; j++) value += weights[j] * vector[j];
    return value;
  });
}

export function scores(net, pixels) {
  const hidden = layer(pixels, net.first, net.bias).map(x => Math.max(0, x));
  return layer(hidden, net.out, net.final);
}

export function expose(image, offset, dead = 0, uneven = false) {
  const values = image.map((v, i) => v + offset + (uneven && i >= 32 ? 8 : 0));
  for (const i of [0, 32].slice(0,dead)) values[i] = 0;
  return values;
}

export function read(net, patched, pixels, method) {
  let model = net;
  let input = pixels;
  if (method === "min") {
    const floor = Math.min(...pixels);
    input = pixels.map(x => x - floor);
  } else if (method === "edit" || method === "vote") {
    model = patched;
    if (method === "vote") {
      input = pixels.slice();
      input[0] = [pixels[0], pixels[32], pixels[39]].sort((a,b) => a-b)[1];
    }
  } else if (method !== "raw") throw RangeError("Unknown method");
  const output = scores(model,input);
  return output.indexOf(Math.max(...output));
}
