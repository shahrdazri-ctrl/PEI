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
let green=group(106.4,0,-27,-pi/2,street);house(green,12.41,9.71,3.31,2.18,0x639484,true)
for(let x of [-4,2,4])pane(green,x,1.94,0,1.54,1.29,2)
door(green,-1,.44,0)
let shedB=group(104.4,0,-14.22,-pi/2,street);house(shedB,5.2,9,2.67,1.12,white)
box(shedB,0,1.19,0,3.57,2.25,.24,0xdddcd5,'side')
patch(street,94,-16,21,4.33,0xebebe4,'road');car(92,16,-pi/2,white,0,street)
for(let i=0;i<11;i++)post(street,86+2.69*i,.62,-8,.035,1.24,0x939699)
for(let y of [.11,1.19])box(street,99.5,y,-8,27,.036,.037,0x989c98)
for(let i=0;i<168;i++)for(let dir of [-1,1])beam(street,[86+i*.155,.13,-8],[86+i*.155+dir*.6,1.19,-8],.005,0xb6bbbd)

// 428–435 Queen. Refit against side views looking across Queen at 240 and 60 degrees.
{
let navy=frontage(street,127.24,-19.95,7.48,12.2,4.85,2.16,0x354d7c)
let sunroom=group(.47,0,2.17,0,navy)
house(sunroom,4.6,2.28,3.98,1.31,0x3f5885)
pane(navy,0,6,0,.85,.88,1,white,true)
door(sunroom,.24,1.12,0)
for(let i of [-1,1]){
 pane(sunroom,i*1.46,2.51,0,1.1,1.64)
 pane(group(i*2.31,0,-.93,i*pi/2,sunroom),0,2.52,0,1.19,1.63)
 pane(navy,i*2.9,2.56,0,.94,1.37)
}
deck(sunroom,.24,1.52,1.11,.6,white,true,6)
pavedPath(street,[[127.95,-15.28],[127.7,-11],[127.7,-6.72]],.81,0xbbb8ac)
driveway(120.65,3.83,26.44)
let harvest=frontage(street,139.19,-13.21,6.78,11.08,5.63,2.96,0xbfb493,false,0x846950)
box(harvest,0,1.85,.039,6.73,3.05,.071,0x827e64,'side')
for(let i of [-1,1]){
 pane(harvest,i*1.17,5.49,0,.78,1.41)
 const q=group(i*3.39,0,-5.54,i*pi/2,harvest)
 for(let u of [-2.47,1.46])pane(q,u,2.12,0,1.03,1.43)
}
pane(harvest,.74,2.32,.091,2.85,1.62,3,white,true)
door(harvest,-2.25,1.08,.055,0xe5b94a)
porchRoof(harvest,0,4.02,6.92,1.73,.79,0x816950)
deck(harvest,-2.25,1.51,1.07,1.38,wood,true,6)
for(let u of [-3.05,-1.49])box(harvest,u,2.48,1.39,.137,2.92,.137,0x997855)
heatPump(harvest,2.71,.74);chimney(harvest,1.2,7.9,-3.7,1.24)
patch(street,139.2,-9.84,7.1,4.64,0x9f8365,'lot',.01)
for(let j=0;j<22;j++) {
 let x=138.04+r()*4.33,z=-8.1-r()*3.8
 plant(street,x,z,.35,range(.31,.71),pick([0xa95520,0x6f7540,0xa87b26,0x827234,0x994a21]))
}
plant(street,137.38,-9.41,.48,1.57,0x5e7a43)
driveway(145.57,3.57,22.1);lotCar(145.77,-20.11,0x282b30,1,true)
const dutch=group(154.45,0,-14.63,0,street)
walls(dutch,5.59,11.69,4.4,0x3e607e,.46)
gable(dutch,5.59,11.69,4.4,2.86,0x3e607e,0x49464a,[[-2.8,0],[-2.04,2.13],[0,3.11],[2.04,2.13],[2.8,0]])
for(let i of [-1,1])pane(dutch,i*1.37,5.57,0,.77,1.27)
let bump=group(.12,0,1.94,0,dutch)
walls(bump,5.45,2,3.59,0x405d75,.46)
porchRoof(dutch,.1,3.7,5.9,2.29,.62)
door(bump,-1.19,.88,0,white);deck(bump,-1.19,2.38,.87,1.53,0xc19773,false,5)
for(let a of [-2.31,-.07]){
 box(bump,a,2.12,1.44,.073,2.52,.073,0xd6b491)
 box(bump,a,3.42,.71,.095,.124,1.79,0xd3b287)
}
box(bump,-1.2,3.34,1.39,2.68,.113,.118,0xc19976)
let flank=group(2.79,0,-5.86,pi/2,dutch)
pane(group(2.74,0,-.94,pi/2,bump),0,2.61,0,1.44,.49)
for(let x of [-1.31,2.12])pane(flank,x,2.13,0,.84,1.34)
powerMeter(flank,3.84,1.71,4.51);chimney(dutch,1.22,6.61,-6.53,1.75)
plant(street,150.3,-10.98,1.88,2.56);plant(street,151,-12.09,1.56,2.1)
for(let x of [155.3,156.11])stackCones(street,x,-11.9,.37,1.68)
pavedPath(street,[[153.37,-9.55],[153.37,-6.84]],.89)
driveway(160.59,3.86,30);lotCar(160.27,-19.19,0xe2a630,1,true)
for(let i=0;i<11;i++){
 box(street,163.67,.96,-8.39-i*2.22,.094,1.92,.094,0x302e29)
 for(let j=0;j<12;j++)box(street,163.68,.15+j*.146,-9.48-i*2.22,.073,.143,2.19,0xba9e81)
}
let garage=group(157,0,-27.95,0,street);house(garage,8.79,5.13,2.98,1.33,0x486377)
apron(street,168.02,-5.04,-54.88,7.99)
let listing=frontage(street,149.17,12.63,5.96,10.78,4.91,2.91,0xa8afba,false,0x787780)
door(listing,.96,.48,0,iron);deck(listing,.95,1.78,.48,.73,stone,false,3)
for(let x of [-1.42,.91])pane(listing,x,5.07,0,.84,1.5)
pane(listing,-1.37,1.95,0,.86,1.39);pane(listing,0,6.64,0,.49,.81)
lightFixture(listing,1.77,2.4)
let ext=group(5.81,0,-1.36,0,listing)
house(ext,6.47,8.48,4.91,1.94,0xa8afba,true,0x777b80)
pane(ext,-.51,1.89,0,.83,1.46)
let dormer=group(-.51,0,.11,0,ext)
box(dormer,0,5.53,-1.29,1.46,1.37,2.61,0xb4bac2,"side")
gable(dormer,1.46,2.62,6.22,.71,0xb9bac1)
pane(dormer,0,5.18,0,.83,1.49)
for(let j=0;j<53;j++){
 let q=street.localToWorld(v(148.64+r()*3.44,0,10.9+r()*1.24))
 spray(q.x,.78+r()*.52,q.z,.21,.181,.21,pick([0xfff9ca,0xeaca81,0xa1a650,0xbcb960]))
}
for(let i=0;i<4;i++)plant(street,148.81+i,11.58,.71,.79)
post(street,148.4,.61,9.42,.045,1.22,0x91b638)
decal(street,148.4,1.19,9.38,.84,.59,'FOR SALE','#184487','#ddfa55',pi)
apron(street,155.45,5.06,52.82,8.28)
car(152.48,-21.62,pi,0x32343d,0,street)
// Paired garages face the cross street. Its side gable fronts Queen.
let pair=group(168.53,0,24.25,-pi/2,street)
house(pair,21.03,11.7,5.68,2.49,0xddd8ca,true,0x676366)
const end=group(-10.515,0,-5.86,-pi/2,pair)
pane(end,.44,1.67,0,1.78,1.06,2,white,true)
pane(end,.2,4.89,0,1.28,.54,3)
powerMeter(end,-4.56,2.25,5.86)
for(let i of [-1,1]){
 let a=i*5.29
 gable(group(a,0,0,0,pair),9.87,4.59,5.73,2.71,0xc39772,0x6a6361)
 gable(group(a+i*2.28,0,.16,0,pair),5.4,4.04,5.68,1.64,0xce9a70,0x6a6361)
 for(let u of [-2.53,2.53])pane(pair,a+u,4.54,0,1.97,1.37,2,white,true)
 let g=i*2.94
 box(pair,g,1.35,.039,4.48,2.7,.14,white)
 for(let j=0;j<5;j++){
 box(pair,g,.283+j*.504,.125,4.19,.494,.078,0xeeeae0)
 for(let m=0;m<4;m++)box(pair,g-1.502+m*1.002,.281+j*.504,.178,.87,.382,.053,0xe3e1d7)
 }
 box(pair,i*7.65,.452,.091,5.12,.904,.17,0xd3bd9d,'brick')
 pane(pair,i*9.06,1.79,.115,1.88,1.36,2,white,true)
 door(pair,i*6.27,.22,.085);lightFixture(pair,i*5.67,2.19,.15)
 for(let x of [5.52,6.99]){
 box(pair,x*i,1.67,1.11,.165,2.71,.165,white)
 box(pair,x*i,.391,1.11,.46,.78,.46,0xb8a98d,'brick')
 }
}
porchRoof(pair,0,3.22,14.67,1.73,.99)
patch(street,164.02,24.44,9.02,14.87,0xebd9c7,'lot',.019)
container(street,161.83,17.11,0x335336)
stackCones(street,178.45,28,.99,11.47)
stackCones(street,180.7,29,1.31,12.19)
for(let x of [106,126.38,142.4,160.7,182.23]){
 for(let d of [1,-1]) {
 let z=d*7.31
 utility(street,x,z,10.81,false,x===142.4&&d===1)
 let u=({106:91.2,126.38:106,142.4:126.38,160.7:142.4,182.23:160.7})[x]
 for(let j=0;j<4;j++){
 let h=6.11+j*.637
 serviceLine(street,[u,h,z],[x,h,z],.51+j*.061,.019+.003*j)
 }
 }
}
}

