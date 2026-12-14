// Decode a saved Airwire file in a fresh process, without the original text.
import { openSync, closeSync, readSync } from "node:fs";
import { readPostcard, receive } from "./receiver.js";

function readFile(path) {
  const limit = 1024 * 1024;
  const buffer = new Uint8Array(limit + 1);
  const fd = openSync(path, "r");
  try {
    let size = 0;
    while (size <= limit) {
      const n = readSync(fd, buffer, size, buffer.length - size);
      if (!n) return buffer.buffer.slice(0, size);
      size += n;
    }
    throw Error("postcard exceeds 1 MiB");
  } finally {
    closeSync(fd);
  }
}

if (process.argv.length !== 3) {
  console.error("Usage: node read-wav.js postcard.wav");
  process.exitCode = 2;
} else {
  try {
    const text = receive(readPostcard(readFile(process.argv[2])));
    console.log(JSON.stringify(text));
  } catch (error) {
    console.error("Cannot read Airwire postcard:", error.code || error.message);
    process.exitCode = 1;
  }
}
