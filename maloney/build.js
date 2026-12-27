import {buildSync} from "esbuild"
import fs from "node:fs"
const js=buildSync({entryPoints:['scene.js'],bundle:true,minify:true,write:false}).outputFiles[0].text
fs.writeFileSync("Maloney-Drive.html",fs.readFileSync('template.html','utf8').replace('/*BUNDLE*/',()=>js))
