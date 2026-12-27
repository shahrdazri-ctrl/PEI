import { readFileSync } from 'node:fs'
import { indexLightCells } from '../src/lightCells.js'

function check(ok,detail){
 if(!ok)throw Error('Baked light check failed at '+detail)
}
const a=['street',3,1,2,3,4],b=['porch',2,5,6,7,1]
const samples=new Uint8Array([57,70,183,44,200])
const lookup=indexLightCells({cells:[a,b],samples})
check(!lookup('new',3)&&!lookup('street',4),'added or changed geometry')
check(lookup('porch',2).cell===b&&samples[lookup('porch',2).offset]===44,'old offset')
check(lookup('street',3).offset===0,'reordered batches')
for(const broken of [
 {},{samples},{samples,cells:[a]},{samples,cells:[b,b]},
 {samples,cells:[a,['street',2,0,0,0,5]]},
 {samples,cells:[a,['porch',2,NaN,0,0,1]]},
 {samples,cells:[a,['porch',2,1,0,0,-1]]},
 {samples,cells:[a,['porch',2]]},{samples,cells:[null]}
])check(indexLightCells(broken)===null,'invalid bake')

const cells=JSON.parse(readFileSync(new URL('../assets/cells.json',import.meta.url),'utf8'))
const data=readFileSync(new URL('../assets/ao.bin',import.meta.url))
const current=indexLightCells({samples:data,cells})
check(current,'published light buffer')
let offset=0
for(const cell of cells){
 const entry=current(cell[0],cell[1])
 check(entry.cell===cell&&entry.offset===offset,cell[0])
 offset+=cell[1]
}
check(offset===data.length,'last cell')
console.log('Verified',cells.length,'baked geometry cells and',offset,'sample offsets')
