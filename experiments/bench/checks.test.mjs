import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {decode, expose, scores, read, repair} from "./model.js";
import {forward, backward, walk, seed, distance} from "./history.js";
import {decide} from "./attention.js";
import {programs, discover, inputs, counterexample} from "./guess.mjs";

const raw=JSON.parse(readFileSync(new URL("digits.json",import.meta.url)));
const copy=JSON.stringify(raw);
const edited=repair(raw);
const evaluation=raw.evaluation.map(([label,s])=>[label,decode(s)]);
const methods=["raw","min","edit","vote"];
test("11 real weight changes, no writes to the original, all 12 rows sum to zero",()=>{
  assert.equal(JSON.stringify(raw),copy);
  assert.equal(edited.first.filter((row,i)=>row[0]!==raw.first[i][0]).length,11);
  for (const [i,row] of edited.first.entries()) {
    assert.equal(row.reduce((s,v)=>s+v),0);
    assert.deepEqual(row.slice(1),raw.first[i].slice(1));
  }
});

test("correct counts and regressions against clean predictions on all 400 digits",()=>{
  assert.equal(evaluation.length,400);
  const rows=[
    // light, dead pixels, uneven, correct totals, lost clean successes
    [0,0,false,[368,368,368,368],[0,0,0,0]],
    [32,0,false,[40,368,368,368],[336,0,0,0]],
    [32,1,false,[40,40,40,368],[336,336,336,0]],
    [32,2,false,[40,40,40,40],[336,336,336,336]],
    [32,0,true,[42,270,270,256],[334,103,103,122]]
  ];
  for (const [brightness,dead,uneven,totals,lost] of rows) {
    const counts=[0,0,0,0], failures=counts.slice();
    for (const [label,original] of evaluation) {
      const clean=read(raw,edited,original,"raw");
      const input=expose(original,brightness,dead,uneven);
      methods.forEach((key,i)=>{
        const ok=read(raw,edited,input,key)===label;
        if(ok) counts[i]++;
        if(!ok && clean===label) failures[i]++;
      });
    }
    assert.deepEqual(counts,totals);
    assert.deepEqual(failures,lost);
  }
});

test("all 400 score vectors match, including intermediate brightness settings",()=>{
  for (const [,input] of evaluation) {
    assert.deepEqual([input[0],input[32],input[39]],[0,0,0]);
    const expected=scores(raw,input);
    for (let delta=0;delta<=32;delta++) {
      assert.deepEqual(scores(edited,input.map(v=>v+delta)),expected);
    }
  }
});

test("lookup edit leaves quotation alone and breaks at 55 identical hints",()=>{
  for(const copies of [1,54,55,64]){
    assert.equal(decide({edited:true,copies}).answer,copies<55?105:104);
    assert.equal(decide({copies}).answer,104);
    assert.deepEqual(decide({edited:true,quote:true,copies}),decide({edited:false,quote:true,copies}));
  }
  for(const copies of [-1,0,65,1.5,NaN]) assert.throws(()=>decide({copies}),RangeError);
});

test("rewind from every pair of 4-bit rows and the actual 108-step example",()=>{
  const row=x=>Uint8Array.from([0,1,2,3],i=>(x>>i)&1);
  for(let x=0;x<256;x++){
    const state=[row(x),row(x>>4)];
    assert.deepEqual(backward(forward(state)),state);
  }
  const start=seed();
  const end=walk(start,108);
  assert.equal(distance(walk(end,-108),start),0);
  end[1][19]^=1;
  assert.equal(distance(walk(end,-108),start),169);
});

test("all 320 instruction tables are identifiable inside the pool",()=>{
  assert.equal(programs.length,320);
  for(const target of programs) {
    assert.equal(new Set(target.table).size,32);
    const {match,queries}=discover(x=>target.table[x]);
    assert.equal(match,target);
    assert.ok(queries.length<=inputs.length);
  }
  assert.equal(discover(()=>-1).match,undefined);
});

test("a unique match can still be wrong outside the pool",()=>{
  const {device,altered,transcript,replay}=counterexample();
  assert.deepEqual(transcript,replay);
  assert.deepEqual(transcript.queries.map(q=>q.candidates),[13,2,1]);
  assert.equal(device[30],29);
  assert.equal(altered[30],1);
  assert.equal(new Set(altered).size,32);
  assert.ok(programs.every(p=>p.table.some((x,i)=>x!==altered[i])));
});
