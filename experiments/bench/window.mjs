// node window.mjs > ../../assets/window.svg
// A tiny indexed framebuffer. Compose the desk back to front, then keep only
// the visible pixels. Stack equal scanline runs into rectangles for the SVG.
const W=432, H=136;
const rows=Array.from({length:H},()=>Array(W).fill('262536'));
let seed=218;
const random=()=>(seed=seed*16807%2147483647)/2147483647;
const pick=arr=>arr[Math.floor(random()*arr.length)];
function r(x,y,w,h,col) {
  const end=Math.min(W,Math.round(x+w));
  if(end<=0)return;
  for(let j=Math.max(0,Math.round(y)); j<Math.min(H,Math.round(y+h));j++)
    rows[j].fill(col,Math.max(0,Math.round(x)),end);
}
function line(x,y,toX,toY,c,n=1){
  const steps=Math.max(1,Math.abs(toX-x),Math.abs(toY-y));
  for(let i=0;i<=steps;i++) r(x+(toX-x)*i/steps,y+(toY-y)*i/steps,n,n,c);
}
function oval(x,y,w,h,c) {
  for(let j=-h;j<=h;j++){
    const d=Math.floor(w*Math.sqrt(1-j*j/(h+.4)**2));
    r(x-d,y+j,2*d+1,1,c);
  }
}
function box(x,y,w,h,c) {
  r(x+2,y,w-4,h,c);r(x+1,y+1,w-2,h-2,c);r(x,y+2,w,h-4,c);
}
const ink='191a29', wall='302d40', vio='464052', shade='242234', wood='725454', oak='a57765', light='e7cc94', cream='f9e9b8';
const leaf='50887b', lime='9cc68c', green='255157', mint='acd9bc';
const books=['44827c','aa6972','a68860','596489','86628a','518a94','7a875e'];

// Old walls and timber under a shelf.
r(0,0,W,H,wall);
for(let y=0;y<112;y+=8) r(0,y,W,1,'312d40');
r(0,0,226,30,'292639');r(0,26,205,5,'292637');
for(let i=0;i<320;i++)r(random()*226,random()*108,1+2*random(),1,pick(['393446','292639']));
for(let x=8;x<195;x+=27) r(x,0,1,33,'211e32');
r(0,21,214,5,ink);r(0,18,215,5,wood);r(0,18,215,1,oak);
for(const x of [12,163]){r(x,23,5,8,ink);r(x,23,3,7,'594250');line(x+1,32,x+11,23,ink,2)}
function shelf(x,y,end){
  while(x<end-4){
    const w=3+Math.floor(random()*6), h=10+Math.floor(random()*15), c=pick(books);
    r(x,y-h,w,h,ink);r(x+1,y-h,w-1,h-1,c);
    r(x+1,y-4,w-1,1,light);r(x+1,y-h+2,w-1,1,'49374e');
    if(w>5) r(x+3,y-h+4,1,h-10,light);
    x+=w;
  }
}
shelf(0,18,50);shelf(88,18,136);
function book(x,y,w,h,c) {
  box(x,y,w,h,ink);r(x+1,y,w-2,h-1,c);
  r(x+7,y+1,w-10,h-3,'d3b68a');r(x+8,y+2,w-10,1,'a6866a');
  r(x+3,y+1,1,h-2,light);
}
book(139,11,34,7,books[3]);book(136,5,34,6,books[2]);book(139,-2,32,7,leaf);
function vine(x,y,len,dir=1){
  let offset=0;
  for(let j=0;j<len;j+=4){
    const a=x+offset, sign=(j%8?-1:1)*dir;
    offset+=Math.round(2*random()-1);
    line(a,y+j,x+offset,y+j+4,green);
    const b=a+sign*4, t=y+j+3;
    oval(b,t,3,2,j%8?leaf:'427267');line(b,t+1,b+sign*2,t+3,leaf,2);
    line(a,t-2,b,t,lime);
  }
}
r(57,7,17,11,'975d66');r(61,7,9,10,'b77772');r(55,6,21,3,'cf9d81');
for(let x=51;x<78;x+=4)vine(x,-6,11);
vine(76,2,30);vine(52,3,26,-1);
vine(4,-1,65);vine(12,11,31);
r(195,1,17,17,wood);r(199,4,8,10,light);r(193,0,20,4,oak);
for(let x=188;x<218;x+=4)vine(x,-4,10);
vine(212,0,52);vine(187,1,34,-1);

