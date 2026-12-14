// A print made from successive states of the same machine as the rewind demo.
// Run node cover.mjs > print.svg to regenerate it. No packages or external fonts.
import { backward, seed, walk } from "./history.js";

const paper="#d0fa59", ink="#15180f";
const letters={
 N:"M0 10V0H2.6L5.25 5.2V0H8V10H5.4L2.75 4.8V10Z",
 I:"M0 0H3V10H0Z",
 Y:"M0 0H3.1L4.3 3.65L5.5 0H8.6L5.8 6.75V10H2.8V6.75Z",
 A:"M0 10L2.35 0H6.45L8.8 10H5.7L5.42 8.25H3.34L3.06 10ZM3.68 6.1H5.06L4.37 2.27Z",
 M:"M0 10V0H3.65L5 4.65L6.35 0H10V10H7.28V4.9L5.92 9.15H4.08L2.72 4.9V10Z",
 P:"M0 0H6.6L8 1.4V5.75L6.6 7.15H3V10H0ZM3 2.4V4.75H4.7L5 4.45V2.7L4.7 2.4Z",
 E:"M0 0H7.1V2.4H3V3.81H6.7V6.11H3V7.6H7.2V10H0Z",
 R:"M0 0H6.6L8 1.4V5.2L6.9 6.3L8.7 10H5.45L4.08 6.7H3V10H0ZM3 2.4V4.4H4.7L5 4.1V2.7L4.7 2.4Z",
 U:"M0 0H3V7.17L3.37 7.55H4.63L5 7.17V0H8V8.5L6.5 10H1.5L0 8.5Z"
};
const widths={N:8,I:3,Y:8.6,A:8.8,M:10,P:8,E:7.2,R:8.7,U:8};
function heading(word,y,width){
  let x=0, paths="";
  for(const c of word){
    paths+='<path transform="translate('+x.toFixed(2)+' 0)" d="'+letters[c]+'"/>';
    x+=widths[c]+.49;
  }
  return '<g transform="translate(57 '+y+') scale('+(width/(x-.49))+' 15.7)">'+paths+'</g>';
}
const {cos,sin,PI}=Math, tau=PI*2;
const fmt=x=>x.toFixed(1);
function position(t) {
  const u=sin(t)+2*sin(2*t), v=cos(t)-2*cos(2*t);
  return [1223+(u*.94-v*.342)*94, 204+(u*.342+v*.94)*97,-sin(3*t)*124];
}
// Build an orthonormal frame along a trefoil and project its tube to XY.
function point(theta, phi) {
  const [x,y,z]=position(theta);
  const [x1,y1,z1]=position(theta+.0001);
  const dir=Math.atan2(y1-y,x1-x);
  const tilt=Math.atan2(z1-z,Math.hypot(y1-y,x1-x));
  const normal=[
    -sin(dir)*sin(phi)-cos(dir)*sin(tilt)*cos(phi),
     cos(dir)*sin(phi)-sin(dir)*sin(tilt)*cos(phi),
     cos(tilt)*cos(phi)
  ];
  return [x+normal[0]*81, y+normal[1]*81, z+normal[2]*81, normal];
}
function ribbon() {
  const slices=256, around=24, strips=[];
  let rows=walk(seed(),287);
  for(let i=0;i<slices;i++){
    const t=i*tau/slices;
    const lo=t-PI/slices, hi=t+PI/slices;
    for(let j=0;j<around;j++){
      const phi=(j+.5)*PI/around-PI/2;
      const [x,y,z,n]=point(t,phi);
      const p=phi-PI/(2*around), q=phi+PI/(2*around);
      const corners=[point(lo,p),point(hi,p),point(hi,q),point(lo,q)];
      let face='<path d="M'+corners.map(([a,b])=>fmt(a)+' '+fmt(b)).join(' ')+'Z"/>';
      const bright=Math.max(0,.39-.24*n[0]-.73*n[1]+.27*n[2]);
      const on=rows[1][j*4];
      const r=Math.min(4.7,.28+3.0*bright+1.55*on);
      if(r>.85) face+='<ellipse transform="translate('+fmt(x)+' '+fmt(y)+') rotate('+fmt(Math.atan2(n[0],-n[1])*360/tau)+')" rx="'+fmt(r)+'" ry="'+fmt(r*n[2])+'" fill="'+paper+'" stroke="none"/>';
      strips.push({z,face});
    }
    rows=backward(rows);
  }
  return '<g stroke="'+ink+'" stroke-width="1.1" stroke-linejoin="round">'+strips.sort((a,b)=>a.z-b.z).map(s=>s.face).join("\n")+'</g>';
}
console.log('<svg xmlns="http://www.w3.org/2000/svg" width="1560" height="472" viewBox="0 0 1560 472" fill="'+ink+'" fill-rule="evenodd">');
console.log('<rect width="1560" height="472" fill="'+paper+'"/>');
console.log(heading("NIYAM",48,603),heading("PANERU",219,744));
console.log('<text x="61" y="431" font-family="monospace" font-weight="bold" font-size="27" letter-spacing="2.2">BACKEND + SYSTEMS  /  KATHMANDU, NP</text>');
console.log(ribbon(),'</svg>');
