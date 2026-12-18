export function digest(report){
 const rows=report.findings.slice(0,8).map(x=>'• '+x.title.replace(/[\r\n]+/g,' ')+' · '+x.detail.replace(/[\r\n]+/g,' '))
 return ['Atlas listing shortlist',...rows,rows.length?'':'No matching listings.'].filter(Boolean).join('\n').slice(0,3400)
}
export async function sendDigest(message,{token,chat,fetcher=fetch}={}){
 if(typeof token!=='string'||!/^\d{5,16}:[\w-]{20,100}$/.test(token)||typeof chat!=='string'||! /^-?\d{5,17}$/.test(chat))throw Error('Configure ATLAS_TELEGRAM_TOKEN and ATLAS_TELEGRAM_CHAT_ID before sending.')
 try{
  const r=await fetcher('https://api.telegram.org/bot'+token+'/sendMessage',{
   method:'POST',headers:{'content-type':'application/json'},redirect:'error',signal:AbortSignal.timeout(10000),
   body:JSON.stringify({chat_id:chat,text:message,link_preview_options:{is_disabled:true}})
  })
  if(!r.ok||!(await r.json()).ok)throw Error('Rejected')
 }catch{throw Error('Telegram delivery was not confirmed. Check the chat before retrying.')}
}
