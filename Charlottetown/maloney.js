// Street View source: Maloney Drive (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=QxUi7M_jCX0Fj5H96_uQfg&heading=245&pitch=-2&fov=94.13
// Smaller terrain cells keep triangles crossing the eye plane well conditioned.
// The offset keeps the panorama at the origin clear of a shared grid corner.
// East Kent and the far end of the park cross world Z 1102.289.
const campusGround=[]
for(let i=-6;i<=5;i++)for(let j=-5;j<=(i<=-4?8:6);j++){
 const cx=(i+.5)*138+2.657,cz=(j+.5)*138-1.711
 // At the changes in grade on east Fitzroy and Edward small triangles
 // prevent the ground under the road from peeking through the asphalt.
 // The west college lawn spans two more tiles. Keep the steeper
 // bank below the steps clear of their treads and the Grafton walk.
 // The grade around Upper Prince and Summer crosses four tiles.
 const crossing=(i===0||i===1)&&(j===2||j===3)
 const div=crossing?184:i===-6&&(j===5||j===6)?184:(i===-4||i===-5)&&j>=5?184:cz>650&&cx<-250?46:Math.abs(cx)<399&&Math.abs(cz)<423?27:6
 const geo=new T.PlaneGeometry(138,138,div,div)
 if((i===-6||i===-5)&&(j===5||j===6))campusGround.push([geo,cx,cz])
 const surface=part(root,geo,cx,-.022,cz,1,1,1,0xc4f6ae,'grass')
 surface.rotation.x=-pi*.5
}
const driveMargin=(s,side)=>path(s)+side*(path(s,2)/2+.027*Math.sin(s*3.767)+.047*Math.sin(s*.92)+Math.sin(8*s)*.014)
for(let s=0;s<180;s++){
 let left=k=>driveMargin(k,-1),right=k=>driveMargin(k,1)
 let a=left(s),b=right(s),c=left(s+1),d=right(s+1)
 for(let j=0;j<4;j++){
   let k=s+j*.25,i=k+.25
   face(root,[[left(k),.032,-k],[right(k),.032,-k],[right(i),.032,-i],[left(i),.032,-i]],0xd4c9bd,'lane')
 }
 if(s>=132||s>111&&s<128)continue
 for(let side of [-1,1])for(let i=0;i<9;i++)patch(root,(side<0?a:b)+range(-.12,.12),-s-r(),range(.05,.34),range(.06,.45),pick([0x99948a,0xa39378,0xafa286]),'road',.024+r()*.006)
}

