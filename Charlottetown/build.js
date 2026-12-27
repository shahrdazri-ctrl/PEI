import {buildSync} from "esbuild"
import fs from "node:fs"
import path from "node:path"
import {deflateSync} from "node:zlib"
function include(src){
 return src.replace(/\/\/ INCLUDE ([\w\/-]+)/g,(_,name)=>include(fs.readFileSync(name+'.js','utf8')))
}
const debug=process.argv.includes('--study')
const target=debug?'qa/test.html':'Charlottetown.html'
let base=fs.readFileSync('scene.js','utf8')
const writeGeo=process.argv.includes('--geometry')
const store=process.env.SCENE_CACHE||'.cache'
if(writeGeo){
 fs.mkdirSync(store,{recursive:true})
 const raw=include(base.split('// Graphics only')[0]+
  'function label(){} function sign(){} function decal(){} \n'+
  base.split('// Geometry begins')[1].split('// INCLUDE motion')[0]+
  '\nfinish(globalThis.meshWrite);globalThis.plantWrite(sprays)')
 const code=buildSync({stdin:{contents:raw,resolveDir:process.cwd()},platform:'node',format:'cjs',bundle:true,write:false}).outputFiles[0].text
 let meta=[],start=0,fp=fs.openSync(path.join(store,'mesh.bin'),'w')
 globalThis.meshWrite=({m,lod,xyz,norm,ix,offset,key,colors})=>{
  const idx=new Uint32Array(ix)
  meta.push({key,m,lod,n:xyz.length/3,k:ix.length,offset,start})
  for(let arr of [xyz,norm,idx,colors]){let buf=Buffer.from(arr.buffer);fs.writeSync(fp,buf);start+=buf.length}
 }
 globalThis.plantWrite=sprays=>fs.writeFileSync(path.join(store,'foliage.json'),JSON.stringify(sprays))
 new Function(code)()
 fs.closeSync(fp)
 fs.writeFileSync(path.join(store,'mesh.json'),JSON.stringify(meta))
 console.log(meta.length,'static mesh groups',meta.reduce((n,b)=>n+b.n,0),'vertices',start,'bytes')
}else{
 const ao=fs.existsSync('assets/ao.bin')&&!process.argv.includes('--quick')
 let ambient=''
 if(ao){
  const encoded=deflateSync(fs.readFileSync('assets/ao.bin'),{level:9}).toString('base64')
  ambient=`async function initialise(){try{
   const str=atob('${encoded}'),d=new Uint8Array(str.length)
   for(let i=0;i<str.length;i++)d[i]=str.charCodeAt(i)
   window.__bakeData=new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer())
  }catch(error){console.warn('Baked light unavailable',error)}\n`
 }
 const src=include(base).replaceAll(/^(import [^\n]+)$/gm,'$1')
 const js=buildSync({define:{__STUDY__:JSON.stringify(debug)},stdin:{contents:src,resolveDir:process.cwd()},loader:{'.jpg':'dataurl','.webp':'dataurl','.png':'dataurl','.glb':'binary'},bundle:true,minify:true,write:false}).outputFiles[0].text
 let script=ao?ambient+js+'\n}initialise().catch(err=>{setTimeout(()=>{throw err},0)})':js
 fs.writeFileSync(target,fs.readFileSync('template.html','utf8').replace('/*STYLES*/',()=>fs.readFileSync('ui.css','utf8')).replace('/*BUNDLE*/',()=>script))
}

