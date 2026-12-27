// Street View source: Navy bungalow (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lgF838f8Mlw4eiS6FPN83A&heading=240&pitch=0&fov=100
// The east courtyard is built in blueLane.js, shared by three streets.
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
let listing=frontage(street,149.17,12.63,5.96,10.78,4.91,2.91,0xb2b2b3,false,0x787780,.396,'tin')
door(listing,.96,.48,0,iron);deck(listing,.95,1.78,.48,.73,stone,false,3)
for(let x of [-1.42,.91])pane(listing,x,5.07,0,.84,1.5)
pane(listing,-1.37,1.95,0,.86,1.39);pane(listing,0,6.64,0,.49,.81)
lightFixture(listing,1.77,2.4)
let ext=group(5.81,0,-1.36,0,listing)
house(ext,6.47,8.48,4.91,1.94,0xadaeb0,true,0x777b80,.428,'tin')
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
// Summer connection, frontage and paired garages are surveyed in the Summer frame.
stackCones(street,178.45,28,.99,11.47)
stackCones(street,180.7,29,1.31,12.19)
for(let x of [106,126.38,142.4,160.7,182.23]){
 for(let d of [1,-1]) {
 let z=d*7.31
 if((x===160.7||x===106||x===126.38)&&d===1)continue
 utility(street,x,z,10.81,false,x===142.4&&d===1)
 if(x===142.4&&d===1)continue
 let u=({106:91.2,126.38:106,142.4:126.38,160.7:142.4,182.23:160.7})[x]
 for(let j=0;j<4;j++){
 let h=6.11+j*.637
 serviceLine(street,[d===1?(u===160.7?164.635:u===126.38?113.61:u):u,h,z],[x,h,z],.51+j*.061,.019+.003*j)
 }
 }
}
}

