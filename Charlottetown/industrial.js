// Clad shop units and utility details. Openings are cut through the front panel
// so that a view from an angle can see into an open service bay.
function unit(p,x,z,w,d,h,rise,col,fascia=col,gap=[],mat='tin',direction=z>0?pi:0){
 const front=group(x,0,z,direction,p)
 recordParcel(front,0,-d*.5,w,d,true,0,gap)
 for(let s of [-1,1]){
  box(front,s*(w*.5-.081),h*.5,-d*.5,.162,h,d,col,mat)
  box(front,s*(w*.5-.088),.149,-d*.5,.18,.305,d,0x938e88,'cement')
  for(let u of [-d,0])box(front,s*(w*.5-.04),h*.5,u,.121,h,.122,fascia)
 }
 box(front,0,h*.5,-d+.074,w,h,.149,col,mat)
 let left=-w*.5
 for(let [start,end,low] of gap.concat([[w*.5,w*.5,h]])){
  if(start-left>.011){
   box(front,(left+start)*.5,h*.5,-.084,start-left,h,.167,col,mat)
   box(front,(left+start)*.5,.131,-.086,start-left,.263,.201,0x9f9b97)
  }
  if(low<h&&end>start)box(front,(start+end)*.5,(low+h)*.5,-.078,end-start,h-low,.159,col,mat)
  left=end
 }
 if(rise>.04){
  for(let u of [0,-d])face(front,[[-w*.5,h,u],[w*.5,h,u],[0,h+rise,u]],col,mat)
  for(let side of [-1,1]){
   let y=h+rise*.5,angle=Math.atan2(rise,w*.5),len=Math.hypot(w*.5,rise)
   box(front,side*(w*.25+.05),y+.06,-d*.5,len+.263,.145,d+.442,fascia,'tin').rotation.z=-side*angle
   for(let q of [.223,-d-.224])box(front,side*(w*.25+.05),y-.028,q,len+.33,.166,.058,fascia).rotation.z=-side*angle
   box(front,side*(w*.5+.148),h-.063,-d*.5,.137,.194,d+.52,fascia)
  }
 }else{
  box(front,0,h,-d/2,w+.195,.182,d+.195,fascia)
  box(front,0,h-.26,-.011,w,.429,.068,fascia)
 }
 if(gap.length){
  box(front,0,.029,-d*.5,w,.067,d,0x666361,'cement')
  box(front,0,h-.16,-d*.5,w,.11,d,0x77736f)
 }
 shade(front,0,-d*.5,w*1.3,d*1.3)
 return front
}
function gooseneck(p,x,y,z=0){
 const a=group(x,y,z,0,p)
 box(a,0,0,.09,.1,.128,.193,0x4c4d4d)
 box(a,0,-.029,.215,.297,.165,.085,0x353939).rotation.x=.291
 box(a,0,-.059,.262,.226,.117,.025,0xf1ecd9).rotation.x=.291
}
function bollard(p,x,z,c=0xd6aa4d,h=1.28){
 post(p,x,h*.5,z,.078,h,c)
 post(p,x,h*.93,z,.081,.086,0xffdf80)
 post(p,x,.076,z,.124,.152,0x6c6760)
}
function grate(p,x,z,r=.286){
 post(p,x,.039,z,r+.063,.018,0x938d81)
 post(p,x,.056,z,r,.018,0x484544)
 for(let k=-5;k<=5;k++){
  let d=k*r*.158
  box(p,x,.069,z+d,Math.sqrt(r*r*.89-d*d)*2,.014,.02,0xa79985)
 }
}
function hvac(p,x,y,z){
 let panel=group(x,y,z,0,p)
 box(panel,0,0,.296,.814,.77,.571,0xbcbeb7)
 for(let i=-7;i<=7;i++)box(panel,0,i*.044,.587,.759,.022,.031,0x6c7272)
 beam(panel,[-.291,.14,.024],[-.291,1.24,.024],.024,0x969590)
}