// Local facades face +Z. Right-hand houses have their +X axes toward Queen.
function home(s,x,side=1,angle=0){return group(x,0,-s,-side*pi/2+angle)}
function pane(p,x,y,z,w=1,h=1.38,split=1,trim=white,grid=false){
 box(p,x,y,z,w+.14,h+.14,.085,trim)
 box(p,x,y,z+.048,w,h,.04,0x292e32)
 for(let i=0;i<split;i++){
 let a=x-w/2+w*(i+.5)/split,d=w/split
 box(p,a,y,z+.079,d-.064,h-.065,.02,pick([glass,0x52626a,0x485762,0x394348]),"glass")
 box(p,a,y+h*.26,z+.091,d-.07,h*.42,.012,pick([0x64747a,0x849095,0x61717a]),'glass')
 if(h>1&&d>.54){
   for(let k=0;k<6;k++)box(p,a,y+h*(.447-k*.034),z+.101,d-.086,.011,.009,0x9a9b93)
   box(p,a,y-h*.448,z+.1,d-.07,.039,.015,0x282c2d)
 }
 if(i)box(p,a-d/2,y,z+.09,.066,h,.045,trim)
 if(grid)for(let j of [-1,1]){box(p,a+d*j/6,y,z+.11,.016,h,.015,white);box(p,a,y+h*j/4,z+.11,d,.017,.015,white)}
 }
 box(p,x,y,z+.106,w,.045,.038,trim);box(p,x,y-h/2-.065,z+.04,w+.21,.06,.2,trim)
}
function door(p,x,y,z,c=white,dark=false){
 box(p,x,y+1.04,z,1.1,2.16,.11,white);box(p,x,y+1,z+.06,.94,2.04,.06,c)
 box(p,x,y+1.32,z+.1,.68,1.04,.05,dark?iron:glass);box(p,x,y+1.32,z+.13,.68,.034,.015,c)
 box(p,x,y+.41,z+.1,.75,.58,.03,c);post(p,x+.38,y+.93,z+.17,.048,.1,0x8a6933)
 box(p,x,y,z+.08,1.04,.05,.35,stone)
}
function walls(p,w,d,h,c,base=.24){
 box(p,0,base/2,-d/2,w,base,d,stone);box(p,0,(h+base)/2,-d/2,w,h-base,d,c,'side')
 for(let x of [-w/2,w/2])for(let z of [-d,0])box(p,x,h/2,z,.11,h,.12,white)
 shade(p,0,-d/2,w*1.6,d*1.6)
 for(let x=-w/2+.44;x<w/2;x+=1.8)shade(p,x,-.26,5.4,2.71)
 for(let s of [-1,1])for(let z=-.8;z>-d;z-=2)shade(p,s*w*.5,z,2.31,5.6)
 box(p,0,h-.04,.015,w+.15,.18,.13,white)
}
function gable(p,w,d,h,rise,c,col=roof,profile,cover='roof'){
 let pts=profile||[[-w/2,0],[0,rise],[w/2,0]]
 for(let z of [0,-d])face(p,(z===0?pts.slice().reverse():pts).map(([x,y])=>[x,h+y,z]),c,'side')
 for(let i=1;i<pts.length;i++){
 let [a,b]=pts[i-1],[u,l]=pts[i],angle=Math.atan2(l-b,u-a),len=Math.hypot(l-b,u-a)
 if(a===u){box(p,a,h+Math.max(b,l)/2,-d/2,.08,Math.max(b,l),d,c,"side");continue;}let o=group((a+u)/2,h+(l+b)/2,-d/2,0,p);o.rotation.z=angle
 box(o,0,.05,0,len+.23,.17,d+.58,col,cover)
 if(cover==='tin')for(let u=-d*.5-.227;u<=d*.5+.27;u+=.291)box(o,0,.139,u,len+.216,.026,.022,0xb9b29f)
 for(let z of [-1,1])box(o,0,.005,z*(d/2+.29),len+.22,.19,.07,white)
 }
 for(let x of [-1,1])box(p,x*(w/2+.1),h,-d/2,.144,.18,d+.54,white)
}
function house(p,w,d,h,rise,c,cross=false,col=roof,base=.24,cover='roof'){
 walls(p,w,d,h,c,base)
 if(cross)gable(group(-w/2,0,-d/2,-pi/2,p),d,w,h,rise,c,col,null,cover)
 else gable(p,w,d,h,rise,c,col,null,cover)
}
function deck(p,x,w,y,depth,c=wood,rail=true,n=3){
 box(p,x,y-.105,depth/2,w,.2,depth,c)
 for(let j=0;j<n;j++){let h=y*(1-j/n);box(p,x,h/2,depth+.15+.3*j,w-.14,h,.31,c)}
 for(let a of [-1,1]){
 let xx=x+a*(w/2-.06)
 box(p,xx,y/2,.95*depth,.11,y,.11,c)
 if(!rail)continue
 for(let j=0;j<=10;j++)box(p,xx,y+.4,j*depth/10,.055,.8,.05,c)
 for(let j of [.1,.82])box(p,xx,y+j,depth/2,.115,.09,depth+.13,c)
 }
 shade(p,x,depth,w*1.65,depth*2.6)
}
function chimney(p,x,y,z,h=1){
 box(p,x,y,z,.5,h,.48,0xa34f39);box(p,x,y+h/2,z,.56,.1,.54,0x814333)
 for(let i=.1;i<h;i+=.115)box(p,x,y+h/2-i,z,.508,.012,.49,0xce9680)
}
function drain(p,x,h){post(p,x,h/2,.13,.049,h,white);beam(p,[x,.25,.13],[x,.08,.48],.053,white)}
function fence(p,x,z,x2,z2,h=1,c=wood){
 let n=Math.ceil(Math.hypot(x2-x,z2-z)/.16)
 for(let i=0;i<=n;i++){let a=i/n;box(p,x*(1-a)+x2*a,h*.5,z*(1-a)+z2*a,.09,h+r()*.048,.09,c)}
 for(let y of [.25,.78])beam(p,[x,h*y,z],[x2,h*y,z2],.052,c)
}
// INCLUDE blueHouse
// Queen Street corner and three rows of apartments
// INCLUDE picket
// INCLUDE terrace
// INCLUDE westEnd
// INCLUDE whiteHall
// INCLUDE northYards
// INCLUDE gardenPatio
// INCLUDE mintHome
// The timber rear facing Maloney shares the surveyed Pond roof in hankRoof.js.
// Keep the same random stream for the original windows and blinds.
for(let i=0;i<56;i++)r()
// The wings visible from Queen and Pond have closer multi-view fits.
// Keep the following decorative details seeded as before.
for(let j=0;j<146;j++)r()
function bin(x,s,c=pick([0x3a563b,0x35383d]),groundY=0,yaw=0){
 let p=group(x,groundY,-s,yaw+range(-.3,.3))
 box(p,0,.53,0,.54,.94,.58,c);box(p,0,1.01,0,.619,.09,.69,c)
 box(p,0,1.07,-.3,.66,.07,.08,iron);shade(p,0,0,1.4,1.38)
 for(let a of [-1,1])post(p,a*.27,.125,-.24,.119,.087,0x211f21).rotation.z=pi/2
}
for(let [x,s] of [[-1.152,22.97],[-1.151,22.207],[.22,53.47],[.22,54.284]])bin(x,s)
// INCLUDE vehicles
const paints=[0x858e93,0x4c5459,0x33363a,0xe5e2d9,0x5a6873]
// The parking row was estimated independently from stations 13 through 17.
// Two pairs of empty bays interrupt it and two sedans carry illuminated taxi signs.
for(let [x,s,yaw,c,k,subject,taxi=0] of [
 [-1.778,139.143,-1.827,0x596671,1,'Charcoal parking crossover roof'],
 [-2.839,147.214,-1.973,0x748493,0,'Grey parking sedan roof'],[-2.964,150.387,-1.827,0x42424a,0,'Dark grey parking sedan roof'],
 [-3.496,155.021,-1.859,0x12191e,1,'Black crossover roof'],
 [-5.034,164.599,-1.926,0x343641,0,'Charcoal sedan beyond gap roof'],[-5.615,167.791,-2.024,0xb52932,0,'City cab roof',1],
 [-5.971,170.747,-1.824,0x13151d,0,'Charcoal cab roof',2],[-6.446,173.995,-1.91,0x99a7a4,1,'Pale crossover roof'],
 [-6.829,177.172,-1.832,0x293034,0,'Last parked car roof']
]){
 const p=car(x,s,yaw,c,k)
 p.userData.vehicle.subject=subject
 if(taxi){
   let lamp=group(0,1.46,-.379,0,p)
   box(lamp,0,.019,0,.705,.046,.333,0x323233)
   for(let i=0;i<6;i++)box(lamp,0,.049+.022*i,0,.673-.033*i,.024,.308-.019*i,0xeceae2,'lamp')
   for(let a of [-1,1]){
    const g=group(0,.095,a*.133,a===1?0:pi,lamp)
    g.rotation.order='YXZ';g.rotation.x=-.387
    label(g,0,0,.014,.53,.136,taxi===1?'City':'569-9999','#f0efdd','#33394b')
   }
   for(let a of [-1,1])box(lamp,.293*a,.077,0,.043,.07,.24,0xf0ab27)
 }
 if(s===139.143){
   // A narrow yellow replacement wheel is visible on the passenger side.
   for(let i=0;i<2;i++){
    let rim=post(p,.941,.371,-1.372,i?.146:.195,i?.051:.046,i?0x25262a:0xd5b722)
    rim.rotation.z=pi/2
   }
 }
}
// INCLUDE maloneyEntrance
car(8.847,39.871,pi-.065,0x434341,4).userData.vehicle.subject='Dark driveway minivan headlamp'
car(21.654,64.364,pi*.529,0x364a68).userData.vehicle.subject='Gambrel parked blue trunk'
car(28.691,65.965,pi*.494,0x933229,2).userData.vehicle.subject='Garage pickup tailgate'
car(19.029,81.341,-pi*.511,0x303337,1).userData.vehicle.subject='Black SUV front badge'
car(16.854,102.437,pi*.491,0x172746).userData.vehicle.subject='Mint passenger tail light'
function wire(a,b,slack=.6){
 for(let k=0;k<13;k++){let at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-slack*Math.sin(t*pi),a[2]+(b[2]-a[2])*t];beam(root,at(k/13),at((k+1)/13),.019,iron)}
}
let last
for(let [x,s] of [[-4.41,-2.876],[-.091,65.92],[-.218,108.14],[8.513,135.093]]){
 post(root,x,4.656,-s,.134,9.312,0x86755e,'barkpole')
 for(let y of [7.62,7.961,8.104,8.741])post(root,x,y,-s,.146,.052,iron)
 if(last)for(let i=0;i<3;i++)wire([last[0],8.974-i*.685,-last[1]],[x,8.974-i*.685,-s],.64+i*.078)
 if(s===65.92||s===108.14){
 beam(root,[x,7,-s],[x+1.79,7.49,-s],.056,iron);box(root,x+1.79,7.49,-s,.62,.162,.35,iron)
 luminaire(root,x+1.78,7.27,-s);box(root,x+1.79,7.40,-s,.52,.054,.264,white,"lamp")
 wire([x,8,-s],[15,4,-s+4])
 }
 last=[x,s]
}
wire([-.218,7.611,-108.14],[18.34,5.229,-123.48],.568)
// The high cable is coiled on the far post. The cross-street views
// show clear sky between its end and the roof over the timber stairs.
{
 const end=group(8.513,0,-135.093,.435)
 for(let s of [-1,1]){
  const coil=a=>[-.153+.207*Math.cos(a)+.17*Math.sin(a),8.683+.402*Math.sin(a),s*.046+.065*Math.cos(a)]
  for(let j=0;j<18;j++)beam(end,coil(tau*j/18),coil(tau*(j+1)/18),.015,iron)
 }
 const tie=[8.69,.026,-137.153]
 beam(root,[8.513,7.611,-135.093],tie,.009,iron)
 beam(root,[8.521,9.017,-135.091],[8.608,.032,-137.196],.008,0x5f615e)
 beam(root,[8.69,.146,-137.149],[8.672,1.421,-136.866],.026,0xe3b857)
 beam(root,[8.672,1.421,-136.866],[8.656,2.116,-136.707],.026,0xeac372)
 box(root,8.455,.071,-134.865,.424,.089,.361,0xc3c7c5,'cement')
 post(root,8.387,2.488,-135.156,.041,4.987,0xc1c4be)
 for(let y of [.691,1.799,2.904,3.991])
  post(root,8.387,y,-135.156,.048,.036,0x555a5c)
 box(end,0,1.103,.131,.066,.186,.023,0xe0dfd7)
}
wire([8.513,7.652,-135.093],[14.97,5.306,-146.985],.351)

