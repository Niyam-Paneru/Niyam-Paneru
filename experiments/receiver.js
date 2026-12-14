// A fixed two-layer classifier for one aligned, 40 ms Airwire symbol.
// Four ReLU units per frequency measure both signs of sine and cosine.
// The output matrix is sparse. Row k sums exactly the four units for k.
const width = 640;
export function receiverWeights() {
  const first = [];
  const output = [];
  for (let k = 0; k < 16; k++) {
    const omega = 2 * Math.PI * (600 + k * 100) / 16000;
    for (const wave of [Math.sin, Math.cos]) {
      const row = Float32Array.from({ length: width }, (_, i) => wave(omega * i) * 2 / width);
      first.push(row, row.map(x => -x));
    }
    output.push(Float32Array.of(1, 1, 1, 1));
  }
  return { first, output };
}

const weights = receiverWeights();
export function classify(frame, net = weights) {
  if (frame.length !== width) throw Error("expected one 640-sample tone");
  let best = -1, highest = 0, runnerUp = 0;
  for (let k = 0; k < 16; k++) {
    let score = 0;
    for (let unit = 0; unit < 4; unit++) {
      const row = net.first[4 * k + unit];
      let dot = 0;
      for (let i = 0; i < width; i++) dot += frame[i] * row[i];
      score += net.output[k][unit] * Math.max(0, dot);
    }
    if (score > highest) {
      runnerUp = highest;
      highest = score;
      best = k;
    } else runnerUp = Math.max(runnerUp, score);
  }
  if (highest < 200) throw Error("missing tone");
  if (runnerUp * 2 >= highest) throw Error("ambiguous tone");
  return best;
}

function checksum(bytes) {
  let crc = 0;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) {
      crc = ((crc << 1) ^ (crc & 128 ? 7 : 0)) & 255;
    }
  }
  return crc;
}

export function receive(pcm, classifyFrame = classify) {
  if (!(pcm instanceof Int16Array) || !pcm.length || pcm.length % (2 * width)) {
    throw Error("incomplete frame");
  }
  const bytes = new Uint8Array(pcm.length / (2 * width));
  for (let i = 0; i < bytes.length; i++) {
    const start = i * 2 * width;
    const high = classifyFrame(pcm.subarray(start, start + width));
    const low = classifyFrame(pcm.subarray(start + width, start + 2 * width));
    bytes[i] = 16 * high + low;
  }
  const data = bytes.subarray(0, -1);
  if (checksum(data) !== bytes[bytes.length - 1]) throw Error("checksum mismatch");
  return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(data);
}

// Only the canonical mono PCM layout emitted by the accompanying example.
export function readPostcard(buffer) {
  const v = new DataView(buffer);
  if (v.byteLength < 44 || v.byteLength > 1024 * 1024 ||
      v.getUint32(0) !== 0x52494646 || v.getUint32(4, true) + 8 !== v.byteLength ||
      v.getUint32(8) !== 0x57415645 || v.getUint32(12) !== 0x666d7420 ||
      v.getUint32(16, true) !== 16 || v.getUint16(20, true) !== 1 ||
      v.getUint16(22, true) !== 1 || v.getUint32(24, true) !== 16000 ||
      v.getUint32(28, true) !== 32000 || v.getUint16(32, true) !== 2 ||
      v.getUint16(34, true) !== 16 || v.getUint32(36) !== 0x64617461 ||
      v.getUint32(40, true) !== v.byteLength - 44 || v.byteLength % 2) {
    throw Error("unexpected postcard format");
  }
  return Int16Array.from({ length: (v.byteLength - 44) / 2 }, (_, i) => v.getInt16(44 + i * 2, true));
}
