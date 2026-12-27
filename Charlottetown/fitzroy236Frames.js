// Street View source: Upper windows on Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=191&pitch=5&fov=60.97
// Two tall gridded sashes and three shorter windows upstairs. Each
// shutter has louvres in two groups, separated by a deeper rail.
function shutter(u,h,left){
 const b=group(u,h*.5,.047,0,left)
 const tone=0x817886
 box(b,0,0,0,.344,h-.121,.049,tone,'wood')
 for(let side of [-1,1]){
  box(b,.154*side,0,.037,.032,h-.067,.039,0x918794)
  box(b,0,side*(h*.5-.071),.042,.346,.069,.057,grey)
 }
 box(b,0,0,.041,.32,.111,.06,grey)
 const n=Math.floor((h*.5-.112)/.048)
 for(let dir of [-1,1])for(let i=0;i<n;i++){
  const y=.086+(i+.32)*(h*.5-.181)/n
  box(b,0,y*dir,.029,.276,.036,.023,i%3?0x77717c:0x857d83).rotation.x=.281
 }
}
function sash236(parent,x,base,width,height,upper=false,flank=false){
 const e=group(x,base,.032,0,parent)
 const u=width-.147,h=height-.141
 box(e,0,height*.5,.017,width,height,.107,silver)
 box(e,0,height*.5,.077,width-.079,height-.064,.066,white)
 box(e,0,.018,.128,width+.099,.06,.206,white)
 box(e,0,height+.021,.157,width+.128,.071,.23,white)
 box(e,0,height+.073,.168,width+.231,.042,.239,silver)
 for(let s of [-1,1]){
  const centre=height*.5+s*h*.247
  const tone=upper?(s>0?0xb7c2c9:0x566473):s>0?0x435260:0x383c47
  box(e,0,centre,.108,u,h*.478,.044,tone,'glass')
  if(upper&&s===1){
   for(let i=0;i<9;i++)box(e,0,centre+.249-i*.057,.134,u-.023,.007,.014,0x9ba3a7)
  }
  for(let i of [-1,1]){
   box(e,i*u/6,centre,.139,.018,h*.479,.018,upper?silver:0xacb5bd)
   if(!upper||flank)box(e,0,centre+i*h/12,.143,u,.018,.017,0xa4abb0)
  }
 }
 box(e,0,height*.5,.154,u+.046,.052,.068,white)
 if(!flank){
  for(let sign of [-1,1])shutter(sign*(width*.5+.196),height,e)
  const bay=group(0,-.103,.199,0,e)
  box(bay,0,0,0,width-.071,.13,.217,0x706658,'wood')
  box(bay,0,.057,.081,width-.039,.036,.116,0x978c77)
  box(bay,0,.071,-.023,width-.091,.046,.154,0x423c33)
  if(!upper){
   for(let j=0;j<14;j++){
    const x=width*range(-.413,.413),y=range(.073,.149)
    box(bay,x,y,.05,range(.043,.11),range(.017,.04),.068,pick([0x38552b,0x4f6132,0x695e37])).rotation.z=range(-.671,.741)
   }
  }
 }
 return e
}
{
 for(let [x,w,h] of [[-2.105,1.177,1.398],[2.562,1.143,1.371]]){
  sash236(q,x,h,w,3.587-h)
  // Corrugated half-round well visible between the bottom trim and drive.
  for(let j=0;j<12;j++){
   const pt=k=>[x+.566*Math.cos(k*pi/12),.588,.018+.312*Math.sin(k*pi/12)]
   const [u,,z]=pt(j),[v,,t]=pt(j+1)
   face(q,[[u,.291,z],[v,.291,t],[v,.601,t],[u,.601,z]],0x909692)
   for(let y of [.431,.502,.595])beam(q,[u,y,z],[v,y,t],.012,silver)
  }
 }
 const left=sash236(q,-2.51,4.584,1.066,1.661,true)
 sash236(q,.023,4.566,1.058,1.673,true)
 sash236(q,2.521,4.532,1.089,1.694,true)
 const ac=group(.003,.334,.236,0,left)
 box(ac,0,0,0,.762,.434,.393,0xb3b3ac)
 for(let j=0;j<14;j++)box(ac,-.284+j*.034,0,.207,.019,.327,.027,0x44494f)
 box(ac,.272,.084,.215,.109,.104,.034,0x74797a)
 for(let j of [-1,1])post(ac,.273+j*.029,-.043,.215,.02,.039,0xdbd7cc).rotation.x=pi*.5
 for(let z of [2.316,5.994])sash236(east,z,4.467,.839,1.183,false,true)
 sash236(east,6.136,1.164,.953,2.127,false,true)
 const endWall=group(3.959,0,0,pi*.5,back)
 sash236(endWall,1.467,1.019,.798,1.724,false,true)
 sash236(west,-4.26,7.449,.837,1.275,true,true)
}
