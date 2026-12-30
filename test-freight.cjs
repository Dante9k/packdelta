const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/freight.html','utf8');
const {calc}=vm.runInNewContext(source.split('<script id="engine">')[1].split('</script>')[0]+';({calc})');
let a={amount:120,count:12,size:500,unit:'g',goods:600,fee:12};
let b={amount:114,count:10,size:500,unit:'g',goods:570,fee:28.5};
function near(a,b){assert.ok(Math.abs(a-b)<1e-7,[a,b])}
let q=calc(a,b,100);near(q.product,280);near(q.shipping,74);near(q.delta,354);near(q.prices[1].total,23.94);
const c={amount:48,count:6,size:1,unit:'L',goods:240,fee:6};
const d={...c,count:8,size:750,unit:'mL',fee:24};
near(calc(c,d,100).delta,60);near(calc(c,d,100).product,0);
assert.equal(calc(a,c,1).error,'unit');assert.equal(calc(a,{...a,goods:1},2).error,'invoice');
assert.equal(calc(a,{...a,fee:-1},2).error,'fee');assert.equal(calc(a,b,NaN).error,'qty');
assert.equal(calc(a,{...a,count:1.1},3).error,'count');
for(let j=1;j<=400;j++){const v={...b,size:130+j,fee:j/5};let f=calc(a,v,j);near(f.delta, f.product+f.shipping);near(calc(v,a,j).delta,-f.delta);near(calc(v,v,j).delta,0)}
new vm.Script(source.split('<script>')[1].split('</script>')[0]);
const nodes={},events={};
function element(name){
 return {set id(k){nodes[k]=this},children:[],options:[],value:'',
   get valueAsNumber(){return this.value===''?NaN:Number(this.value)},
   append(e){this.children.push(e)},add(o){this.options.push(o)},
   replaceChildren(){this.children=[]},setAttribute(){},removeAttribute(){}}
}
for(const [,key] of source.matchAll(/ id="([^"]+)"/g))nodes[key]=element();
const env={document:{documentElement:{},getElementById:k=>nodes[k],createElement:element,
 querySelectorAll:()=>Object.values(nodes),addEventListener:(k,cb)=>events[k]=cb},
 location:{hash:'#zh'},Option:class{constructor(text,value){this.text=text;this.value=value}}};
vm.runInNewContext(source.split('<script id="engine">')[1].split('</script>')[0]+'\n'+source.split('<script>')[1].split('</script>')[0],env);
assert.equal(nodes.result.textContent,'CNY +354.00');
nodes.language.onclick();assert.equal(env.document.documentElement.lang,'en');
nodes.oil.onclick();assert.equal(nodes.result.textContent,'CNY +60.00');
nodes.money.value='USD';events.input({target:{id:'money'}});assert.equal(nodes.result.textContent,'USD +60.00');
nodes.unit1.value='kg';events.input({target:nodes.unit1});assert.equal(nodes.panel.hidden,true);
nodes.clear.onclick();assert.equal(nodes.result.textContent,'—');
nodes.pasta.onclick();assert.equal(nodes.panel.hidden,false);assert.equal(nodes.rows.children.length,4);
console.log('OK. 400 comparisons, two reference invoices, invalid inputs, language and example switching');
