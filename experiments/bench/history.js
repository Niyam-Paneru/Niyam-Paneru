// A reversible second-order cellular automaton on a ring.
// Rule 30 supplies F. (a,b) -> (b, a XOR F(b)). XOR is its own inverse.
export function rule30(row) {
  const n = row.length;
  return row.map((value,i) => row[(i+n-1)%n] ^ (value | row[(i+1)%n]));
}

function mix(a,b) {
  const f = rule30(b);
  return a.map((bit,i) => bit ^ f[i]);
}

export function forward([a,b]) { return [b,mix(a,b)]; }
export function backward([a,b]) { return [mix(b,a),a]; }

export function seed(n=256) {
  const a = new Uint8Array(n), b = a.slice();
  b[0]=1;
  return [a,b];
}

export function walk(pair,count) {
  const step = count < 0 ? backward : forward;
  for (let i=0;i<Math.abs(count);i++) pair=step(pair);
  return pair;
}

export function distance(actual,expected) {
  let diff=0;
  for(let i=0;i<2;i++) actual[i].forEach((bit,k)=>{diff+=bit^expected[i][k];});
  return diff;
}
