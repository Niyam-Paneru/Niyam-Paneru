// Four stand-alone teaching examples. Each uses a tiny, invented input.
export function replayOrders(rememberAfterRestart) {
  const ledger = [];
  const processed = new Set();
  function receive(id, amount) {
    if (processed.has(id)) return;
    ledger.push(amount);
    processed.add(id);
  }
  receive("A", 7);
  receive("B", 11);
  // A timeout queued B again. The ledger survives either kind of restart.
  if (!rememberAfterRestart) processed.clear();
  receive("B", 11);
  return { ledger, total: ledger.reduce((sum, amount) => sum + amount, 0) };
}

// A fixed WebAssembly module, with no imports, memory, loops or user code.
// (func (export "pick") (param i32) (result i32)
//   local.get 0  if (result i32)  i32.const 7
//   else  i32.const 1  i32.const 0  i32.div_s  end)
const bytes = new Uint8Array([
  0, 97, 115, 109, 1, 0, 0, 0,
  1, 6, 1, 96, 1, 127, 1, 127,
  3, 2, 1, 0,
  7, 8, 1, 4, 112, 105, 99, 107, 0, 0,
  10, 17, 1, 15, 0, 32, 0, 4, 127, 65, 7, 5, 65, 1, 65, 0, 109, 11, 11,
]);

export function compileChoice() {
  const module = new WebAssembly.Module(bytes);
  return new WebAssembly.Instance(module).exports.pick;
}

export function checkLine(includeNewline) {
  const line = includeNewline ? "READY\n" : "READY";
  const length = new TextEncoder().encode(line).length;
  // Only the length of a sample stdout write is checked here.
  const observed = new Set([5]);
  return { length, allowed: observed.has(length) };
}

export function changeWindow(restoreReading) {
  // Each index is a minute after 09:00. No interpolation over missing data.
  const readings = ["A", "A", null, null, "B", "B"];
  if (restoreReading) readings[3] = "A";
  const firstB = readings.indexOf("B");
  const lastA = readings.lastIndexOf("A", firstB - 1);
  return { readings, lastA, firstB, minutes: firstB - lastA };
}