// INCLUDE foliage
for(let [x,s,height,w,c] of [[31.81,118.28,12.93,6.42,0x303d18],[6.02,38.551,13.479,4.67],[12.291,28.416,10.716,4.267],[-32.506,.563,11.537,3.507],[-2.613,66.178,10.862,4.072],[-5.443,64.288,9.692,3.617],[27.219,82.141,10.856,4.998,0xa14e27],[23.91,69.582,11.932,4.17,0x8e3922],[-10.731,154,12,5,0x914322],[-17.443,165,12,6],[39,121,11,5.74,0x743420]])tree(x,s,height,w,c)
// INCLUDE avenuePlanting
// Reserve the apartment driveway and the red building. The distant
// canopy is interrupted here by the row of cars visible from Queen.
for(let j=0;j<50;j++){
 const x=j%2?range(36,54):range(-51,-35),s=range(46,185),h=range(8,17),w=range(4,7),c=pick(greens)
 if(x>0?s<105.9:s>108.2)tree(x,s,h,w,c,9)
}
for(let i=0;i<14;i++)tree(-11+2*i,182+r()*5,range(9,15),4)
for(let i=0;i<12;i++)tree(-11.561-i*.437,143.162+3*i,range(3.6,8.2),2.541,pick(greens),9)
for(let a of [[10.936,132.91,2.38,3.02,0x445a25],[30,111,2,2],[11.94,131.02,1.39,2.22],[13.63,134.15,1.04,2.68]])bush(...a)
// INCLUDE patioBeds
for(let i=0;i<5800;i++){
 let s=r()*175,x=path(s)+pick([-1,1])*(path(s,2)/2+range(.09,1.54))
 if(s>111||s<25||s>94&&s<118||s>39&&s<53)continue
 face(root,[[x,.025,-s],[x+.028,.025,-s],[x+range(-.06,.06),range(.05,.147),-s+.032]],pick([0x819643,0x939434,0x627331]))
}
// Low understorey along the tree line, driveway and end of pavement
for(let i=0;i<17;i++)bush(-10+2*i,184+r()*3,2.28,range(1.95,4.54))
for(let i=0;i<11;i++)bush(-9.57-i*.514,143.211+3.3*i,1.873,range(.974,2.77))
for(let i=7;i<23;i++)bush(34+range(-2,2),i*6.8,4,range(2.8,5.4))
for(let i of [2,3,9])bush(30,103+i*2.78,2.25,range(1.2,2.5))
for(let i=0;i<11;i++)bush(2.96,11+i*.99,.51,range(.35,.87))
for(let i=0;i<8;i++)bush(-7.4+i*.93,58.27,.47,.43)
for(let i=0;i<55;i++){
 let a=range(0,2*pi),d=range(.1,1.85)
 spray(11.85+Math.sin(a)*d,range(.57,2.58),-131+Math.cos(a)*d,.47,.61,.54,pick([0x777633,0x48522c,0x645139,0x566127]))
}
