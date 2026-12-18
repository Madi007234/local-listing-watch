import {InputError,obj} from './input.js'
import {listings} from '../agents/listings.js'
const rows=[
 ['listings','Listing Watch','Daily life','Shortlist listings by budget and remove likely duplicates.','◎',listings]
]
export const agents=rows.map(([id,name,category,description,icon])=>({id,name,category,description,icon}))
export function run(id,input){
 if(id!==agents[0].id)throw new InputError('Unknown workflow.')
 return listings(obj(input))
}