// The window. Dusty blue sky, moon, snow, ridges and the last lights.
r(222,0,210,111,ink);r(225,0,205,106,wood);r(228,0,203,104,'383243');
r(231,0,198,102,'223653');
const sky=['293e5e','364f70','466586','59829d','7e9dac','a7bab2'];
for(let j=0;j<sky.length;j++){
  const y=6+j*8;
  r(231,y,198,84-y,sky[j]);
  for(let i=0;i<20;i++)r(231+random()*189,y-random()*2,random()*10,1,sky[j]);
}
for(let i=0;i<85;i++){
  const x=232+random()*192,y=1+random()*38;
  r(x,y,1,1,pick([cream,'8bbacf','b8c8c0']));
  if(i%20===0){r(x-1,y,3,1,cream);r(x,y-1,1,3,cream)}
}
oval(372,23,16,16,'526d87');oval(372,23,14,14,'7c99a4');oval(372,23,12,12,cream);
r(365,18,6,2,'f6dfae');r(363,20,5,2,'f6dfae');r(374,29,4,1,'eedbb2');
for(const [x,y,w] of [[232,37,32],[300,24,14],[342,32,26],[395,27,31],[368,41,43],[272,44,36]]){
  r(x,y,w,1,'aac2c5');r(x+5,y-2,w*.55,2,'83a8b7');r(x+11,y+2,w*.77,1,'a0bcc1');
}
for(const [x,h] of [[250,28],[269,37],[289,24],[316,29],[371,24],[395,32],[407,24]]){
  for(let j=-h;j<=h;j++){
    const a=73-h+Math.floor(Math.abs(j)*.92)+Math.floor(random()*3);
    const e=Math.floor(5*Math.sin(j*.54)+7+random()*3);
    r(x+j,a,1,91-a,j<0?'577b93':'405c78');
    if(a<58)r(x+j,a,1,Math.max(2,e-Math.abs(j)*.28),j<0?'d7e5d5':'90b6c2');
  }
}
for(let k=0;k<3;k++){
  for(let x=231;x<430;x++){
    const a=Math.round(61+k*9+Math.sin(x*.07+k)*5+2*Math.cos(x*.17)+random()*2);
    r(x,a,1,103-a,['436a7b','2d5064','243b51'][k]);
    for(let j=0;j<3;j++) if(random()>.7)r(x,a+random()*9,1,1,pick([light,mint,'cdc086']));
  }
}
for(let x=231;x<426;x+=9){
  const h=9+random()*21;
  r(x,101-h,10,h+1,'1b2c40');r(x-1,100-h,12,1,ink);
  for(let j=0;j<8;j++)r(x+2+j%2*4,103-h+Math.floor(j/2)*4,2,2,pick([ink,light,ink,'61808d']));
}
for(let j=0;j<3;j++){
  const y=63+j*7;
  r(346-j*2,y,7+j*4,23,ink);
  for(let k=0;k<7;k++)r(348-k-j*2,y+k,3+2*k+4*j,1,ink);
  r(340-j*2,y+5,19+j*4,2,ink);r(344-j*2,y+7,10+j*4,1,oak);
}
r(349,57,1,9,ink);r(348,60,3,2,light);
r(408,38,2,59,ink);r(401,41,16,2,ink);
for(const y of [41,45,51]){
  for(let x=243;x<432;x++){
    const t=(x-243)/165;
    r(x,y+30*(1-t)+26*t*(1-t),2,1,'233449');
  }
}
r(318,0,9,102,shade);r(320,0,2,102,oak);r(325,0,2,102,wood);
r(422,0,10,103,shade);r(422,0,2,103,oak);
r(221,98,211,10,ink);r(224,98,208,3,oak);r(225,101,207,4,wood);
for(let x=396;x<440;x+=10)vine(x,-6,9+Math.floor(random()*24));

// Work surface with angled light from the sill.
r(0,108,W,28,'5f4750');r(0,108,W,2,'956a5d');r(0,131,W,5,'382c3e');
for(let i=0;i<108;i++)r(random()*W,111+random()*19,random()*24,1,pick(['805b56','715054','503c47']));
r(0,129,W,1,oak);r(0,130,W,1,'977062');
book(-3,100,36,10,'647579');book(0,92,39,8,'9d606a');book(-2,86,34,7,'476678');
shelf(39,111,60);
book(62,105,55,8,books[0]);book(67,98,47,7,books[4]);
r(65,95,21,2,light);r(86,95,6,2,ink);
for(const x of [0,8,16,22])vine(x,81-Math.floor(random()*6),10);

