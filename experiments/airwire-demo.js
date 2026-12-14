import { writeFileSync } from "node:fs";
import { encode, decode, wave } from "./airwire.js";

const clean = encode("Namaste from Kathmandu");
console.log("Decoded:", decode(clean));
if (process.argv.includes("--save")) {
  writeFileSync("postcard.wav", wave(clean), { flag: "wx" });
  console.log("Wrote postcard.wav");
}

// Replace the second tone of N with the corresponding tone of O.
const damaged = clean.slice();
damaged.set(encode("O").subarray(640, 1280), 640);
try {
  decode(damaged);
  throw Error("damaged frame accepted");
} catch (error) {
  if (error.message !== "checksum mismatch") throw error;
  console.log("Changed one tone:", error.message);
}
