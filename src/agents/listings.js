import {arr,obj,str,num,round,tokens,summary} from '../core/input.js'
export function listings(input){
 const budget=num(input.budget,'budget')
 const rows=arr(input.listings,'listings').map(x=>{obj(x,'listing');return {title:str(x.title,'title',160),price:num(x.price,'price'),area:str(x.area,'area',100),photoId:typeof x.photoId==='string'?x.photoId.trim():''}})
 const seen=new Set();let duplicates=0,over=0
 const shortlist=rows.sort((a,b)=>a.price-b.price).filter(x=>{
  const key=x.photoId?'photo:'+x.photoId:'text:'+tokens(x.title).sort().join(' ')+'|'+tokens(x.area).join(' ')
  if(seen.has(key)){duplicates++;return false}seen.add(key)
  if(x.price>budget){over++;return false}return true
 })
 return summary('Listing shortlist',{Reviewed:rows.length,Shortlisted:shortlist.length,Duplicates:duplicates,'Over budget':over},shortlist.map(x=>({title:x.title,detail:x.area+' · '+round(x.price).toLocaleString('en')+' KZT',status:'shortlist'})),'Works on supplied listings. Photo IDs must be supplied; live collection and Telegram are not connected.')
}