// A chunky CRT with a little green prompt, and its keyboard.
oval(242,114,66,6,'422f43');
line(162,119,199,118,ink,2);line(199,118,220,110,ink,2);
box(217,98,49,15,ink);r(222,98,37,14,'86746a');r(225,106,29,3,'afa086');
box(208,109,67,7,ink);r(211,110,62,3,'bcaa8e');r(211,110,62,1,light);
box(201,47,86,61,ink);box(202,48,84,58,'776767');box(202,48,74,56,'aaa08b');
box(202,48,72,54,'dfcfaa');r(205,48,66,2,'fbefc9');r(202,51,2,46,'f2e2be');
r(277,50,7,53,'998578');r(276,51,2,52,'b5a08b');
for(let y=56;y<81;y+=3)r(279,y,6,1,'584756');
box(207,53,61,41,'8f7867');box(209,54,59,39,ink);
box(210,56,56,35,'152831');box(212,57,52,32,'204342');
for(let y=58;y<89;y+=2)r(214,y,47,1,'244947');
line(218,63,222,66,mint,2);line(222,67,218,70,mint,2);
r(226,70,6,2,mint);
for(const [x,y,n,c] of [[218,76,10,leaf],[230,76,18,'45736a'],[218,80,25,'47877b'],[245,80,6,'6aa485'],[218,84,8,lime]])r(x,y,n,1,c);
r(208,97,11,2,'948573');r(258,97,3,2,green);r(263,96,4,4,'958779');r(263,96,4,1,cream);
box(196,119,83,8,ink);box(197,117,80,8,'b4a28d');r(199,117,76,1,cream);
for(let y=0;y<3;y++)for(let j=0;j<15;j++)r(200+j*5-y,118+y*2,4,1,'766066');
r(218,122,29,1,'efe4bf');box(286,118,13,6,'352d3a');box(287,116,11,6,'d3bb99');r(292,116,1,3,wood);
line(292,116,292,110,ink);line(292,110,284,104,ink);

// Potted leaves, a tea mug and a cat with a total of zero open issues.
function plant(x,y){
  for(let i=0;i<12;i++){
    const dx=Math.round(random()*40)-20, dy=7+Math.floor(random()*35);
    line(x,y,x+dx,y-dy,green,2);
    const c=pick([leaf,green,'448075','355d59']);
    oval(x+dx,y-dy,4,6,c);
    line(x+dx-2,y-dy-6,x+dx+1,y-dy+1,lime);
  }
  r(x-13,y,26,16,ink);r(x-12,y+1,24,14,'865e62');r(x-9,y+1,16,14,'ab756b');
  r(x-15,y-2,30,5,ink);r(x-14,y-2,28,4,'cc967c');r(x-12,y-1,19,1,light);
  r(x-8,y+4,2,9,'d7a985');
}
plant(408,95);
oval(169,118,23,3,'412e40');box(175,97,12,14,ink);box(176,98,10,12,light);box(177,100,7,8,wall);
box(154,94,25,24,ink);box(155,96,23,21,'a18a7a');box(155,96,19,20,'dfc8a1');r(157,98,3,16,cream);
r(155,97,23,3,'ad8267');r(157,97,18,2,'493246');r(156,95,21,1,cream);
r(155,111,19,2,leaf);r(155,108,19,1,leaf);
r(164,103,4,4,green);r(163,104,6,2,green);
book(312,112,75,9,'3c6365');book(318,104,69,9,'9b6174');
oval(352,100,34,5,ink);
const fur='d9b48a', furShade='b28572', stripe='98696a';
oval(360,91,24,13,ink);oval(360,91,23,12,fur);oval(362,93,20,9,furShade);
for(let x=353;x<374;x+=7)line(x,80,x+2,83,stripe,2);
oval(360,97,13,5,light);
box(322,84,30,20,ink);box(323,85,28,18,fur);
for(const x of [324,342]){
  for(let i=0;i<10;i++){
    const a=x===324?x:x+8-i;
    r(a,78+i,i+2,1,ink);
    if(i>1)r(a+1,78+i,i,1,fur);
    if(i>5)r(a+3,78+i,i-4,1,'c38376');
  }
}
r(333,85,2,5,stripe);r(337,85,2,4,stripe);r(341,85,2,3,stripe);
r(326,94,5,1,ink);r(327,95,3,1,ink);r(342,94,5,1,ink);r(343,95,3,1,ink);
oval(336,99,7,3,cream);r(335,96,3,1,stripe);r(336,97,1,1,ink);
r(333,99,3,1,wood);r(337,99,3,1,wood);
line(327,98,317,96,cream);line(328,99,319,100,cream);line(345,98,353,97,cream);
oval(327,102,5,2,cream);oval(345,102,5,2,cream);
line(376,92,383,98,ink,6);line(383,98,376,108,ink,6);line(376,108,364,109,ink,6);
line(376,92,383,98,fur,4);line(383,98,376,108,fur,4);line(376,108,364,109,fur,4);
r(377,106,3,5,stripe);r(370,109,3,4,stripe);r(362,109,5,4,cream);

