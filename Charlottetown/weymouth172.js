// Street View source: 172 Weymouth Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=AmgRchtqZ5VCTk6T0TWsxA&heading=50&pitch=6&fov=80.97
// The two windows on the left are narrower than the three on the right.
// The white room over the blue porch projects almost two metres forward.
// The roofline, right-hand entry and side meters are visible from No. 167.
{
 const p=weymouth,save=seed
 seed=398622
 const q=group(-176.756,0,14.989,pi,p)
 const frost=0xedece7,snow=0xf2f0ef,trim=0x303d56,blue=0x293753,light=0xb5c6d5,shale=0x57575c
 const w=11.216,d=9.177,mid=.029
 const main=group(mid,0,0,0,q)
 walls(main,w,d,6.439,frost,1.065)
 box(main,0,.698,-d*.5,w+.014,.708,d+.012,0x776252,'redBlock')
 box(main,0,1.159,.021,w+.134,.194,.11,0xe5e3db)
 gable(group(-w*.5,0,-d*.5,-pi*.5,main),d,w,6.448,2.213,frost,shale)
 box(main,0,6.387,.162,w+.324,.149,.348,snow)
 box(main,0,6.426,.36,w+.367,.117,.107,0xe9e8e6)
 box(main,0,6.274,.107,w+.129,.088,.19,0xb3a591)
 chimneypot(main,4.831,8.302,-1.919,.472,2.282,0x8b674e)
 for(let s of [-1,1]){
  const side=group(mid+w*s*.5,0,-d*.5,s*pi*.5,q)
  box(side,-s*d*.5,3.748,.02,.143,5.385,.155,snow)
  box(main,s*w*.5,6.339,.193,.177,.193,.269,0xe3e3de)
  const x=s*5.427
  beam(q,[x,6.472,.382],[x,5.917,.108],.053,0xe0e0df)
  box(q,x,3.163,.108,.1,5.506,.103,0xe6e4e1)
  beam(q,[x,.418,.115],[x+s*.112,.095,.664],.055,0xeeeee8)
  for(let y of [1.456,4.172,5.571])box(q,x,y,.11,.145,.039,.13,0xbfbab4)
  if(s>0)pane(side,-.399,7.238,.072,.539,.886,1,snow)
 }
 const right=group(5.63,0,-2.139,pi*.5,q)
 box(right,.197,1.328,.058,.049,2.516,.063,0x57585d)
 box(right,.197,1.775,.114,.647,.309,.217,0x4c4c4b)
 for(let u of [.037,.357]){
  post(right,u,1.781,.246,.128,.13,0x2e3033).rotation.x=pi*.5
  post(right,u,1.781,.321,.088,.07,0x667075,'glass').rotation.x=pi*.5
  post(right,u,.85,.131,.024,1.597,0x717170)
 }
 pane(right,1.722,4.908,.057,.816,.921,2,snow)
 const vestibule=group(2.526,0,.019,0,right)
 box(vestibule,0,1.611,.278,1.595,3.223,.557,frost,'side')
 box(vestibule,0,1.793,.612,.925,2.141,.093,0xf1ebe5)
 pane(vestibule,0,2.287,.668,.642,.686,1,snow)
 porchRoof(vestibule,0,3.314,1.947,.674,.482,shale)
 for(let i=0;i<3;i++)box(vestibule,0,.356-.0812*i,.818+.258*i,1.181,.712-.1624*i,.262,0xa7a098,'cement')
 // A pair of slim upper sashes faces the service lane.
 const left=group(-5.59,0,-4.608,-pi*.5,q)
 for(let x of [-.663,.719])pane(left,x,7.387,.06,.449,.851,1,trim)
 function traditional(panel,x,low,high,width,n,blinds=false,plain=false){
  const h=high-low,b=width/n,r=group(x,low+.5*h,.038,0,panel)
  box(r,0,0,.048,width,h,.086,trim)
  for(let i=0;i<n;i++){
   const u=b*(i+.5)-width/2
   box(r,u,0,.095,b-.121,h-.142,.046,0xdcdeda)
   box(r,u,0,.127,b-.19,h-.222,.027,plain?0x697e93:0x374354,'glass')
   if(plain)continue
   box(r,u,h*.214,.149,b-.191,h*.399,.024,blinds?0x938879:0x677480,'glass')
   if(blinds)for(let j=0;j<21;j++){
    const y=h*.427-.055*j
    box(r,u,y,.166,b-.191,.021,.009,j<10?0xaca297:0x716b68)
   }
   box(r,u,.017,.171,b-.152,.051,.038,light)
   for(let k=-1;k<=1;k++)box(r,u+k*(b-.19)*.25,h*.214,.172,.017,h*.407,.016,light)
   box(r,u,h*.308,.174,b-.19,.015,.021,light)
   box(r,u,-h*.412,.157,b-.194,.018,.016,0x908d85)
  }
  box(r,0,-h*.5+.016,.087,width+.037,.068,.16,blue)
 }
 traditional(q,-3.532,1.834,3.589,1.919,2,true)
 traditional(q,-3.532,4.743,6.174,1.931,2)
 traditional(q,3.217,1.834,3.627,2.663,3,true)
 traditional(q,3.217,4.682,6.197,2.662,3)
 const wing=group(0,0,1.947,0,q)
 box(wing,0,4.989,-.988,3.051,2.992,2.028,frost,'side')
 box(wing,0,6.429,.087,3.236,.096,.114,0xcbc9bc)
 box(wing,0,6.536,.137,3.31,.085,.136,snow)
 pediment(wing,0,6.563,.025,3.315,.824,4.693,frost,snow,shale,'side',.179)
 box(wing,0,6.636,.093,3.195,.037,.121,0x858787)
 traditional(wing,.003,4.641,6.137,2.573,3,false,true)
 for(let s of [-1,1]){
  const side=group(s*1.536,0,-.99,s*pi*.5,wing)
  traditional(side,0,4.663,6.146,1.562,2)
  box(wing,s*1.507,4.974,.033,.113,2.974,.137,snow)
  box(side,0,6.419,.073,2.218,.126,.206,snow)
 }
 seed=save
}
