import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile,mkdtemp,writeFile,mkdir,symlink,rm} from 'node:fs/promises'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {run} from '../src/core/registry.js'
const examples=JSON.parse(await readFile(new URL('../examples/fixtures.json',import.meta.url),'utf8'))
test('listing duplicates keep the lowest price and budget includes exact boundary',()=>{
 const out=run('listings',{...examples.listings,budget:170000})
 assert.deepEqual(out.metrics,{Reviewed:4,Shortlisted:2,Duplicates:1,'Over budget':1})
 assert.equal(out.findings[0].title,'Studio with desk')
})
test('optional area filter is applied before deduplication and stats reflect shortlisted prices only',()=>{
 const r=run('listings',{budget:500,areaFilter:' ALMATY ',listings:[
  {title:'wrong area',area:'Astana',price:50,photoId:'same'},
  {title:'A',area:'Almaty',price:100,photoId:'same'},
  {title:'duplicate',area:'Almaty',price:200,photoId:'same'},
  {title:'B',area:'ALMATY',price:500},
  {title:'excluded',area:'Almaty',price:600}
 ]})
 assert.equal(r.metrics.Duplicates,1)
 assert.equal(r.metrics['Outside area'],1)
 assert.equal(r.metrics['Over budget'],1)
 assert.deepEqual(r.byArea,[{area:'Almaty',count:2,min:100,median:300,max:500}])
})
