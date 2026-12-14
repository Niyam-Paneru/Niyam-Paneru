import { classify, receive } from "./receiver.js";

// A small public version of the idea behind Airwire. The receiver knows
// the symbol boundaries and sample rate. No microphone or audio device.
const rate = 16000;
const samples = rate / 25; // 40 ms, an integer number of cycles for every tone
const frequencies = Array.from({ length: 16 }, (_, i) => 600 + 100 * i);
const tones = frequencies.map(hz => Float64Array.from({ length: samples },
  (_, t) => Math.sin(2 * Math.PI * hz * t / rate)));

function crc8(data) {
  let crc = 0;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) {
      crc = ((crc << 1) ^ (crc & 128 ? 0x07 : 0)) & 255;
    }
  }
  return crc;
}

export function encode(text) {
  const data = new TextEncoder().encode(text);
  const result = new Int16Array((data.length + 1) * 2 * samples);
  let offset = 0;
  for (const byte of [...data, crc8(data)]) {
    for (const digit of [byte >> 4, byte & 15]) {
      for (const value of tones[digit]) result[offset++] = Math.round(value * 2000);
    }
  }
  return result;
}

// Replace the low nibble of the first data byte. Leave the checksum intact
// so the receiver has to detect the change from the waveform alone.
export function changeOneTone(pcm) {
  if (!(pcm instanceof Int16Array) || pcm.length < 4 * samples || pcm.length % (2 * samples)) {
    throw Error("expected a postcard with at least one data byte");
  }
  const digit = classify(pcm.subarray(samples, 2 * samples));
  const changed = pcm.slice();
  const replacement = tones[(digit + 1) % tones.length];
  for (let i = 0; i < samples; i++) changed[samples + i] = Math.round(replacement[i] * 2000);
  return changed;
}

function digitAt(pcm, start) {
  let best = -1;
  let peak = 0;
  for (const [digit, tone] of tones.entries()) {
    let score = 0;
    for (let k = 0; k < samples; k++) score += pcm[start + k] * tone[k];
    if (score > peak) {
      best = digit;
      peak = score;
    }
  }
  if (peak < 100 * samples) throw Error("missing tone");
  return best;
}

export function decode(pcm) {
  return receive(pcm);
}

// Keep the original single-phase receiver as a control.
export function baseline(pcm) {
  return receive(pcm, frame => digitAt(frame, 0));
}

// Store the generated samples in a mono, signed 16-bit PCM WAV.
export function wave(pcm) {
  const wave = new Uint8Array(44 + pcm.byteLength);
  const view = new DataView(wave.buffer);
  const tag = (i, s) => wave.set(new TextEncoder().encode(s), i);
  const u32 = (i, n) => view.setUint32(i, n, true);
  const u16 = (i, n) => view.setUint16(i, n, true);
  tag(0, "RIFF");
  u32(4, wave.length - 8);
  tag(8, "WAVEfmt ");
  u32(16, 16);
  u16(20, 1);
  u16(22, 1);
  u32(24, rate);
  u32(28, rate * 2);
  u16(32, 2);
  u16(34, 16);
  tag(36, "data");
  u32(40, pcm.byteLength);
  pcm.forEach((value, i) => view.setInt16(44 + i * 2, value, true));
  return wave;
}
