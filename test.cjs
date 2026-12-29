// Node.js 18+ · no network or build dependencies.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const page=fs.readFileSync(__dirname+'/index.html','utf8');
const blocks=Array.from(page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g),m=>m[1]);
assert.equal(blocks.length,2);
blocks.forEach(code=>new vm.Script(code));
assert.doesNotMatch(page,/<script[^>]+src=|fetch\(|XMLHttpRequest|localStorage|sessionStorage|\binnerHTML\b|<iframe/);
const box={};
vm.runInNewContext(blocks[0],box);
const {compare,toCSV}=box;
function near(x,y){assert.ok(Math.abs(x-y)<1e-7, x+' ≠ '+y)}
const old=[120,12,500,'g'],now=[114,10,500,'g'];
const example=compare(old,now,20);
near(example.gross,-.05);near(example.ratio,.14);near(example.change,280);near(example.amount,100);
near(compare([22,1,1,'kg'],[19,1,800,'g'],2).change,2.8);
near(compare([132,12,500,'mL'],[115,5,1,'L'],8).change,40);
near(compare([10,1,16,'oz'],[10,1,1,'lb'],2).change,0);
near(compare([10,1,1,'lb'],[10,1,453.59237,'g'],7).ratio,0);
near(compare([10,2,6,'ea'],[10,1,12,'ea'],7).ratio,0);
near(compare([10,1,1,'kg'],[2,1,500,'g'],3).change,-9);
assert.throws(()=>compare(old,[20,2,3,'L'],1),/mismatch/);
for(const bad of ['',' ','1,20','1e5','+3',-1,0,'Infinity',NaN,1e18,'1.1234567']){
  assert.throws(()=>compare([bad,1,1,'kg'],now,1));
  assert.throws(()=>compare(old,now,bad));
}
for(const bad of [[1,.2,1,'g'],[1,1,.3,'ea'],[2,1,6,'unknown'],[2,1,6,'__proto__']])assert.throws(()=>compare(bad,now,1),/bad/);
const csv=toCSV([[' =2+2','@abc','a,"b','面粉',-4]]);
assert.equal(csv,'\uFEFF"\' =2+2","\'@abc","a,""b","面粉","-4"');
for(let i=1;i<=500;i++){
  const a=[i+1,i,1,'kg'],b=[i+2,1,i*1000,'g'];
  near(compare(a,b,1).change,1);
  near(compare(b,a,1).change,-1);
  near(compare(b,b,7).change,0);
}
console.log('Pass: 1,500 comparisons, 3 examples, conversions, bounds and CSV checks');
