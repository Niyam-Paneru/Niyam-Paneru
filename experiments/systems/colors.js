// The guest only writes iteration counts. Palette changes cannot change the program.
const palette = [
  [5,12,14], [8,37,43], [6,82,91], [18,142,149], [99,219,201],
  [233,255,198], [185,232,110], [30,146,122], [7,93,108], [10,49,59]
];
export function fractalColor(out, pixels) {
  let i=0;
  for (const n of pixels) {
    const t=n ? (Math.log(1+n)*4.8-4.5+10)%10 : 0;
    const a=palette[Math.floor(t)], b=palette[(Math.floor(t)+1)%palette.length];
    for(let k=0;k<3;k++) out[i++]=a[k]+(b[k]-a[k])*(t%1);
    out[i++]=255;
  }
}

// Shade a water surface from the slope and a blue height ramp.
export function waveColor(out, field, wall) {
  for(let i=0,k=0;i<field.length;i++) {
    if(wall[i]) {
      out[k++]=161; out[k++]=194; out[k++]=234; out[k++]=255;
      continue;
    }
    const gain= i%320<131 ? 14 : 62;
    const x=(field[i+1]-field[i-1])*gain, y=(field[i+320]-field[i-320])*gain;
    const light = (.62-.64*x-.45*y)/Math.sqrt(1+x*x+y*y);
    const reflection = Math.max(0,light);
    const d=Math.min(1,Math.abs(field[i])*gain*.6);
    const specular=reflection**12;
    out[k++] = 3 + 170*specular + d*19;
    out[k++] = 9 + 105*reflection*reflection + 170*specular + d*43;
    out[k++] = 38 + 212*reflection + d*118;
    out[k++] = 255;
  }
}
