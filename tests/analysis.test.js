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
