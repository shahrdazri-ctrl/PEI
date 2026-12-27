// Street View source: Clapboard between the two driveways (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=92&pitch=6&fov=56.96
// The pale clapboard house sits between two narrow paved drives.
// The right bay projects to the steps. The paired meters and porch
// stairs are recessed from the front window by just over two metres.
{
 const save=seed,f=euston
 seed=5162538
 const q=group(190.265,0,133.536,pi,f)
 const w=6.18,d=11.049,a=w*.5,h=5.867,cut=2.105
 const clap=0xb1b4ad,edge=0xe6ebe5,pine=0x756454,shadeWood=0x5e5247,nightPane=0x353943
 const inset=group(0,0,-cut,0,q)
 const lane=group(a,0,0,pi*.5,q)
 const alley=group(-a,0,-cut,-pi*.5,q)
 function wallBlock(left,right,low,deep){
  const mid=(left+right)*.5,len=right-left,z=-(low+deep)*.5
  box(q,mid,.462,z,len,.955,deep-low,0x928d81,'cement')
  box(q,mid,.795,z,len+.013,.337,deep-low+.028,0xcbccc5,'cement')
  box(q,mid,(h+.94)*.5,z,len,h-.94,deep-low,clap,'side')
  box(q,mid,.986,z,len+.036,.082,deep-low+.047,0xabaa9f)
  for(let x of [left,right])box(q,x,3.347,-low,.119,4.937,.123,0xd0d3cb)
 }
 wallBlock(-a,a,cut,d)
 wallBlock(.494,a,0,cut)
 box(q,-.487,5.618,-cut+.071,5.199,.217,.243,edge)
 shade(inset,0,(cut-d)*.5,w+2.929,d+2.674)
 shade(q,1.798,-.813,4.221,4.401)
 hip(q,w-.113,d-.335,h,1.841,0x554e4b)
 box(q,0,h-.109,.005,w+.429,.124,.246,edge)
 for(let s of [-1,1])box(q,s*3.254,h-.085,-d*.5,.142,.151,d+.178,edge)
 const flue=group(.343,0,-5.27,.014,q)
 box(flue,0,7.412,0,.581,1.522,.559,0x875549,'brick')
 box(flue,0,8.151,0,.673,.084,.638,0x73574e)
 post(flue,0,8.264,0,.107,.201,0x68635e)
 post(flue,0,8.365,0,.149,.052,0x4d4b45)
 box(q,1.723,6.783,-4.622,.787,.087,.676,0x7c8181).rotation.z=-.48
 box(q,1.709,6.841,-4.622,.69,.058,.579,0xadc3cf,'glass').rotation.z=-.48
 // White-framed split sashes. The lower panes on the projecting
 // corner reflect the brick and the red panels on the other side.
 function splitPair(p,x,y,w,h,tint){
  const sash=group(x,y,.082,0,p)
  box(sash,0,0,0,w+.176,h+.158,.123,edge)
  box(sash,0,0,.068,w+.031,h+.033,.028,0x989b93)
  for(let j of [-1,1]){
   const u=j*.251*w
   box(sash,u,-.246*h,.103,.47*w,.463*h,.059,tint?0x705d5a:nightPane,'glass')
   box(sash,u,.246*h,.103,.47*w,.461*h,.055,j>0?0x4f5e6b:0x596368,'glass')
   if(tint){
    for(let k=0;k<9;k++)box(sash,u+j*(.19*w-.018*k),0,.137,.018,h-.029,.019,k%2?0xc8bdb0:0x9e9390,'glass')
    box(sash,u+j*.061,-.343*h,.142,.275,.276,.033,j>0?0x7c4247:0xa34948,'glass')
   }
   for(let s of [-1,1])box(sash,u+s*w*.078,.243*h,.159,.015,h*.481,.019,edge)
   box(sash,u,h*.249,.164,w*.483,.019,.026,edge)
  }
  box(sash,0,0,.153,.063,h,.039,edge)
  box(sash,0,0,.156,w,.048,.043,edge)
  box(sash,0,-h*.5-.042,.123,w+.215,.049,.178,edge)
 }
 splitPair(q,1.795,2.701,2.046,1.483,true)
 splitPair(lane,1.102,2.616,1.932,1.561,false)
 splitPair(inset,-1.249,2.574,1.487,1.487,false)
 pane(q,1.847,5.062,.009,1.763,1.081,2)
 pane(lane,.618,5.048,.01,.897,1.112,1)
 pane(lane,3.661,5.007,.01,.718,1.235,1)
 box(lane,3.67,4.584,.255,.559,.322,.414,0xb1b1a6)
 for(let j=0;j<9;j++)box(lane,3.57,4.477+j*.027,.466,.298,.013,.024,0x3d414a)
 box(lane,3.843,4.588,.474,.063,.149,.029,0x7c7f82)
 pane(lane,4.16,2.742,.024,.932,.617,1)
 pane(lane,7.052,2.648,.024,.491,.678)
 pane(lane,8.565,2.49,.024,.627,1.006)
 pane(alley,-6.088,2.711,.03,.627,1.061)
 box(lane,3.117,.723,.017,.837,.363,.073,0x2e3034)
 post(alley,-3.077,2.978,.122,.048,5.635,0x737672)
 box(alley,-3.077,1.362,.126,.196,.441,.154,0x484944)
 for(let x of [-3.049,.578])drain(inset,x,h-.14)
 // INCLUDE fitzroyTreePorch
 // INCLUDE fitzroyTreeDeck
 // INCLUDE fitzroyTreeGarden
 seed=save
}
