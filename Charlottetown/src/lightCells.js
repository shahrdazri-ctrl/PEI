// Each baked cell owns a contiguous range in ao.bin. A newly modelled
// entrance can add several thousand vertices before an unrelated street.
// Use the bake's original offsets even when draw order or page size changes.
export function indexLightCells({samples,cells}={}){
 if(!samples?.length||!Array.isArray(cells))return null
 const index=new Map()
 let offset=0
 for(const cell of cells){
  if(!Array.isArray(cell)||cell.length!==6)return null
  const [key,n,x,y,z,radius]=cell
  if(typeof key!=='string'||!key||index.has(key)||!Number.isSafeInteger(n)||n<1||
    ![x,y,z,radius].every(Number.isFinite)||radius<0)return null
  index.set(key,{offset,cell})
  offset+=n
 }
 if(offset!==samples.length)return null
 return (key,count)=>{
  const prior=index.get(key)
  return prior?.cell[1]===count?prior:null
 }
}
