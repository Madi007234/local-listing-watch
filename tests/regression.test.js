import {test} from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {makeServer} from '../src/server.js'
import {listings} from '../src/agents/listings.js'
import {parseCsv} from '../src/connectors/csv.js'
const row=(title,price,area='Center',photoId)=>({title,price,area,photoId})

test('zero budget accepts free records and excludes nonzero prices',()=>{
 const r=listings({budget:0,listings:[row('Free',0),row('Paid',1)]})
 assert.equal(r.metrics['Over budget'],1)
 assert.deepEqual(r.byArea,[{area:'Center',count:1,min:0,median:0,max:0}])
})
test('compatibility normalization applies to area filtering and statistics',()=>{
 const records=[row('First',100,'ＡＬＭＡＴＹ'),row('Second',300,'Almaty'),row('Third',700,'almaty')]
 const r=listings({budget:1000,areaFilter:'  ALMATY ',listings:records})
 assert.equal(r.metrics['Outside area'],0)
 assert.deepEqual(r.byArea,[{area:'ＡＬＭＡＴＹ',count:3,min:100,median:300,max:700}])
})
test('area names which resemble object prototype keys are safe group keys',()=>{
 const r=listings({budget:100,listings:[row('A',3,'__proto__'),row('B',5,'constructor')]})
 assert.deepEqual(r.byArea.map(x=>[x.area,x.median]),[['__proto__',3],['constructor',5]])
})
test('CSV input is filtered and area medians include only deduplicated in-budget prices',()=>{
 const rows=parseCsv('listings',['title,area,price,photoId','A,Center,10.01,x','Duplicate,Center,12,x','B,Center,10.03,y','Over,Center,20,z'].join('\n'))
 const r=listings({budget:10.03,listings:rows})
 assert.equal(r.metrics.Duplicates,1)
 assert.equal(r.metrics['Over budget'],1)
 assert.equal(r.byArea[0].median,10.02)
})
test('non-string and whitespace-only area filters are rejected',()=>{
 for(const areaFilter of [42,null,'  '])assert.throws(()=>listings({budget:10,areaFilter,listings:[row('A',3)]}))
})
test('HTTP area filter with no results returns an empty shortlist and no fabricated statistics',async()=>{
 const server=makeServer({model:false}).listen(0,'127.0.0.1')
 try{
  await once(server,'listening')
  const r=await fetch('http://127.0.0.1:'+server.address().port+'/api/run/listings',{
   method:'POST',headers:{'content-type':'application/json'},
   body:JSON.stringify({input:{budget:500,areaFilter:'East',listings:[row('A',100,'West')]}})
  })
  assert.equal(r.status,200)
  const out=await r.json()
  assert.equal(out.metrics['Outside area'],1)
  assert.equal(out.metrics.Shortlisted,0)
  assert.deepEqual(out.byArea,[])
  assert.deepEqual(out.findings,[])
 }finally{await new Promise(resolve=>server.close(resolve))}
})
