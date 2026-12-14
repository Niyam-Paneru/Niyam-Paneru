import { test } from "node:test";
import assert from "node:assert/strict";
import { replayOrders, compileChoice, checkLine, changeWindow } from "./experiments.js";

test("the second order is delivered twice but can be applied once", () => {
  assert.deepEqual(replayOrders(false), { ledger: [7, 11, 11], total: 29 });
  assert.deepEqual(replayOrders(true), { ledger: [7, 11], total: 18 });
  assert.equal(replayOrders(false).total, 29);
});

test("only the selected WebAssembly branch traps, even after a previous trap", () => {
  const pick = compileChoice();
  assert.equal(pick(1), 7);
  assert.throws(() => pick(0), WebAssembly.RuntimeError);
  assert.equal(pick(-1), 7);
});

test("a newline adds one UTF-8 byte", () => {
  assert.deepEqual(checkLine(false), { length: 5, allowed: true });
  assert.deepEqual(checkLine(true), { length: 6, allowed: false });
});

test("additional observations narrow the interval without inventing an exact time", () => {
  const sparse = changeWindow(false);
  const restored = changeWindow(true);
  assert.equal(sparse.lastA, 1);
  assert.equal(sparse.minutes, 3);
  assert.equal(restored.lastA, 3);
  assert.equal(restored.minutes, 1);
  assert.equal(sparse.firstB, restored.firstB);
  assert.equal(sparse.readings[3], null);
});