// Set the name in pixels. The smaller line stays as scalable text for narrow screens.
const type={
 N:'1100011/1110011/1111011/1101111/1100111/1100011/1100011',
 i:'11/00/11/11/11/11/11',
 y:'000000/000000/110011/110011/110011/110011/011111/000011/111110',
 a:'000000/000000/011110/000011/011111/110011/011111',
 m:'00000000/00000000/11011010/11111111/11011011/11011011/11011011',
 P:'111110/110011/110011/111110/110000/110000/110000',
 n:'000000/000000/111110/110011/110011/110011/110011',
 e:'000000/000000/011110/110011/111111/110000/011111',
 r:'00000/00000/11011/11100/11000/11000/11000',
 u:'000000/000000/110011/110011/110011/110011/011111',
};
function print(str,x,y,size,c){
  for(const char of str){
    if (char===' '){x+=size*4;continue}
    const glyph=type[char].split('/');
    glyph.forEach((row,j)=>[...row].forEach((v,i)=>{if(v==='1')r(x+size*i,y+size*j,size,size,c)}));
    x+=size*(glyph[0].length+1);
  }
}
print('Niyam Paneru',27,47,2,ink);
print('Niyam Paneru',27,45,2,cream);


const runs=new Map();
let above=new Map();
for(let y=0;y<H;y++){
  const next=new Map();
  for(let x=0;x<W;){
    const color=rows[y][x];let w=1;
    while(rows[y][x+w]===color)w++;
    const key=x+'-'+w+color;
    let segment=above.get(key);
    if(segment)segment.h++;
    else{
      segment={x,y,w,h:1};
      if(!runs.has(color))runs.set(color,[]);
      runs.get(color).push(segment);
    }
    next.set(key,segment);x+=w;
  }
  above=next;
}
const paths=[...runs].map(([c,blocks])=>'<path fill="#'+c+'" d="'+blocks.map(({x,y,w,h})=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z').join('')+'"/>');
console.log(`<svg xmlns="http://www.w3.org/2000/svg" width="1728" height="544" viewBox="0 0 432 136" shape-rendering="crispEdges">
<title>Niyam Paneru · Backend / Kathmandu</title>
<desc>At a desk overlooking moonlit rooftops, the terminal is awake. The cat is not.</desc>
<style>@media (prefers-reduced-motion:no-preference){
.steam{animation:steam 4s steps(6) infinite}
.second{animation-delay:-2s}
@keyframes steam{from{opacity:0;transform:translateY(3px)}40%{opacity:.7}to{opacity:0;transform:translateY(-6px)}}
.cursor{animation:blink 2s steps(1) infinite}
@keyframes blink{0%{opacity:0}50%{opacity:1}}
}</style>
${paths.join('\n')}
<text x="28" y="78" font-family="monospace" font-size="12" font-weight="bold" fill="#acd9bc" textLength="144" lengthAdjust="spacingAndGlyphs">BACKEND / KATHMANDU</text>
<path fill="#f5e3c3" opacity=".6" class="steam" d="M162 94v-5h2v-4h-2v-4h1v3h2v6h-2v4Z"/>
<path fill="#f5e3c3" opacity=".4" class="steam second" d="M169 93v-5h-2v-3h1v2h2v6Z"/>
<path fill="#204342" opacity="0" class="cursor" d="M226 70h6v2h-6Z"/>
</svg>`);
