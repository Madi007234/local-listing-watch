import {readFile} from 'node:fs/promises'
import {run,agents} from './core/registry.js'
import {parseCsv} from './connectors/csv.js'
import {digest,sendDigest} from './core/telegram.js'
const [cmd,arg,...extra]=process.argv.slice(2)
try{
 if(cmd==='listing-digest'&&arg){const report=run(agents[0].id,{budget:Number(process.env.ATLAS_BUDGET_KZT),listings:parseCsv(agents[0].id,await readFile(arg,'utf8'))});const text=digest(report);if(extra[0]==='--send'){await sendDigest(text,{token:process.env.ATLAS_TELEGRAM_TOKEN,chat:process.env.ATLAS_TELEGRAM_CHAT_ID});console.log('Telegram delivery confirmed.')}else if(extra.length)throw Error('Unknown flag.');else console.log(text)}
 else if(!cmd||cmd==='--help'){console.log('Usage: npm run cli -- INPUT.json | listing-digest CSV [--send]')}
 else{if(arg||extra.length)throw Error('Provide one input JSON file.');console.log(JSON.stringify(run(agents[0].id,JSON.parse(await readFile(cmd,'utf8'))),null,2))}
}catch(error){console.error(error.message);process.exitCode=1}
