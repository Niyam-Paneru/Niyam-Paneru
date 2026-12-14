import { test } from "node:test";
import assert from "node:assert/strict";
import { encode, decode, wave } from "./airwire.js";

test("recover text using only the signed samples", () => {
  for (const text of ["", "OK", "नमस्ते 🛰️", "00 11\n", "\ufeffA", "HELLO FROM NEPAL"]) {
    assert.equal(decode(encode(text).slice()), text);
  }
});

test("valid-frequency substitution, silent block and truncation are rejected", () => {
  const pcm = encode("OK");
  pcm.set(encode("N").subarray(640, 1280), 640);
  assert.throws(() => decode(pcm), /checksum mismatch/);
  assert.throws(() => decode(pcm.slice(1)), /incomplete frame/);
  assert.throws(() => decode(new Int16Array(1280)), /missing tone/);
});

test("WAV header describes the samples the receiver decodes", () => {
  const pcm = encode("OK");
  const file = wave(pcm);
  const header = new DataView(file.buffer);
  assert.equal(header.getUint32(24, true), 16000);
  assert.equal(header.getUint32(40, true), file.length - 44);
  const samples = Int16Array.from(pcm, (_, i) => header.getInt16(44 + i * 2, true));
  assert.equal(decode(samples), "OK");
});
