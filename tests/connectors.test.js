import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseCsv} from '../src/connectors/csv.js'
test('CSV imports quoted title, CRLF, explicit currency and blank trailing rows',()=>{
 assert.deepEqual(parseCsv('listings','\uFEFFtitle,area,price,photoId\r\n"Room, spacious",Kaskelen,190000,x\r\n\r\n'),[{title:'Room, spacious',area:'Kaskelen',price:190000,photoId:'x'}])
})
test('Telegram sends only with valid configuration and returns generic delivery failures',async()=>{
 const {sendDigest,digest}=await import('../src/core/telegram.js')
 const message=digest({findings:[{title:'Studio',detail:'145000 KZT'}]})
 await assert.rejects(()=>sendDigest(message),/Configure/)
 const params={token:'12345:abcdefghijklmnopqrst',chat:'1234567'}
 await sendDigest(message,{...params,fetcher:async(url,opts)=>{
  assert.equal(new URL(url).origin,'https://api.telegram.org')
  const data=JSON.parse(opts.body);assert.equal(data.chat_id,params.chat);assert.match(data.text,/Studio/);assert.ok(!('parse_mode' in data))
  return {ok:true,json:async()=>({ok:true})}
 }})
 await assert.rejects(()=>sendDigest(message,{...params,fetcher:async()=>{throw Error(params.token)}}),/not confirmed/)
})
