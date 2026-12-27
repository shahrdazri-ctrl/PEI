import {buildSync} from "esbuild"
import fs from "node:fs"
let src=fs.readFileSync('scene.js','utf8').replace(/\/\/ INCLUDE (\w+)/g,(_,name)=>fs.readFileSync(name+'.js','utf8'))
const js=buildSync({stdin:{contents:src,resolveDir:process.cwd()},loader:{'.jpg':'dataurl'},bundle:true,minify:true,write:false}).outputFiles[0].text
fs.writeFileSync("Charlottetown.html",fs.readFileSync('template.html','utf8').replace('/*BUNDLE*/',()=>js))
