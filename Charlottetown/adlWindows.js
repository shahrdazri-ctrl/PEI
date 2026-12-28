// Street View source: Four blue blinds at ADL (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=328&pitch=1&fov=94.94
// The line of the sills turns very slightly relative to the office.
// All X values inside the group are distances from the end of the trim.
{
 const front=group(189.02,0,111.552,-.0158,euston)
 const al=0xd8dce1,edge=0xf6f6f2,shadow=0x737f8c,seal=0x242a32
 const paint=0xe3e9f0,base=0x444b61
 function cap(p,a,b,y){
  const w=b-a,x=(a+b)/2
  box(p,x,y-.119,-.077,w,.218,.233,0xd6d9e0,'sheet')
  box(p,x,y-.012,-.064,w+.021,.037,.279,edge)
  box(p,x,y-.226,.022,w,.024,.057,shadow)
  box(p,x,y-.202,.042,w,.026,.025,al)
 }
 function grille(p,x,y,z,w,h,n){
  const s=group(x,y,z,0,p)
  box(s,0,0,-.024,w,h,.079,edge)
  box(s,0,0,.016,w-.069,h-.066,.015,seal)
  const dy=(h-.068)/n
  for(let j=0;j<n;j++){
   const f=h/2-.034-(j+.5)*dy
   box(s,0,f,.045,w-.073,dy*.54,.075,0xabb4bc).rotation.x=.52
   box(s,0,f-dy*.238,.082,w-.075,.016,.019,edge)
  }
  for(let k of [-1,1])box(s,k*(w-.034)/2,0,.041,.034,h,.073,al)
 }
 // Tinted panes sit in front of the shade fabric. Keep an open gap
 // behind the lower lights and a metal lining on the reveals.
 function bank(p,start,end,heights,blinds,high){
  const w=(end-start)/4,[a,b,c,d]=heights,top=heights.at(-1)
  const span=end-start,mid=(start+end)/2
  box(p,mid,(a+top)/2,-.38,span,top-a,.073,0x071c30)
  box(p,mid,a-.017,.008,span+.044,.064,.172,shadow)
  box(p,mid,a+.009,.063,span+.055,.028,.089,al)
  box(p,mid,top+.027,-.028,span+.057,.064,.122,shadow)
  for(let j=0;j<4;j++){
   const x=start+w*(j+.5)
   for(const [l,h] of [[a,b],[heights.at(-2),top]]){
    box(p,x,(l+h)/2,-.088,w-.023,h-l,.11,0x7c343f)
    box(p,x,(l+h)/2,-.023,w-.068,h-l-.065,.029,[0xe96a7e,0xe26076,0xe56677,0xdf6071][j],'sheet')
    box(p,x,h-.05,-.004,w-.082,.024,.015,0x9c3948)
    box(p,x,l+.039,-.003,w-.082,.012,.018,0xf58688)
   }
   const [lo,hi,tint]=blinds[j]
   if(hi>lo){
    box(p,x,(hi+lo)/2,-.112,w-.086,hi-lo,.017,tint)
    // Smooth blue roller fabric and a dark header just below the transom.
    box(p,x,hi-.013,-.082,w-.085,.033,.054,0x143451)
    box(p,x,lo,-.094,w-.087,.023,.034,shadow)
    if(!high)for(let y=lo+.039;y<hi;y+=.043)
     box(p,x,y,-.101,w-.102,.007,.01,0x667785).rotation.x=-.4
   }
   for(let k=1;k<heights.length-2;k++){
    const l=heights[k],h=heights[k+1]
    if(high&&j>=2&&k===3)grille(p,x,(l+h)/2,-.02,w-.05,h-l-.028,5)
    else part(p,plane,x,(l+h)/2,.002,w-.049,h-l-.025,1,high&&k===2?0x3393d1:0x0a3251,'displayGlass')
   }
   for(let y of heights){
    box(p,x,y,-.062,w-.044,.067,.174,seal)
    box(p,x,y,.019,w-.054,.055,.046,al)
    box(p,x,y+.019,.043,w-.072,.012,.01,edge)
   }
   box(p,x,b+.022,-.177,w-.077,.038,.327,shadow)
  }
  if(high)for(let i of [0,3]){
   const x=start+w*(i+.5)
   for(let k of [-1,1]){
    box(p,x+k*(w/2-.084),(b+c)/2,.027,.074,c-b,.078,al)
    box(p,x,k<0?b+.054:c-.052,.036,w-.112,.048,.061,al)
   }
   box(p,x,b+.059,.075,.115,.032,.027,shadow)
  }
  for(let i=0;i<=4;i++){
   const x=start+i*w,y=(top+a)/2,h=top-a+.063
   box(p,x,y,-.139,.087,h,.353,shadow)
   box(p,x,y,.037,.068,h,.065,al)
   box(p,x-.014,y,.071,.031,h,.009,edge)
   for(let t of heights)box(p,x,t,.073,.068,.008,.01,shadow)
  }
 }
 // Behind the reveal the depth is a closure to the office roof line.
 // The wall and projecting units need separate collision widths.
 box(front,4.971,3.041,-2.819,9.955,6.443,4.876,0x75767a)
 recordParcel(front,4.971,-.17,9.965,.513)
 box(front,4.971,.463,-.193,9.949,1.238,.36,base,'cement')
 box(front,7.28,3.857,-.197,5.325,5.57,.394,paint,'paintedBrick')
 box(front,2.299,6.551,-.223,4.664,.181,.407,paint,'paintedBrick')
 cap(front,0,9.951,6.675)
 box(front,4.968,6.25,-2.68,9.95,.095,5.101,0x82828a,'roof')
 bank(front,.012,4.637,[1.096,2.053,2.676,4.07,4.786,6.456],
  [0x449ad5,0x409ad7,0x4798d1,0x4095ce].map(c=>[2.711,3.968,c]),true)
 for(const [x,w,y] of [[1.963,.412,.851],[4.39,1.062,.864],[6.227,1.035,.861],[8.086,1.012,.859]])
  grille(front,x,y,-.014,w,.472,2)
 for(let y of [5.357,5.931])box(front,7.299,y,.041,1.179,.064,.092,edge)
 grille(front,7.299,5.645,.002,1.169,.614,4)
 function cameraMount(p,x,y){
  box(p,x,y,0,.156,.12,.088,shadow)
  beam(p,[x,y,.033],[x+.031,y+.035,.234],.024,al)
  const q=group(x+.031,y+.012,.244,.736,p)
  q.rotation.x=.36
  for(const [z,r,h,c] of [[.034,.067,.193,al],[.134,.057,.014,seal],[.145,.035,.013,0x152432]])
   post(q,0,0,z,r,h,c).rotation.x=pi/2
  box(q,0,.065,.062,.132,.014,.217,edge)
 }
 function condenser(p,x,y,pipeX,pipeY){
  const q=group(x,y,0,0,p),porcelain=0xc9cbcc
  recordParcel(q,0,.244,1.19,.526,false)
  // Angle brackets under the casing, retaining feet and disconnect.
  for(let s of [-1,1]){
   const u=s*.318
   box(q,u,-.403,.244,.043,.045,.492,shadow)
   box(q,u,-.361,.25,.091,.041,.304,seal)
   box(q,u,-.423,.022,.046,.607,.046,shadow)
   beam(q,[u,-.69,.03],[u,-.42,.424],.016,shadow)
  }
  box(q,0,0,.256,1.028,.693,.364,porcelain,'sheet')
  box(q,0,.338,.253,1.047,.036,.385,al)
  box(q,0,-.325,.253,1.036,.038,.374,0x979fa8)
  box(q,.281,0,.439,.008,.65,.01,shadow)
  box(q,.411,.232,.442,.137,.062,.011,0x8c3e3d)
  box(q,.411,.179,.442,.119,.022,.011,shadow)
  for(let s of [-1,1]){
   for(let i=0;i<11;i++)box(q,s*.516,.228-i*.046,.246,.01,.023,.246,0x737a80)
  }
  const fan=group(-.118,0,.442,0,q)
  const disk=(r,z,c)=>part(fan,new T.CylinderGeometry(r,r,.012,36),0,0,z,1,1,1,c).rotation.x=pi/2
  disk(.317,.002,al)
  disk(.301,.012,0x48535b)
  for(let i=0;i<5;i++){
   const blade=group(0,0,.023,0,fan)
   blade.rotation.z=i*2*pi/5
   part(blade,new T.CircleGeometry(1,18),.033,.166,0,.084,.124,1,0x646b70).rotation.z=-.27
  }
  disk(.071,.026,shadow)
  for(let i=-10;i<=10;i++){
   const u=i*.028,h=Math.sqrt(.09-u*u)
   box(fan,u,0,.039,.008,h*2,.009,0xb4b9bb)
   if(i%2===0)box(fan,0,u,.044,h*2,.007,.009,0x8c959a)
  }
  box(q,.915,.16,.067,.145,.233,.12,shadow)
  box(q,.915,.186,.129,.157,.156,.031,0xafb7bc)
  for(let i=0;i<2;i++){
   const loop=[[.51,-.151,.254],[.593,-.271,.21],[.748,-.313,.154],[.87,-.236,.104],[.914,.061,.085]]
   if(i)for(const pt of loop.slice(1,4))pt[1]-=.066
   for(let n=1;n<loop.length;n++)beam(q,loop[n-1],loop[n],.016,i?al:seal)
  }
  const t=pipeX-x
  box(q,t,(pipeY-y-.24)/2,.05,.093,pipeY-y+.24,.096,edge)
  box(q,t,pipeY-y,.05,.124,.095,.108,al)
  if(t>1){
   box(q,(t+.571)/2,-.249,.053,t-.571,.091,.098,edge)
   box(q,t,-.234,.056,.114,.115,.11,al)
  }
 }
 cameraMount(front,8.739,6.093)
 condenser(front,7.069,1.534,7.648,3.587)
 beam(front,[7.65,1.218,.061],[7.65,.631,.04],.013,al)
 beam(front,[7.65,.631,.04],[7.745,.563,.11],.013,al)
 // INCLUDE adlLower
}
