import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { encode, decode, wave, changeOneTone } from "./airwire.js";
import { classify } from "./receiver.js";

test("all 16 substitutions replace exactly the second tone and leave the source intact", () => {
  for (let i = 0; i < 16; i++) {
    const text = String.fromCharCode(0x40 + i) + " Kathmandu";
    const pcm = encode(text);
    const copy = pcm.slice();
    const damaged = changeOneTone(pcm);
    assert.deepEqual(pcm, copy);
    assert.deepEqual(damaged.subarray(0, 640), pcm.subarray(0, 640));
    assert.deepEqual(damaged.subarray(1280), pcm.subarray(1280));
    assert.equal(classify(damaged.subarray(640, 1280)), (i + 1) % 16);
    assert.throws(() => decode(damaged), /checksum mismatch/);
    assert.equal(decode(pcm), text);
  }
  assert.throws(() => changeOneTone(encode("")), /data byte/);
  assert.throws(() => changeOneTone(encode("x").slice(1)), /data byte/);
});

test("read a saved file in another process, fail cleanly on damage or bad input", t => {
  const dir = mkdtempSync(join(tmpdir(), "airwire-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const cli = fileURLToPath(new URL("./read-wav.js", import.meta.url));
  const file = join(dir, "from Kathmandu.wav");
  const read = bytes => {
    writeFileSync(file, bytes);
    return spawnSync(process.execPath, [cli, file], { encoding: "utf8" });
  };
  const text = "🛰️\nNamaste!\u001b[2J";
  const pcm = encode(text);
  const good = read(wave(pcm));
  assert.equal(good.status, 0);
  assert.equal(good.stdout, JSON.stringify(text) + "\n");
  for (const [input, reason] of [
    [wave(changeOneTone(pcm)), /checksum mismatch/],
    [wave(pcm).slice(0, 31), /unexpected postcard format/],
    [new Uint8Array(1024 * 1024 + 1), /exceeds 1 MiB/],
  ]) {
    const result = read(input);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, reason);
  }
});
