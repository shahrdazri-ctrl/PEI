// Blue courtyard and solar array between the two junctions
const slate=0x658193
patch(street,103,17.6,32,24.1,0xe6c8b9,'road',.015)
const solar=group(119,0,18.63,-pi/2,street)
house(solar,20.8,9.01,6.31,2.51,slate,true,0xcedae3)
for(let x of [-9.1,-6.73,-4.22,-1.61,.84,3.12,5.54,8])for(let y of [1.36,4.89])pane(solar,x,y,0,1.28,1.29,2)
for(let i=0;i<13;i++)for(let j=0;j<3;j++){
 let x=-7.46+1.2*i,y=6.86+j*.744,z=-.73-j*1.34
 box(solar,x,y,z,1.2,.135,1.54,0xadc1c4).rotation.x=.508
 box(solar,x,y+.066,z+.04,1.15,.05,1.47,0x293954,'glass').rotation.x=.508
}
let bayWing=group(-8.7,0,1.19,0,solar)
walls(bayWing,3.34,1.22,6.28,slate);gable(bayWing,3.41,1.29,6.36,1.23,slate,0xacb9bb)
for(let y of [1.34,4.82])pane(bayWing,0,y,0,2.17,1.51,2)
let endWall=group(-10.4,0,-4.51,-pi/2,solar)
for(let y of [1.62,4.75])for(let x of [-2.23,1.43])pane(endWall,x,y,0,1.43,1.41,2)
door(solar,-5.56,.14,0,0x9c4144)
const annex=group(106.88,0,24.85,pi,street)
house(annex,24.12,11.32,6.31,2.86,slate,true,0xa8b2bd)
for(let i=0;i<7;i++){let x=-8.7+i*3.04;pane(annex,x,4.93,0,1.62,1.32,2);pane(annex,x,1.49,0,2.08,1.98,2,iron)}
door(annex,5.4,.15,0);door(annex,1.36,3.39,0)
let farSide=group(12.05,0,-5.65,pi/2,annex)
for(let x of [-2.82,0,2.82])for(let y of [1.53,4.95])pane(farSide,x,y,0,1.73,1.71,2)
function balcony(p,x,w){
 box(p,x,3.26,.99,w,.21,2.03,white)
 box(p,x,4.31,1.94,w,.068,.061,white)
 for(let u=x-w/2;u<x+w/2;u+=.147)box(p,u,3.83,1.94,.027,.99,.027,white)
 for(let u=x-w/2;u<x+w/2;u+=3.62)box(p,u,1.67,1.84,.14,3.34,.142,cream)
}
balcony(annex,1.47,20.96);balcony(solar,1.67,14.13)
for(let i=0;i<18;i++){
 let y=.18+i*.184,x=-4.88+i*.297
 box(annex,x,y,2.78,.327,.124,1.43,white)
 for(let z of [2.08,3.43])box(annex,x,y+.49,z,.034,.97,.034,white)
}
for(let z of [2.08,3.43])beam(annex,[-5.04,1.08,z],[.34,4.34,z],.055,white)
for(let i=0;i<118;i++){
 let x=range(-6.56,6.7),y=range(2.61,3.72)
 spray(117.56+.089*x,y,17.27+x,.41,.47,.41,pick([0x793a2c,0x573820,0x58411b]))
}
car(110,-20.25,pi/2,0x38393c,0,street)
for(let j=0;j<4;j++)lotCar(90.8+j*2.91,13.33,[0x3165aa,0x1d2f49,0x48484e,white][j],j===0?1:0,true)
for(let y of [.46,.67])for(let i=0;i<4;i++)box(street,88.29,y+i*.087,9,.14,.06,2.04,wood)
for(let z of [8.17,9.83])box(street,88.27,.344,z,.44,.61,.08,iron)
// West side, garage and chain fence
let green=group(100.4,0,-27,-pi/2,street);house(green,12.41,9.71,3.31,2.18,0x639484,true)
for(let x of [-4,2,4])pane(green,x,1.94,0,1.54,1.29,2)
door(green,-1,.44,0)
let shedB=group(98.4,0,-14.22,-pi/2,street);house(shedB,5.2,9,2.67,1.12,white)
box(shedB,0,1.19,0,3.57,2.25,.24,0xdddcd5,'side')
patch(street,91,-16,14,4.33,0xebebe4,'road');car(92,16,-pi/2,white,0,street)
for(let i=0;i<11;i++)post(street,86+2.69*i,.62,-8,.035,1.24,0x939699)
for(let y of [.11,1.19])box(street,99.5,y,-8,27,.036,.037,0x989c98)
for(let i=0;i<168;i++)for(let dir of [-1,1])beam(street,[86+i*.155,.13,-8],[86+i*.155+dir*.6,1.19,-8],.005,0xb6bbbd)
let navy=group(112.18,0,-14.55,0,street)
house(navy,9.35,11.5,3.68,2.42,0x415c7d)
let sunroom=group(.66,0,2.7,0,navy);house(sunroom,7.96,2.71,3.21,1.51,0x456185)
pane(navy,0,4.95,0,.88,.83);door(sunroom,2.29,.74,0)
for(let x of [-2.54,-.95,.63])pane(sunroom,x,1.94,0,1.13,1.39)
deck(sunroom,2.29,1.51,.74,.57,white,true,4)
let olive=group(125.4,0,-14.47,0,street)
house(olive,10,10.87,4.65,2.68,0x868859,false,0xaa7662)
for(let x of [-2.4,1.22,3.41])pane(olive,x,1.96,0,1.15,1.46)
pane(olive,0,5.71,0,1.02,1.18);door(olive,-.58,.9,0)
deck(olive,.45,8.5,.79,1.7,wood)
box(olive,.45,3.02,.77,8.88,.152,2.25,0x995b3f).rotation.x=.14
for(let x of [-3.56,-1.42,2.46,4.47])box(olive,x,1.84,1.65,.116,2.1,.116,wood)
chimney(olive,-2.74,6.02,-5,.84)
const gambrel=group(145.44,0,-13.5,0,street);walls(gambrel,7.8,12.6,3.56,0x405e7e)
gable(gambrel,7.8,12.6,3.56,2.62,0x405e7e,0x43464e,[[-3.9,0],[-2.42,2.42],[0,3.21],[2.42,2.42],[3.9,0]])
pane(gambrel,0,5.15,0,1.06,1.24);pane(gambrel,1.42,1.68,0,1.78,1.49,2)
door(gambrel,-1.72,.75,0);deck(gambrel,-1.72,1.89,.75,1.15,wood)
chimney(gambrel,1.58,6.35,-6,1.26)
let listing=group(145.2,0,12.85,pi,street)
house(listing,10.6,9.76,5.3,2.13,0x9aa4b1)
door(listing,.77,.42,0,iron)
for(let x of [-2.58,1.76])pane(listing,x,4.15,0,1.06,1.4)
pane(listing,-2.53,1.78,0,1.23,1.29);pane(listing,0,6.09,0,.69,.99)
let extension=group(5.76,0,-1.52,0,listing);house(extension,5.52,7.21,3.75,2.96,0x979fab,true)
pane(extension,.67,1.86,0,.84,1.23)
for(let i=0;i<44;i++)spray(144.7+r()*3.15,.78+r()*.41,7.52+r(),.23,.21,.238,pick([0xfff9ca,0xeaca81,0xa1a650,0xbcb960]))
for(let i=0;i<3;i++)bush(145+i,-8.01,.83,.79)
post(street,141.7,.51,8.31,.051,1.02,0x93ca42)
decal(street,141.7,.92,8.3,.87,.42,'FOR SALE','#184487','#ddfa55',-pi/2)
patch(street,156,0,9.3,81,0xded8d2,'road',.023)
let duplex=group(162,0,21,-pi/2,street)
house(duplex,24,12,6.5,2.54,0xded9d4,true)
for(let x of [-6,6]){
 gable(group(x,0,0,0,duplex),10.6,4.51,6.39,2.16,0xc99874)
 for(let a of [-3.42,3.42])pane(duplex,x+a,4.9,0,1.84,1.47,2)
 box(duplex,x,1.34,.07,3.58,2.67,.16,0xe6e2df,'side')
 pane(duplex,x-4.28,1.55,0,1.66,1.42,2)
 door(duplex,x-2.42,.16,0)
}
let endHome=group(167,0,-17,0,street);house(endHome,12.1,10,3.21,1.96,0xe2d3bc,true)
pane(endHome,-2.84,1.89,0,2.71,1.43,3);door(endHome,1.64,.37,0)
for(let i=0;i<7;i++)tree(164+i*8.32,15.3+i*.72,range(12,17),4.21)
for(let i=0;i<5;i++)tree(176+i*9,-5,range(7,12),3.91)
for(let x of [106,124,139,165,184]){
 for(let d of [1,-1])post(street,x,5.54,d*7.42,.137,11.08,0x857863)
 for(let d of [1,-1])for(let j=0;j<4;j++){
 let z=d*7.42,h=6.11+j*.63
 let u=({106:91.2,124:106,139:124,165:139,184:165})[x]
 for(let i=0;i<12;i++){
 let at=t=>[x+(u-x)*t,h-.71*Math.sin(pi*t),z]
 beam(street,at(i/12),at((i+1)/12),.018+.004*j,iron)
 }
 }
}
