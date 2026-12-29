// Street View source: Roundel on the Grafton stone pier (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0-8xuxVgYjHyT2gmc0vwCw&heading=314.73&pitch=27.46&fov=25.5
// Grafton end of the play yard. The narrow stone shaft interrupts
// the upper string course. At the foot it spreads to the full width
// of the projecting blocks. Only the block below the cap bears a disc.
{
 const z=346.917,p=group(0,1.2,z,0,euston)
 const left=253.782,end=255.933,x=255.448
 const old=seed
 seed=255448
 const brick=(a,b,y,h)=>box(p,(a+b)/2,(y+h)/2,-.146,b-a,h-y,.292,0x9f614e,'faceBrick')
 brick(254.969,end,-.148,3.91)
 brick(left+.292,end,3.91,12.41)
 recordParcel(p,(end+254.969)/2,-.146,end-254.969,.292)
 const pink=0xc8ae94,sand=0xc2aa91,dark=0x8e7965
 // A short dark repair follows the line between plinth and grass.
 const a=253.756,b=254.94
 box(p,(a+b)/2,.164,.013,b-a,.568,.061,vocationalStone(0xab9782),'cement')
 box(p,(a+b)/2,.439,.035,b-a,.031,.029,vocationalStone(0xbda48c),'cement')
 for(let j=0;j<2;j++){
  let u=253.846
  while(u<254.91){
   const t=Math.min(u+range(.013,.081),254.937),h=.229-.017*(u-left)
   const m=h+range(-.006,.013)+(j===1?-.027:0)
   const n=h+range(-.006,.016)+(j===1?-.027:0)
   face(p,[[u,.139,.047+j*.002],[t,.139,.047+j*.002],[t,n,.047+j*.002],[u,m,.047+j*.002]],
    pick(j?[0x40362e,0x302c29,0x483932]:[0x594c3e,0x655348,0x564d41]))
   u=t
  }
 }
 for(const [u,w,t] of [[254.159,.037,.324],[254.201,.048,.292],[254.246,.024,.258]]){
  box(p,u,(t+.212)/2,.046,w,t-.212,.004,0xc2af97)
 }
 simmonsBand(p,left+.048,255.028,7.151,.269,.068)
 // Broad joint behind the shaft, narrow open lines in front.
 function block(y,h,l,r,d,c){
  box(p,(l+r)/2,(y+h)/2,d/2-.017,r-l,h-y-.007,d+.034,vocationalStone(c),'cement')
 }
 box(p,x,7.676,.039,.816,9.484,.102,dark,'cement')
 box(p,255.437,1.398,.072,.975,3.092,.159,0xa48b73,'cement')
 block(-.148,.441,254.938,end,.17,0xb4937b)
 block(.441,1.782,254.943,end,.189,0xc9a689)
 block(1.782,2.47,254.943,end,.191,0xc6a78d)
 block(2.47,2.93,254.941,end,.194,pink)
 box(p,255.437,2.92,.097,.993,.038,.211,vocationalStone(sand),'cement').rotation.x=.094
 recordParcel(p,255.437,.092,.996,.203)
 const cuts=[2.934,3.463,4.337,5.674,7.016,8.464,9.875,11.191]
 for(let i=1;i<cuts.length;i++){
  const y=cuts[i-1],h=cuts[i]
  block(y,h,255.028,255.868,.111,pick([pink,sand,0xcdb39a,0xc9ae95]))
  // The side arrises catch the light before the front of the block.
  for(const d of [-1,1])box(p,x+d*.415,(y+h)/2,.107,.009,h-y-.012,.011,0xe1c5a9)
 }
 // Four changes in slope beneath the top block.
 const moulding=[[11.188,.417,.114],[11.207,.426,.122],[11.235,.427,.124],
  [11.382,.466,.148],[11.405,.485,.16],[11.442,.485,.16]]
 for(let i=1;i<moulding.length;i++){
  const [y,l,a]=moulding[i-1],[h,r,b]=moulding[i]
  face(p,[[x-l,y,a],[x+l,y,a],[x+r,h,b],[x-r,h,b]],vocationalStone(i===1?0x9e896f:i===5?0xd4c2a5:sand),'cement')
  for(const d of [-1,1]){
   const points=[[x+l*d,y,-.011],[x+l*d,y,a],[x+r*d,h,b],[x+r*d,h,-.011]]
   face(p,d===1?points.reverse():points,vocationalStone(0xbda78f),'cement')
  }
 }
 box(p,x,11.442,.073,.969,.009,.177,vocationalStone(0xd1bb9d),'cement')
 block(11.444,12.411,255.036,255.882,.132,0xc9b197)
 // A shallow disc, seen in relief against the square in profile.
 const g=new T.CylinderGeometry(1,1,1,56)
 for(const [r,depth,z,col] of [[.265,.013,.137,0xb69d81],[.26,.023,.152,0xc9ae92]])
  part(p,g,255.458,11.956,z,r,depth,r,vocationalStone(col),'cement').rotation.x=pi/2
 vocationalCoping(p,left+.275,end,[])
 vocationalCoping(p,254.962,255.921,[254.98,255.898],12.432,12.667,.16)
 seed=old
}
