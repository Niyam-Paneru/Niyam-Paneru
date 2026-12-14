import { test } from "node:test";
import assert from "node:assert/strict";
import { encode, wave, decode, baseline } from "./airwire.js";
import { classify, receiverWeights, readPostcard } from "./receiver.js";

const tone = (k, phase = 0, gain = 2000) => Int16Array.from({length:640}, (_, i) =>
  Math.round(gain * Math.sin(2 * Math.PI * (24 + k * 4) * (i / 640) + phase)));

test("compare the same postcard and a polarity flip", () => {
  const text = "Namaste from Kathmandu";
  const packet = wave(encode(text));
  const clean = readPostcard(packet.buffer);
  const inverted = clean.map(x => -x);
  assert.equal(baseline(clean), text);
  assert.throws(() => baseline(inverted), /missing tone/);
  assert.equal(decode(clean), text);
  assert.equal(decode(inverted), text);
  packet[24] = 0;
  assert.throws(() => readPostcard(packet.buffer), /format/);
});

test("one scalar repair restores the lost negative-cosine response", () => {
  const net = receiverWeights();
  const sample = tone(11, -Math.PI / 2);
  assert.equal(classify(sample, net), 11);
  net.output[11][3] = 0;
  assert.throws(() => classify(sample, net), /missing tone/);
  assert.equal(classify(tone(11), net), 11);
  net.output[11][3] = 1;
  assert.equal(classify(sample, net), 11);
});

test("silence, mixed symbols and short input fail", () => {
  assert.throws(() => classify(new Int16Array(640)), /missing/);
  const a = tone(5), b = tone(6);
  assert.throws(() => classify(a.map((x,i) => x + b[i])), /ambiguous/);
  assert.throws(() => classify(a.slice(1)), /640/);
});

test("matched controls, all 16 tones across phase, level and seeded noise", () => {
  const nets = [receiverWeights(), receiverWeights(), receiverWeights()];
  for (const row of nets[0].output) row.set([1,0,0,0]);
  for (const row of nets[1].output) row.set([1,1,0,0]);
  const scores = [0,0,0,0];
  let seed = 137;
  let count = 0;
  for (let k = 0; k < 16; k++) for (let j = 0; j < 16; j++) for (const gain of [400,2000]) {
    const x = tone(k, Math.PI * j / 8, gain).map(y => {
      seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
      return y + seed % 81 - 40;
    });
    count++;
    for (const [index, net] of nets.entries()) {
      try { if (classify(x,net) === k) scores[index]++; }
      catch (e) { assert.match(e.message, /missing tone/); }
    }
    // A conventional quadrature detector, using the same rows and L2 magnitude.
    const dot = row => row.reduce((sum,w,i) => sum + x[i]*w,0);
    const magnitudes = Array.from({length:16}, (_, h) =>
      Math.hypot(dot(nets[2].first[4*h]),dot(nets[2].first[4*h+2])));
    const highest = Math.max(...magnitudes);
    if (highest >= 200 && magnitudes.indexOf(highest) === k) scores[3]++;
  }
  console.log({ count, onePhase:scores[0], absolute:scores[1], relu:scores[2], quadrature:scores[3] });
  assert.equal(count,512);
  assert.equal(scores[2],count);
  assert.equal(scores[3],count);
  assert.ok(scores[0] < scores[1] && scores[1] < count);
});
