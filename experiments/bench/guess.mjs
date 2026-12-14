// Tiny public experiment in instruction discovery. Every function maps five
// bits to five bits. The learner can ask the device for one output at a time.
import {pathToFileURL} from "node:url";

export const inputs = Array.from({length:32},(_,i)=>i);
export const programs = [];
const seen = new Set();
for(let rotate=0;rotate<5;rotate++){
  for(let add=0;add<8;add++){
    for(let mask=0;mask<8;mask++){
      const table=inputs.map(x=>{
        const rotated = (x << rotate | x >>> (5-rotate)) & 31;
        return ((rotated+add)&31)^mask;
      });
      const id=table.join(",");
      if(!seen.has(id)){
        programs.push({rotate,add,mask,table});
        seen.add(id);
      }
    }
  }
}

// Choose the question that minimizes expected survivors under a uniform
// prior on distinct functions. Smallest input breaks a tie.
export function discover(ask) {
  const queries=[];
  let pool=programs;
  while(pool.length>1) {
    let choice, best=Infinity;
    for(const x of inputs) {
      const counts=new Uint16Array(32);
      for(const p of pool) counts[p.table[x]]++;
      const score=counts.reduce((s,n)=>s+n*n,0);
      if(score<best) { best=score; choice=x; }
    }
    const answer=ask(choice);
    pool=pool.filter(p=>p.table[choice]===answer);
    queries.push({input:choice,answer,candidates:pool.length});
  }
  return {queries,match:pool[0]};
}

export function counterexample() {
  const device=programs[137].table;
  const transcript=discover(x=>device[x]);
  const unasked=inputs.filter(x=>!transcript.queries.some(q=>q.input===x));
  const [x,y]=unasked.slice(-2);
  const altered=device.slice();
  [altered[x],altered[y]]=[altered[y],altered[x]];
  const replay=discover(i=>altered[i]);
  return {device,altered,transcript,replay,x,y};
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const {device,altered,transcript,replay,x,y}=counterexample();
  console.log("Starting with", programs.length, "possible five-bit programs.");
  console.table(transcript.queries);
  console.log("One candidate left. Time to print the certificate?");
  console.log("I swapped the answers to two questions it never asked.",x,y);
  console.log("Did the learner change its mind?",replay.match===transcript.match?"No.":"Yes.");
  console.log("Try input",x,"on both devices. You get",device[x],"and",altered[x]+".");
}
