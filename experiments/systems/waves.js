// Second-order 2D wave equation with a rigid screen, two variable apertures
// and a damping layer on the outer boundary. Distances are in grid cells.
export const COLS = 320, ROWS = 200;
export function tank(x = 49, y = 100, double = true) {
  const n = COLS*ROWS;
  let prev = new Float32Array(n), field = new Float32Array(n), time = 0;
  const wall = new Uint8Array(n), loss = new Float32Array(n);
  const source = y*COLS+x;
  for (let i=0; i<n; i++) {
    const col = i%COLS, row = i/COLS | 0;
    const edge = Math.min(col,row,COLS-1-col,ROWS-1-row);
    const gap = double ? Math.abs(Math.abs(row-100)-34) : Math.abs(row-100);
    wall[i] = !edge || (Math.abs(col-131)<2 && gap>6);
    loss[i] = .999 - .25*Math.max(0,1-edge/22)**2;
  }
  function tick() {
    for (let i=COLS; i<n-COLS; i++) {
      if (wall[i]) continue;
      const u = field[i];
      const lap = field[i-1]+field[i+1]+field[i-COLS]+field[i+COLS]-4*u;
      prev[i] = u + (u-prev[i])*loss[i] + .42*lap;
    }
    prev[source] = Math.sin(++time*.245);
    const old=prev;
    prev=field;
    field=old;
  }
  return {wall, advance(steps=1) {
    for (let i=0; i<steps; i++) tick();
    return field;
  }};
}
