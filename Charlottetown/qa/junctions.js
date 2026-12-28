// Offline traffic regression. Exercise the very same skeleton, motion and vehicle
// routines as the viewer without needing a GL context or a real-time clock.
import * as T from 'three'
import {createRoadGrade} from '../src/roadGrade.js'
import {geometrySection} from '../sourceFiles.js'
import fs from 'node:fs'
const terrain=createRoadGrade(JSON.parse(fs.readFileSync('assets/fitzroy-grade.json','utf8')))
const content=name=>fs.readFileSync(name+'.js','utf8')
const include=text=>text.replace(/\/\/ INCLUDE ([\w\/-]+)/g,(_,n)=>include(content(n)))
const src=content('scene').split('// Graphics only')[0].split('\n').slice(1).join('\n')+
 'const scene=new T.Scene(),maps={shade:null},weatherUniforms={},shaderClimate=\"\";function label(){} function sign(){} function decal(){}\n'+
 include(geometrySection(content('scene')))+
 include(content('motion'))+'; return {traffic,people,corridors,substep,updateMotion,meets,obstacles,followLane,routes,walkPose,graftonPhase}'
const {traffic,people,corridors,substep,updateMotion,meets,routes,obstacles,walkPose,graftonPhase}=new Function('T','terrain','"use strict";\n'+src)(T,terrain)
// Sample two cycles including the instants of every transition.
for(let i=0;i<1200;i++){
 const t=i/10,a=graftonPhase(t,false),b=graftonPhase(t,true)
 for(const [phase,offset] of [[a,0],[b,30]]){
  const local=(t+offset)%60
  if(phase.lamp!==(local<24?'green':local<27?'amber':'red')||
     phase.ped!==(local<12?'walk':'stop'))throw Error('Grafton signal at '+t)
 }
 if(a.lamp!=='red'&&b.lamp!=='red')throw Error('Conflicting greens at '+t)
 if((a.lamp==='red'&&b.lamp==='red')!==(t%30>=27))throw Error('Missing clearance at '+t)
}
const seconds=+process.argv[2]||210,period=+(process.env.TRAFFIC_STEP||.05)
if(!Number.isFinite(period)||period<=0||period>.1)throw Error("Set TRAFFIC_STEP between zero and .1 second")
const events=new Map()
function event(type,details,time){
 if(!events.has(type))events.set(type,{n:0,first:{time,details},last:null})
 let e=events.get(type);e.n++;e.last={time,details}
}
function overlap(a,b,len,wid,dx,dz){
 let u=Math.abs(a.dx*dx+a.dz*dz),v=Math.abs(a.dx*dz-a.dz*dx)
 let q=b.x-a.x,z=b.z-a.z
 return Math.abs(q*a.dx+z*a.dz)<a.half+len*u+wid*v-.025&&Math.abs(z*a.dx-q*a.dz)<a.width+len*v+wid*u-.025
}
function carPair(a,b){
 return overlap(a,b,b.half,b.width,b.dx,b.dz)&&overlap(b,a,a.half,a.width,a.dx,a.dz)
}
for(let [n,line] of corridors.entries()){
 let last,off=0
 for(let p of line.points){
   if(last&&Math.hypot(p.x-last.x,p.z-last.z)>3.01)event('lane '+n+' gap',[last.x,last.z,p.x,p.z],0)
   if(!Number.isFinite(p.x+p.z+p.s))throw Error('Invalid position')
   if(meets(p.x,p.z,1.071)){off++;event('static '+n,[p.x,p.z],0);if(process.argv.includes('--inspect'))console.log('curb',p.x.toFixed(3),p.z.toFixed(3),p.s.toFixed(3),obstacles.get(Math.floor(p.x/8)*2e4+Math.floor(p.z/8)).filter(o=>Math.hypot(o.x-p.x,o.z-p.z)<6))}
   last=p
 }
 console.log('road',n,'length',line.distance.toFixed(2),'stop',line.controls.map(d=>d.toFixed(2)),'static overlaps',off)
}
for(let a of traffic)a.minimum=1e9
for(let i=0;i<seconds/period;i++){
 let time=+(period*i).toFixed(3)
 substep(period,null)
 for(let [k,a] of traffic.entries()){
  if(!a.present)continue
  if(!Number.isFinite(a.speed+a.x+a.z+a.t)||a.speed<0)throw Error('Invalid speed')
  for(let j=k+1;j<traffic.length;j++){
    let b=traffic[j]
    if(!b.present)continue
    if(Math.hypot(a.x-b.x,a.z-b.z)>6.5)continue
    if(carPair(a,b))event('vehicle '+k+' to '+j,[a.x,a.z,b.x,b.z,a.speed,b.speed,a.t,b.t].map(n=>+n.toFixed(2)),time)
  }
  for(let [j,w] of people.entries()){
   if(Math.abs(w.x-a.x)+Math.abs(w.z-a.z)>6)continue
   if(overlap(a,w,.232,.232,0,1))event('vehicle '+k+' to pedestrian '+j,[a.x,a.z,w.x,w.z,a.t],time)
  }
  if(a.speed<.01)a.still=(a.still||0)+period;else a.still=0
  if(a.still>35)event('stalled '+k,[a.t,a.x,a.z],time)
 }
 for(let [k,w] of people.entries()){
   w.idle=w.speed<.01?(w.idle||0)+period:0
   if(w.idle>25)event('waiting '+k,[w.x,w.z,w.demand],time)
   if(!Number.isFinite(w.x+w.z+w.yaw+w.speed))throw Error('Invalid walker')
   if(meets(w.x,w.z,.141))event('walkway '+k,[w.x,w.z],time)
 }
}
if(process.argv.includes('--inspect')){
 for(let [i,w] of people.entries())if(w.wait){
  console.log('WAIT',i,w.cross)
  for(let c of traffic){
   let d=(w.cross.x-c.x)*c.dx+(w.cross.z-c.z)*c.dz
   let e=Math.abs((w.cross.x-c.x)*c.dz-(w.cross.z-c.z)*c.dx)
   if(Math.abs(d)<30&&Math.abs(e)<12)console.log('adjacent',c.id,[d,e,c.goal,c.speed,c.half,c.t,c.present])
  }
 }
}
console.log('turns',traffic.map(c=>c.passes).join(' '),'pedestrian crossings',people.map(w=>w.crossings).join(' '))
for(let [name,b] of events)console.log(name,JSON.stringify(b))
if(!events.size)console.log('passed',seconds,'simulated seconds')
else process.exitCode=1
