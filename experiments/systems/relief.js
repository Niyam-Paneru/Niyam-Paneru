// A front-to-back heightfield renderer. u runs across the view, v points at the camera.
export function drawRelief(pixels, w, h, dem, opts={}) {
  const {angle=214, span=495, cx=.727, cy=.335, scale=205, tilt=.119, centered=false, radius=.245, lines=false, fast=false} = opts;
  const a=angle*Math.PI/180, c=Math.cos(a), s=Math.sin(a), n=Math.sqrt(dem.length);
  const sample=(x,y)=>{
    const i=x|0, j=y|0, k=i+n*j, u=x-i, v=y-j;
    return (1-v)*(dem[k]*(1-u)+dem[k+1]*u)+v*(dem[k+n]*(1-u)+dem[k+n+1]*u);
  };
  let seed=4567;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
  const L=scale/h;
  const R=radius*h, sunX=w*(cx+.042), sunY=h*(cy+.085);
  // Vary the illumination across rock faces without changing measured elevations.
  function noise(x,y) {
    const ix=Math.floor(x), iy=Math.floor(y);
    const hash=(a,b)=>((Math.imul(Math.imul(a,15731)^Math.imul(b,8737), 73856093)>>>10)&2047)/2048;
    const u=x-ix, v=y-iy;
    return (hash(ix,iy)*(1-u)+hash(ix+1,iy)*u)*(1-v)+(hash(ix,iy+1)*(1-u)+hash(ix+1,iy+1)*u)*v-.5;
  }
  for(let i=0;i<w;i++){
    const u=span*(i/w-cx);
    const offX=n/2+u*c, offY=n/2+u*s;
    const shade = centered ? 1 : Math.min(1,Math.max(0, (i/w-.265)/.38));
    let ceiling=h, py=h, pl=0, pz=0;
    const step = fast ? 1.35 : .46;
    for(let v=337;v>=-305;v-=step) {
      const x=offX-v*s, y=offY+v*c;
      if(x<2||y<2||x>n-3||y>n-3)continue;
      const z=sample(x,y);
      const yy=h*cy+((8738-z)/32+v*tilt)/L;
      if (yy>=ceiling+7) {py=yy;continue;}
      const du=(sample(x+1,y)-sample(x-1,y))/64;
      const dv=(sample(x,y+1)-sample(x,y-1))/64;
      const dx=du*c+dv*s, dy=-du*s+dv*c, norm=Math.sqrt(1+dx*dx+dy*dy);
      const light=(.20+dx*.92+dy*.15)/norm;
      const illum=Math.max(0,light);
      const snow=Math.min(1,Math.max(0,1.6-(norm-1)*2.4+(z-6850)/1100));
      let lum=7+(snow*.71+.29)*(Math.min(1,illum*2.1)*165 + 89*Math.max(0,light));
      const fog=Math.min(1,Math.max(0,-v/200));
      lum = lum*(1-fog*.48)+65*fog;
      lum *= Math.max(0,Math.min(1,(285-v)/208));
      const top=Math.max(0,Math.round(yy));
      if(top<ceiling){
        for(let j=ceiling-1;j>=top;j--){
          const t=Math.min(Math.max(0,(j+.5-yy)/(py-yy)),1);
          const height=t*pz+(1-t)*z;
          const r=u + (height-6000)*.0035, depth=v+t*step;
          const detail = fast ? 0 : noise(r*1.85,depth*1.38)*.42 + noise(r*4,depth*3.3)*.29 + noise(r*8,depth*6)*.25;
          const rock=Math.max(.12, 1+detail*1.5);
          const intensity=lines ? 12+(height%80<15 ? (height%400<15?245:143):0)+lum*.17 : Math.max(2,(lum*(1-t)+pl*t)*rock+detail*82*Math.min(1,(300-v)/170));
          const k=(i+j*w)*4;
          const ink= Math.max(0,intensity*(.82+.32*rand()) * shade*(1-Math.max(0,(j/h-.68)*3.25)));
          const value=ink+8.6+rand()*5;
          pixels[k]=value*1.018;
          pixels[k+1]=value;
          pixels[k+2]=value*.975;
          pixels[k+3]=255;
        }
        ceiling=top;
      }
      py=yy;pl=lum;pz=z;
    }
    for(let j=0;j<ceiling;j++){
      const k=(i+j*w)*4;
      const d=Math.hypot(i-sunX,j-sunY)/R;
      const ink=8.6+rand()*5+shade*(j/h*14+Math.max(0,1.55-d)*14);
      const inside=d<1;
      const star=rand()>.9993?rand()*110:0;
      pixels[k]=inside?255-rand()*15:ink+star;
      pixels[k+1]=inside?64+rand()*31:ink+star;
      pixels[k+2]=inside?12+rand()*14:ink+star;
      pixels[k+3]=255;
    }
  }
}

// Each row starts with an absolute height followed by signed differences.
// The largest value in this tile needs two groups of seven bits.
export function unpack(bytes) {
  const out = new Uint16Array(800 * 800);
  let cursor = 0;
  for (let i=0; i<out.length; i++) {
    let code=bytes[cursor++];
    if (code&128) code=(code&127) | bytes[cursor++]<<7;
    const value=(i%800 ? out[i-1] : 0) + ((code>>>1) ^ -(code&1));
    if (value<4083 || value>8738 || cursor>bytes.length) throw Error("invalid elevation");
    out[i]=value;
  }
  if (cursor!==bytes.length) throw Error("trailing elevation data");
  return out;
}
