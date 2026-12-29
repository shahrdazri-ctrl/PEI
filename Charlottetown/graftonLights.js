// Street View source: Weymouth lights in front of Holland College (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MQ1b2P6lMzvOAYfTvp2kaA&heading=327&pitch=9&fov=56.49
// Weymouth and Grafton. The photos establish the indications and equipment.
// The 60 second sequence and 3 second all-red clearances are simulated.
const graftonLenses=[]
function graftonPhase(time,alongGrafton){
 const t=(time+(alongGrafton?30:0))%60
 return {lamp:t<24?'green':t<27?'amber':'red',ped:t<12?'walk':'stop'}
}
function updateGraftonSignals(time){
 const phases=[graftonPhase(time,false),graftonPhase(time,true)]
 for(const [mesh,axis,aspect] of graftonLenses){
  const phase=phases[axis]
  mesh.material.visible=aspect===phase.lamp||aspect===phase.ped
 }
}
{
 const alloy=0xd6d5cb,strap=0x888a86,black=0x262729
 function lens(p,x,y,axis,aspect){
  const ped=aspect==='walk'||aspect==='stop',round=aspect==='green'||aspect==='amber'
  const w=ped?.314:.349,h=ped?.331:.36
  box(p,x,y,0,w,h,.195,black)
  const tint={red:0x741b24,green:0x214544,amber:0x60381e,stop:0x443d35,walk:0x393d39}[aspect]
  if(round||ped)post(p,x,y,.105,.135,.028,tint).rotation.x=pi/2
  else box(p,x,y,.105,.285,.28,.023,tint)
  // Open bottom hoods. The centre pair have curved crowns.
  if(round){
   let prev
   for(let i=0;i<=8;i++){
    const a=i*pi/8,b=[x+.159*Math.cos(a),y+.156*Math.sin(a),.094]
    if(i>0)face(p,[prev,b,[b[0],b[1],.28],[prev[0],prev[1],.28]],black)
    prev=b
   }
  }else box(p,x,y+h*.45,.181,w,.017,.226,0x232326)
  for(let side of [-1,1]){
   const u=x+side*(w*.5-.012)
   face(p,[[u,y-h*.43,.09],[u,y-h*.43,.139],[u,y+(round?0:h*.46),.285],[u,y+(round?0:h*.46),.09]],black)
  }
  const label=sign(p,x,y,.123,.28,.28,'rgba(0,0,0,0)',g=>{
   g.scale(.01,.01)
   g.fillStyle={red:'#ff2437',green:'#16ffc7',amber:'#ffb638',stop:'#ff623b',walk:'#f5ffef'}[aspect]
   g.strokeStyle=g.fillStyle
   const disc=(u,v,r)=>{g.beginPath();g.arc(u,v,r,0,2*pi);g.fill()}
   function limb(a,b,c,d,r){
    g.lineWidth=r;g.lineCap='round';g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()
   }
   if(aspect==='walk'){
    disc(15,4,2.5);limb(14,9,13,15,4)
    for(let side of [-1,1]){
     limb(14,8,14+side*6,12-side*2,2.5)
     limb(13,15,13+side*6,24,3)
    }
   }else if(aspect==='stop'){
    for(let j=0;j<4;j++)limb(8+j*3.3,5+Math.abs(j-1)*1.7,8+j*3.3,16,2.4)
    disc(13,17,6.5);limb(16,19,22,12,3);g.fillRect(9,20,9,5)
   }else{
    if(round)disc(14,14,13)
    else g.fillRect(.6,.6,26.8,26.8)
    g.fillStyle='rgba(255,255,210,.5)'
    for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)if(!round||i*i+j*j<27)disc(14+2.3*i,14+2.3*j,.56)
   }
  })
  if(label)graftonLenses.push([label,axis,aspect])
 }
 // Local -X runs from mast toward the crown, +Z faces the approaching lane.
 for(const [x,z,yaw,reach,rise,crown,axis] of [
  [162.57,352.08,.012,4.17,5.12,5.39,0],
  [145.59,379.97,pi+.056,4.17,5.23,5.1,0],
  [143.18,359.41,pi/2-.044,4.83,5.09,4.58,1],
  [167.23,374.77,-pi/2+.036,4.02,5.25,5.07,1]
 ]){
  const m=group(x,0,z,yaw,euston)
  box(m,0,.207,0,.511,.431,.514,0xb5a793,'cement')
  box(m,0,.431,0,.306,.034,.306,strap)
  for(let u of [-.118,.118])for(let v of [-.118,.118])post(m,u,.472,v,.021,.067,iron)
  post(m,0,(crown+.44)/2,0,.091,crown-.44,alloy)
  post(m,0,.881,0,.103,.86,0xb3b2a9)
  post(m,0,crown,0,.102,.045,strap)
  recordParcel(m,0,0,.455,.456,false,2)
  const top=rise-1.04
  for(let y of [top,top-.646,3.22,2.429,1.297]){
   post(m,0,y,0,.111,.078,strap)
   box(m,-.109,y,0,.057,.121,.11,alloy)
  }
  const arm=(s,d)=>[-s*reach,top+1.04*s+1.337*s*(1-s)-d*.646*(1-s/.63)*(1+.84*s),0]
  for(let d of [0,1]){
   for(let i=0;i<(d?7:11);i++)beam(m,arm(i*.09,d),arm((i+1)*.09,d),d?.04:.052,alloy)
  }
  for(let s of [.166,.385,.609])beam(m,arm(s,0),arm(s,1),.032,alloy)
  const head=group(-reach,rise,0,0,m)
  box(head,0,0,-.04,1.665,.548,.063,0x4c4e4b)
  box(head,0,0,-.041,1.58,.604,.064,0x4c4e4b)
  for(let i of [-1,1])box(head,i*.561,0,-.125,.061,.437,.124,strap)
  for(let [i,aspect] of ['red','amber','green','red'].entries())lens(head,(i-1.5)*.36,0,axis,aspect)
  const estate=axis&&yaw<0,campus=!axis&&yaw<1
  for(let j=0;j<2;j++){
   // The lens facing up Weymouth is in front of this mast. At the
   // other corners its back can be seen from the near crosswalk.
   const u=estate?(j?-.021:.494):(j?(campus?-.031:-.144):.365)
   const z=estate?(j?.343:.056):(j?(campus?.461:-.329):.086)
   const h=estate?(j?2.884:2.932):2.834
   const p=group(u,h,z,j?-pi/2:0,m)
   for(let y of [-.383,.383])beam(m,[0,h+y,0],[u,h+y,z],.026,alloy)
   box(p,0,0,-.019,.367,.713,.156,iron)
   lens(p,0,.17,j?1-axis:axis,'stop')
   lens(p,0,-.17,j?1-axis:axis,'walk')
  }
  if(estate){
   box(m,0,1.493,.157,.196,.614,.138,0x8c8d86)
   box(m,0,1.493,.241,.187,.598,.041,0xb9b6ad)
   beam(m,arm(.567,0),arm(.635,0),.064,0xe8b32e)
   const control=group(-.173,3.012,-.072,-pi/2+.18,m)
   beam(m,[0,3.046,0],[-.15,3.046,-.067],.037,strap)
   box(control,0,0,0,.279,.381,.141,0x9aa2a5)
   box(control,0,0,.091,.273,.364,.024,0xc0c3cd)
   for(let h of [-.112,.112])box(control,.15,h,.052,.018,.053,.068,iron)
   beam(m,[0,4.985,0],[-.08,5.031,.209],.037,alloy)
   post(m,-.079,4.949,.209,.086,.174,0xafb5b4)
   post(m,-.079,4.837,.209,.078,.102,black)
  }
 }
}
