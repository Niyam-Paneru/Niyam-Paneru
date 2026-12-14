import assert from "node:assert/strict";
import test from "node:test";
import {render} from "./systems/rv.js";
import {schedules} from "./systems/schedules.js";
import {tank} from "./systems/waves.js";
import {drawRelief,unpack} from "./systems/relief.js";

function reference({x=-.55, y=0, zoom=0}) {
  const out = new Uint8Array(64000);
  const step = Math.round(80/2**zoom);
  for (let i=0; i<out.length; i++) {
    const a = Math.round(x*8192)+(i%320-160)*step;
    const b = Math.round(y*8192)+(Math.floor(i/320)-100)*step;
    let re=0, im=0;
    for (let n=0; n<64; n++) {
      if (re*re+im*im >= 4*8192**2) { out[i]=n; break; }
      const next = Math.floor((re*re-im*im)/8192)+a;
      im=Math.floor(re*im/4096)+b;
      re=next;
    }
  }
  return out;
}

test("all five guest framebuffers match a direct fixed-point calculation",()=>{
  for(const zoom of [0,1,2,3,4]){
    const view = zoom ? {x:-.7436,y:-.1318,zoom} : {};
    const {pixels,count} = render(view);
    if(!zoom) assert.equal(count,21746849);
    const oracle=reference(view);
    assert.equal(pixels.length,oracle.length);
    assert.equal(pixels.findIndex((byte,i)=>byte!==oracle[i]),-1,"first mismatch at zoom "+zoom);
  }
});

test("program rejects invalid viewport registers and handles divergent points",()=>{
  for(const view of [{x:NaN},{y:Infinity},{zoom:-1},{zoom:1.2},{x:10}]){
    assert.throws(()=>render(view),RangeError);
  }
  const edge={x:4,y:3,zoom:0};
  assert.ok(render(edge).pixels.every(v=>v===1));
});

test("the ledger sees the same 84 distinct schedules before and after the fix",()=>{
  const lost=schedules(false), saved=schedules(true);
  const key=({start,timers,retry,replies})=>JSON.stringify([start,timers,retry,replies]);
  assert.equal(lost.length,84);
  assert.equal(new Set(lost.map(key)).size,84);
  assert.deepEqual(lost.map(key),saved.map(key));
  assert.deepEqual([18,25,29,36].map(n=>lost.filter(p=>p.total===n).length),[12,12,12,48]);
  for (const {timers,entries,retry,replies} of lost) {
    for(const [id,cost] of [["A",7],["B",11]]) {
      const resent=timers.indexOf("retry "+id)<timers.indexOf("ack "+id);
      assert.equal(retry.includes(id),resent);
      assert.equal(replies.includes(id),resent);
      assert.equal(entries.filter(n=>n===cost).length,resent ? 2 : 1);
    }
  }
  assert.ok(saved.every(p=>p.total===18 && p.entries.length===2));
});

test("the wave travels through the gaps, leaving the wall fixed",()=>{
  const shapes=[];
  for(const double of [false,true]){
    const model=tank(49,100,double);
    assert.equal(model.wall[100*320+131],Number(double));
    assert.equal(model.wall[66*320+131],Number(!double));
    assert.ok(model.advance(30).every((v,i)=>i%320<135 || v===0));
    const field=model.advance(750);
    assert.ok(field.every((v,i)=>model.wall[i] ? v===0 : Math.abs(v)<4));
    assert.ok(field.some((v,i)=>i%320>200 && Math.abs(v)>.001));
    shapes.push(field);
  }
  assert.ok(shapes[0].some((v,i)=>i%320>200 && Math.abs(v-shapes[1][i])>.001));
});

test("elevation decoding restarts each row and rejects broken tiles",()=>{
  const encoded=new Uint8Array(801*800);
  for(let row=0;row<800;row++){
    encoded.set([144,78,2,3],row*801); // 5000, 5001, 4999 metres
  }
  const grid=unpack(encoded);
  assert.deepEqual(Array.from(grid.slice(799,803)),[4999,5000,5001,4999]);
  assert.throws(()=>unpack(encoded.subarray(0,-1)));
  assert.throws(()=>unpack(Uint8Array.from([...encoded,0])));
  const image=new Uint8ClampedArray(160*90*4);
  drawRelief(image,160,90,grid);
  assert.ok(image.every((v,i)=>i%4!==3||v===255));
});
