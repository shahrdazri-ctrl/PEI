// Street View source: Queen Street south (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=y6fGYFhboT9SqVlJ7r7dcQ&heading=158&pitch=0&fov=91.88
// Approaching the next intersection to the south. Older and newer captures differ in light and lane position.
patch(street,-82.71,-24,8.92,39,0xf3efe6,'road',.023)
for(let x of [-88.2,-77.12])patch(street,x,-12,.133,13,white,'plain',.039)
patch(street,-82.71,-10,7.45,.26,white,'plain',.037)
let cedar=group(-94.2,0,-10.5,0,street)
house(cedar,8.88,10.1,4.26,1.58,0xb5784d,true,roof,1.31)
let bayWindow=group(.41,0,2.47,0,cedar);house(bayWindow,3.22,2.7,3.99,1.25,0xc38b5b,false,roof,1.13)
pane(bayWindow,0,2.94,0,2.41,1.26,2)
for(let a of [-1,1]){
 box(bayWindow,1.48*a,2.52,.03,.117,2.82,.12,white)
 pane(group(a*1.61,0,-1.19,a*pi/2,bayWindow),0,2.91,0,1.21,1.17)
}
pane(cedar,2.99,2.87,0,.77,1.32)
door(cedar,-2.86,1.29,0)
deck(cedar,-2.86,1.44,1.32,1.1,stone,true,7)
let flank=group(4.45,0,-5,pi/2,cedar)
for(let x of [-2.22,2.32]){pane(flank,x,2.77,0,.91,1.34);pane(flank,x,.71,0,.69,.59)}
let cherry=group(-104.36,0,-10.93,0,street)
house(cherry,7.63,8.22,3.35,2.04,0x9a4436,true)
door(cherry,.92,.61,0);pane(cherry,-1.33,1.98,0,2.32,1.43,2)
deck(cherry,.92,1.41,.59,.89,wood)
let sage=group(-114.89,0,-8.75,0,street)
walls(sage,8.1,11.71,3.56,0xb5bc92)
gable(sage,8.1,11.71,3.56,2.44,0xb5bc92,roof,[[-4.05,0],[-3.07,2.39],[0,2.7],[3.07,2.39],[4.05,0]])
for(let x of [-2.17,2.18])for(let y of [1.73,4.79])pane(sage,x,y,0,1.43,1.51,2)
door(sage,-.12,.52,0);deck(sage,-.12,1.55,.51,1,wood)
let brown=group(-93,0,10.91,pi,street)
house(brown,10.92,9.88,5.13,2.53,0x6d6462,true)
for(let x of [-3.07,3.07])pane(brown,x,1.97,0,1.87,1.52,2,white,true)
door(brown,.04,.78,0);deck(brown,.04,1.77,.78,1.27,wood,true,4)
gable(group(.05,0,1.55,0,brown),2,1.61,3.19,.77,0x776864)
for(let x of [-.83,.92])box(brown,x,2.01,1.41,.119,2.31,.119,white)
let dorm=group(0,0,.29,0,brown);gable(dorm,3.51,3.46,5.78,.94,0x796f68)
box(dorm,0,4.79,-1.55,3.5,1.98,3.1,0x706665,'side')
pane(dorm,0,4.93,0,1.39,1.4,2)
for(let x of [-2.31,2.31])for(let y of [1.89,4.91])pane(group(-5.46,0,-4.94,-pi/2,brown),x,y,0,.98,1.36)
fence(street,-74,8,-74,24,1.72,0xb3946f)
for(let [x,c] of [[-110.83,0xe2e6e8],[-125.82,0xffddab]]){
 let p=group(x,0,11.45,pi,street);house(p,8.61,10.83,4.68,2.56,c)
 for(let a of [-1,1]){
 pane(p,a*1.97,4.98,0,.91,1.31)
 for(let i of [-1,1])box(p,a*1.97+i*.67,4.98,.058,.241,1.49,.1,iron)
 }
 let porch=group(-1.13,0,3.11,0,p);house(porch,5.7,3.17,3.48,1.03,c)
 for(let i of [-1.23,1.23])pane(porch,i,1.99,0,1.73,1.29,2)
 pane(group(-2.85,0,-1.52,-pi/2,porch),0,2.03,0,1.88,1.3,2)
 door(p,2.66,.67,0);deck(p,2.66,1.72,.63,2.22,wood)
 chimney(p,1.09,6.87,-5.12,1.52)
 patch(street,x+5.78,16,2.94,19,0xdad0b8,'road')
}
for(let j=0;j<39;j++){
 let a=-58-5.28*j
 if(j%5===0){
 post(street,a,5.38,-6.89,.147,10.76,0x867458)
 post(street,a,5.38,7.49,.141,10.76,0x867458)
 }
 for(let i=0;i<7;i++){
 let h=6.56+i*.51,z=i<6?-6.89:7.49
 beam(street,[a,h-Math.sin(j*.628%pi)*.53,z],[a-5.28,h-Math.sin((j+1)*.628%pi)*.53,z],.024,0x272923)
 }
}
for(let x of [-89,-92,-99,-101,-107,-116,-118,-122]){
 let q=street.localToWorld(v(x,0,-8.12))
 bush(q.x,-q.z,.89,.81)
}
for(let [x,z,w] of [[-76,22,2.77],[-83,22,2.13],[-105,-8.05,1.89],[-138,-18,3.1],[-119,28,4]]){
 let q=street.localToWorld(v(x,0,z))
 tree(q.x,-q.z,w*2.31,w)
}
let fire=group(-75,0,-6.61,0,street)
post(fire,0,.43,0,.163,.86,0xaa2e21)
box(fire,0,.66,0,.49,.13,.127,0xb5321e)
post(fire,0,.88,0,.222,.066,0xe0ae46)

