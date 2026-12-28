// Street View source: Oval window above the bay (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=UMFbaBR3uwgeRO2B4jhLoA&heading=227&pitch=19&fov=91.88
// Sloped drive, gate and ironwork above the corner of Fitzroy. Use the
// same height field for the paving, garden, steps and walk camera.
{
 const p=hillsborough,save=seed
 seed=845734
 const zinc=0x272827,cedar=0xae8a63
 function grade(x,z){
  const lift=1.812*softstep(8.032,14.483,-z)
  const ramp=1.653*softstep(7.624,16.566,-z)
  const side=softstep(-112.494,-104.631,x)
  const joint=softstep(-89.784,-84.79,x)
  const tail=softstep(-42.769,-35.379,z)
  const offset=softstep(-76.333,-77.119,x)
  const steps=softstep(-112.658,-110.057,x)*softstep(-106.64,-111.031,x)*softstep(1.509,.628,Math.abs(z+24.11))
  return .0714+((lift+(ramp-lift)*joint)*side+steps*.598)*tail*offset
 }
 gardenSurface(p,-112.642,-76.396,-42.84,-7.582,(x,z)=>{
  const colour=.117+.114*Math.sin(.819*x+.041*z)+.397*softstep(-99.402,-108.547,x)
  return [grade(x,z),colour,0,0]
 },.288).userData.paved=false
 const tarmac=0xc8c2bc
 pathSlope(p,-80.814,-7.613,-80.851,-27.738,6.935,grade,'road',tarmac,59)
 pathSlope(p,-80.811,-6.137,-80.814,-7.646,6.936,(x,z)=>.014+.072*softstep(6.178,7.357,-z),'cement',0xbbaea4)
 for(let j=0;j<31;j++){
  const x=-79.648+range(-.187,.087)
  const start=range(-23.454,-10.744)
  pathSlope(p,x,start,x-.023,start-range(.21,1.572),range(.031,.119),(u,v)=>grade(u,v)+.007,'road',pick([0x938980,0xa49d95,0x918e87]),6)
 }
 for(let i=0;i<109;i++){
  const x=range(-84.212,-77.587),z=range(-26.484,-8.239)
  const a=patch(p,x,z,range(.023,.088),range(.011,.104),pick([0x564f46,0x665f56,0x65594e,0x635b52]),'plain',grade(x,z)+.033)
  a.rotation.x+=Math.atan((grade(x,z-.11)-grade(x,z+.11))/.22)
 }
 const hatch=park(p,-82.237,-18.947,pi-.067,0xd5d6d7,3)
 hatch.position.y+=grade(-82.237,-18.947)+.015
 const gate=group(-86.313,grade(-86.313,-15.562),-15.562,0,p)
 for(let k=0;k<21;k++){
  const x=k*.157-1.57
  box(gate,x,.978,0,.154,1.894+range(-.018,.018),.055,pick([cedar,0xb6916e,0xb59875,0xab8158]),'wood')
 }
 for(let x of [-1.553,.185,1.553]){
  box(gate,x,.948,-.071,.135,1.949,.132,cedar,'wood')
  for(let y of [.182,1.723])box(gate,x,y,.033,.087,.074,.032,zinc)
 }
 box(gate,.179,1.176,.052,.12,.077,.082,zinc)
 box(gate,.917,1.103,.077,.036,1.816,.042,0x968262)
 post(gate,-.322,.145,.362,.068,.293,0x78baa6)
 recordParcel(gate,0,0,3.416,.211,false,2)
 const level=group(0,1.721,0,0,p)
 container(level,-84.821,-16.426,0x25262a)
 container(level,-84.784,-17.26,0x343738)
 const refuse=group(-78.936,0,-24.314,.054,level)
 box(refuse,0,.779,0,2.036,1.458,1.306,0x8aaf21)
 box(refuse,0,.129,0,2.083,.111,1.337,0x6d9018)
 box(refuse,0,1.391,0,2.177,.182,1.483,0x769b12)
 box(refuse,0,1.514,0,2.118,.106,1.437,0x2d3030)
 for(let j=-5;j<=5;j++)box(refuse,.185*j,1.576,0,.064,.106,1.397,0x393938)
 box(refuse,0,.988,.678,.867,.496,.054,0x242a1a)
 for(let j of [-1,1]){
  box(refuse,j*.982,.834,.427,.115,.332,.814,0x78961a)
  box(refuse,j*.982,.833,.844,.087,.231,.036,0x444331)
 }
 recordParcel(refuse,0,0,2.09,1.373,false,2)
 // Horizontal boards with ends returning behind the bins and the drive.
 function boards(x,z,angle,length){
  const panel=group(x,0,z,angle,level)
  const n=Math.ceil(length/2.298)
  for(let i=0;i<=n;i++){
   let X=i*length/n
   box(panel,X,.891,0,.119,1.866,.124,0x967249,'wood')
   if(i<n)for(let j=0;j<11;j++){
    box(panel,X+length/(2*n),.112+j*.152,.076,length/n-.005,.145,.042,pick([0x9a744b,0xa88660,0x8d6b4b,0x9b764f]),'wood')
   }
  }
 }
 boards(-84.744,-27.653,0,7.74)
 boards(-77.023,-13.578,pi*.5,14.212)
 boards(-84.711,-21.219,pi*.5,6.484)
 serviceLine(p,[-84.284,7.598,-6.467],[-87.352,8.334,-17.922],.493)
 for(let y of [6.588,7.671,9.04,9.731])serviceLine(p,[-84.272,y,-6.447],[-115.288,y+.086,-6.584],.443)
 // Turn the iron fence at the foot of the hill, leaving a gap exactly
 // wide enough for the concrete stair from Fitzroy.
 function spears(x,z,angle,len,n){
  const q=group(x,.091,z,angle,p),w=len/n
  const cone=new T.ConeGeometry(1,1,4)
  for(let k=0;k<=n;k++){
   const a=k*w
   box(q,a,.695,0,.068,1.419,.068,zinc)
   box(q,a,1.396,0,.118,.057,.118,0x343335)
   post(q,a,1.453,0,.042,.091,zinc)
   if(k===n)break
   for(let y of [.163,1.002,1.103])box(q,a+w*.5,y,0,w,.031,.039,zinc)
   const count=Math.round(w/.152)
   for(let t=1;t<count;t++){
    const X=a+w*t/count
    box(q,X,.638,0,.021,1.199,.022,0x282529)
    part(q,cone,X,1.273,0,.034,.13,.034,zinc)
   }
   recordParcel(q,a+w*.5,0,w,.034,false,2)
  }
 }
 spears(-111.743,-9.137,0,21.719,9)
 spears(-111.743,-9.137,pi/2,14.197,6)
 spears(-111.743,-24.882,pi/2,17.716,8)
 pathSlope(p,-111.667,-24.114,-102.282,-24.013,1.334,(x,z)=>grade(x,z)+.013,'footpath',0xbeb0a8,23)
 for(let j=0;j<6;j++)box(p,-112.119+.316*j,.146+.155*j,-24.111,.319,.158,1.493,0x9d9187,'cement')
 for(let s of [-1,1]){
  const z=-24.117+s*.728
  for(let j=0;j<=14;j++)post(p,-112.274+.133*j,.691+.066*j,z,j%7===0?.035:.012,1.012,0x232826)
  for(let y of [.351,1.116])beam(p,[-112.343,y,z],[-110.326,y+.989,z],.031,iron)
  gardenFringe(p,[-111.061,z+s*.464],[-109.655,z+s*.863],.647,.765,411,[0x3a5721,0x5d6d27,0x465f24],grade)
 }
 // The red-leaved sapling is in front of the basement lights. Fine stems
 // reach through the leaf clusters, and the trunks start at lawn height.
 function ornamental(x,z,height,radius,tones,count){
  const y=grade(x,z)
  const pt=(a,b,c)=>p.localToWorld(v(x+a,y+b,z+c))
  const a=pt(0,0,0),branch=trunk(a.x,a.z)
  const stem=[pt(0,-.145,0),pt(-.081,height*.216,.032),pt(-.167,height*.429,.066),pt(.098,height*.732,-.121),pt(-.079,height*.911,-.075)]
  branch.woodPath(stem,[.087,.067,.044,.021,.006],7)
  for(let j=0;j<count;j++){
   const t=(j+.3)/count,k=j*2.39911,r=radius*range(.622,.982)*Math.sin(t*2.617+.49)
   const tip=pt(Math.cos(k)*r,height*(.362+.607*t),Math.sin(k)*r)
   const s=stem[1+Math.floor(t*2.418)],bend=s.clone().lerp(tip,.572)
   bend.y-=.19
   branch.woodPath([s,bend,tip],[.027,.018,.005],5)
   for(let j=0;j<3;j++){
    let u=tip.clone().add(v(range(-.276,.239),range(-.236,.288),range(-.259,.235)))
    spray(u.x,u.y,u.z,radius*.366,height*.082,radius*.341,pick(tones))
   }
  }
  branch.place()
 }
 ornamental(-95.538,-13.37,3.096,.925,[0x6a742e,0x8d722b,0xaf572c,0x8d3a27,0x885b34],29)
 for(let row of [[-102.294,-11.748,5.482,.769],[-104.301,-13.404,6.264,1.105],[-108.544,-11.264,4.449,.966],[-108.266,-18.039,5.933,1.507],[-108.217,-32.821,6.339,1.764]]){
  ornamental(...row,[0x465521,0x64722d,0x70843a,0x425125,0x755f26],28)
 }
 for(let z of [-21.483,-26.662])stackCones(p,-101.391,z,.997,7.854,0x36411c)
 gardenFringe(p,[-101.736,-20.533],[-100.778,-22.481],.49,.497,411,[0x5d6430,0x73782f,0x425522],grade)
 gardenFringe(p,[-101.822,-25.512],[-101.522,-29.437],.416,.396,414,[0x39521c,0x537721,0x46561b],grade)
 for(let [x,z,h,w,col,g] of [[-114.287,-11.447,17.552,6.545,0x4e5a26,1.284],[-114.82,-23.094,14.755,5.893,0x546022,1.038],[-114.358,-31.019,18.813,6.713,0x475120,1.464],[-81.27,-29.884,11.364,4.839,0x485929,1],[-79.233,-32.304,15.214,4.121,0x455622,.851]]){
  onSite(p,x,z,(u,s)=>tree(u,s,h,w,col,38,g,.168))
 }
 seed=save
}
