const {test}=require('node:test');
const assert=require('node:assert/strict');
const {compute,defaults}=require('./content.js');
test('two independent accepted sites include both parties and all supplier cost',()=>{
  const r=compute(defaults);
  assert.deepEqual(r.teams.map(t=>[t.cost,t.buyerCost,t.unitCost,t.margin]),[[15000,3200,15000,.25],[9000,1920,9000,.55]]);
  assert.equal(r.demand,36);assert.equal(r.capacity,8);assert.equal(r.deliverable,8);assert.equal(r.arr,96000);assert.equal(r.implementationBillings,160000);
});
test('annual demand is bounded by hours, slots and reachable purchasable sites',()=>{
  assert.equal(compute({...defaults,hours:120}).deliverable,2);
  assert.equal(compute({...defaults,hours:0}).deliverable,0);
  assert.equal(compute({...defaults,slots:1}).deliverable,1);
  assert.equal(compute({...defaults,accounts:1,sites:1}).deliverable,1);
  assert.equal(compute({...defaults,accounts:0}).arr,0);
});
test('increased second-site hours raise cost and reduce capacity',()=>{
  const r=compute({...defaults,bHours:240});
  assert.equal(r.teams[1].unitCost,27000);assert.equal(r.teams[1].margin,-.35);assert.equal(r.capacity,2);
});
test('no qualified result, no price and no capacity never yield precise margins',()=>{
  assert.equal(compute({...defaults,bAccepted:0}).teams[1].unitCost,null);
  assert.equal(compute({...defaults,bAccepted:0}).arr,0);
  for(const change of [{fee:0},{price:0},{hours:0},{slots:0}]) assert.equal(compute({...defaults,...change}).teams[1].margin,null);
  assert.equal(compute({...defaults,price:0}).arr,null);
  assert.equal(compute({...defaults,aAccepted:0}).teams[0].margin,null);
});
test('invalid inputs withhold results rather than retaining a stale snapshot',()=>{
  for(const change of [{bHours:0},{accounts:1.5},{rate:-1},{fee:NaN},{slots:Infinity},{bAccepted:2},{price:''}]) assert.equal(compute({...defaults,...change}),null);
  assert.equal(defaults.bHours,60);
});
