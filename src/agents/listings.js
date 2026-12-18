import {arr,obj,str,num,round,tokens,summary} from '../core/input.js'
export function listings(input){
 const budget=num(input.budget,'budget')
 const rows=arr(input.listings,'listings').map(x=>{obj(x,'listing');return {title:str(x.title,'title',160),price:num(x.price,'price'),area:str(x.area,'area',100),photoId:typeof x.photoId==='string'?x.photoId.trim():''}})
 const normalize=value=>value.toLowerCase().normalize('NFKC')
 const areaQuery=input.areaFilter===undefined||input.areaFilter===''?'':normalize(str(input.areaFilter,'area filter',100))
 const areas=new Map()
 const seen=new Set();let duplicates=0,over=0,excluded=0
 const shortlist=rows.sort((a,b)=>a.price-b.price).filter(x=>{
  if(areaQuery&&!normalize(x.area).includes(areaQuery)){excluded++;return false}
  const key=x.photoId?'photo:'+x.photoId:'text:'+tokens(x.title).sort().join(' ')+'|'+tokens(x.area).join(' ')
  if(seen.has(key)){duplicates++;return false}seen.add(key)
  if(x.price>budget){over++;return false}return true
 })
 for(const row of shortlist){
  const key=normalize(row.area)
  if(!areas.has(key))areas.set(key,{area:row.area,prices:[]})
  areas.get(key).prices.push(row.price)
 }
 const byArea=[...areas.values()].map(({area,prices})=>{
  const middle=Math.floor(prices.length/2)
  const median=prices.length%2?prices[middle]:(prices[middle-1]+prices[middle])/2
  return {area,count:prices.length,min:round(prices[0]),median:round(median),max:round(prices.at(-1))}
 })
 return {...summary('Listing shortlist',{Reviewed:rows.length,Shortlisted:shortlist.length,Duplicates:duplicates,'Over budget':over,...(areaQuery?{'Outside area':excluded}:{})},shortlist.map(x=>({title:x.title,detail:x.area+' · '+round(x.price).toLocaleString('en')+' KZT',status:'shortlist'})),'Works on supplied listings. Photo IDs must be supplied, and this report does not collect listings or send messages.'),byArea}
}
