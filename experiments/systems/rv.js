// A deliberately small RV32IM interpreter. A fixed guest program does all
// the fractal arithmetic. The host gives it viewport registers and colors
// each byte written to the video buffer. No executable input is accepted.
export const WIDTH = 320, HEIGHT = 200;
const UNIT = 8192; // Q13
const LIMIT = 64;

// Encoders for the only instructions used by the guest.
const op = (d, a, b, funct3 = 0, funct7 = 0) =>
  funct7 << 25 | b << 20 | a << 15 | funct3 << 12 | d << 7 | 0x33;
const add = (d,a,b) => op(d,a,b);
const sub = (d,a,b) => op(d,a,b,0,32);
const mul = (d,a,b) => op(d,a,b,0,1);
const addi = (d,a,n) => n << 20 | a << 15 | d << 7 | 0x13;
const srai = (d,a,n) => (1024 + n) << 20 | a << 15 | 5 << 12 | d << 7 | 0x13;
const sb = (b,a) => b << 20 | a << 15 | 0x23;
function branch(a,b,offset,kind) {
  const n = offset * 4;
  return ((n >> 12 & 1) << 31) | ((n >> 5 & 63) << 25) | b << 20 | a << 15 |
    kind << 12 | ((n >> 1 & 15) << 8) | ((n >> 11 & 1) << 7) | 0x63;
}
const blt = (a,b,n) => branch(a,b,n,4);
const bge = (a,b,n) => branch(a,b,n,5);
const ebreak = 0x00100073;

// c = (x2, x3). z = (x5, x6). x1 is the framebuffer pointer.
// Tests compare whole images against an independent fixed-point recurrence.
const rom = Uint32Array.of(
  add(3,0,21),         // 00   first row
  add(2,0,20),         // 01   row: first real coordinate
  addi(4,0,0),         // 02   pixel: iteration count
  addi(5,0,0),         // 03
  addi(6,0,0),         // 04
  // Check components before squaring. A divergent value could wrap at 32 bits.
  bge(5,27,17), blt(5,28,16), bge(6,27,15), blt(6,28,14), // 05–08
  mul(7,5,5),          // 09   loop: real²
  mul(8,6,6),          // 10   imag²
  add(9,7,8),          // 11
  bge(9,23,10),        // 12   escape if |z|² >= 4
  sub(7,7,8),          // 13
  mul(8,5,6),          // 14
  srai(7,7,13),        // 15
  srai(8,8,12),        // 16   twice real × imag
  add(5,7,2),          // 17
  add(6,8,3),          // 18
  addi(4,4,1),         // 19
  blt(4,24,-15),       // 20
  addi(4,0,0),         // 21   still bounded
  sb(4,1),             // 22   store escape count
  addi(1,1,1),         // 23
  add(2,2,22),         // 24
  blt(2,25,-23),       // 25
  add(3,3,22),         // 26
  blt(1,26,-26),       // 27
  ebreak               // 28
);

export function render({x=-.55,y=0,zoom=0}={}) {
  if (!Number.isFinite(x) || !Number.isFinite(y) || Math.abs(x)>4 || Math.abs(y)>3 ||
      !Number.isInteger(zoom) || zoom<0 || zoom>6) throw RangeError("invalid viewport");
  const r = new Int32Array(32);
  const pixels = new Uint8Array(WIDTH*HEIGHT);
  const step = Math.round(80 / 2 ** zoom);
  r[20] = Math.round(x*UNIT) - WIDTH/2 * step;
  r[21] = Math.round(y*UNIT) - HEIGHT/2 * step;
  r[22] = step;
  r[23] = 4 * UNIT * UNIT;
  r[24] = LIMIT;
  r[25] = r[20] + WIDTH * step;
  r[26] = pixels.length;
  r[27] = 2 * UNIT;
  r[28] = -r[27];
  let pc = 0, count = 0;
  while (++count <= 90000000) {
    const w = rom[pc >>> 2];
    const a = r[w >>> 15 & 31], b = r[w >>> 20 & 31];
    const rd = w >>> 7 & 31, f = w >>> 12 & 7;
    pc += 4;
    switch (w & 127) {
      case 0x13:
        r[rd] = f === 5 ? a >> (w >>> 20 & 31) : a + (w >> 20);
        break;
      case 0x33:
        r[rd] = w >>> 25 === 1 ? Math.imul(a,b) : w >>> 25 === 32 ? a-b : a+b;
        break;
      case 0x23:
        if (a < 0 || a >= pixels.length) throw RangeError("store outside display");
        pixels[a] = b;
        break;
      case 0x63:
        if (f === 4 ? a < b : a >= b) {
          const imm = (w >> 31 << 12) | (w >> 7 & 1) << 11 |
            (w >> 25 & 63) << 5 | (w >> 8 & 15) << 1;
          pc += imm - 4;
        }
        break;
      case 0x73:
        if (w === ebreak && r[1] === pixels.length) return { pixels, count, step: step/UNIT };
        throw Error("incomplete frame");
      default: throw Error("unexpected opcode");
    }
    r[0] = 0;
  }
  throw Error("instruction budget exceeded");
}
