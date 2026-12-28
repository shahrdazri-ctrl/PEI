import {build,buildSync} from "esbuild"
import fs from "node:fs"
import path from "node:path"
import {deflateSync} from "node:zlib"
import {include,sceneFile,geometrySection} from './sourceFiles.js'
const {version}=JSON.parse(fs.readFileSync('package.json','utf8'))
const debug=process.argv.includes('--study')
const target=debug?'qa/test.html':'Charlottetown.html'
let base=fs.readFileSync('scene.js','utf8')
const writeGeo=process.argv.includes('--geometry')
const store=process.env.SCENE_CACHE||'.cache'
if(writeGeo){
 fs.mkdirSync(store,{recursive:true})
 const raw=include(base.split('// Graphics only')[0]+
  "import {createRoadGrade} from './src/roadGrade.js'; import profile from './assets/fitzroy-grade.json'; const terrain=createRoadGrade(profile);\n"+
  'function label(){} function sign(){} function decal(){} \n'+
  geometrySection(base)+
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
 const stamp=name=>"\nconsole.log('Startup',"+JSON.stringify(name)+",Math.round(performance.now()))\n"
 let source=base
 if(debug&&process.argv.includes('--profile')){
  for(const label of ['engine','surfaces','textures','sky','environment','geometry','maloney','queen','eden','university','jacks','gerald','walthen','hillcrest','summer','south','motion','explore']){
   const ref='// INCLUDE '+label+'\n'
   source=source.replace(ref,stamp(label)+ref)
  }
  for(let at of ['captureDistrict()','leaves();finish()'])source=source.replace(at,stamp(at)+at)
 }
 let src=include(source)
 if(debug&&process.argv.includes('--profile')){
  for(let term of ['const batches=new Map()','const baked=bake?','labels.forEach(o=>scene.attach(o))']){
   src=src.replace(term,stamp(term)+term)
  }
  src=src.replace('renderer.render(scene,camera)',stamp('render')+'renderer.render(scene,camera)'+stamp('frame submitted'))
 }

 const portable={
  name:'portable-three-scene',
  setup(b){
   b.onLoad({filter:/scene\.js$/},args=>args.path===sceneFile?{contents:src,loader:'js'}:undefined)
   b.onResolve({filter:/ao\.bin\?url$/},()=>({path:'lighting',namespace:'light-buffer'}))
   b.onLoad({filter:/.*/,namespace:'light-buffer'},()=>{
    let data=''
    if(fs.existsSync('assets/ao.bin')&&!process.argv.includes('--quick'))data='deflate,'+deflateSync(fs.readFileSync('assets/ao.bin'),{level:9}).toString('base64')
    return {contents:'export default '+JSON.stringify(data),loader:'js'}
   })
  }
 }
 const {outputFiles}=await build({
  entryPoints:['src/main.js'],plugins:[portable],define:{__STUDY__:JSON.stringify(debug)},
  loader:{'.jpg':'dataurl','.webp':'dataurl','.png':'dataurl','.glb':'binary'},
  bundle:true,minify:true,format:'iife',write:false,target:'es2022'
 })
 const page=fs.readFileSync('index.html','utf8')
  .replace('<title>Charlottetown · Street explorer</title>',()=>`<meta name="application-version" content="${version}"><title>Charlottetown ${version} · Street explorer</title>`)
  .replace('src="./House.jpg"',()=>'src="data:image/jpeg;base64,'+fs.readFileSync('House.jpg').toString('base64')+'"')
  .replace('<link rel="stylesheet" href="./ui.css">',()=>'<style>'+fs.readFileSync('ui.css','utf8')+'</style>')
  .replace('<script type="module" src="./src/main.js"></script>',()=>'<script>'+outputFiles[0].text+'</script>')
 fs.writeFileSync(target,page)
 console.log('Self-contained export',target)
}
