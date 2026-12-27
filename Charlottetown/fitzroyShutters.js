// Street View source: Shutters at 236 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=164&pitch=3&fov=73.12
// Match the edge of the loading area on the other side of the house.
function shopGrade(x,z){
 const top=.411+.214*softstep(260,252.336,x)
 const crest=softstep(129.737,131.677,z)
 const walk=.088-Math.max(0,129.988+.004*(x-251)-z)*.462
 const ramp=walk+.188*crest+(top-.276)*softstep(130.91,135.517,z)
 const high=.154*softstep(135.166,145.019,z)+.171*softstep(140.042,150.541,z)
 const service=.101*softstep(252.886,255.864,x)*softstep(143.78,146.11,z)
 return ramp+high-service+.004*crest*Math.sin(3.71*x+1.713*z)
}
// The wall at 236 stands beyond the wide shared drive. The gable on
// the drive side carries the high timber landing and a sloping addition.
// The ground floors of the two neighbouring houses sit at different levels.
{
 const keep=seed
 seed=236497
 const q=group(246.21,0,135.562,pi-.002,euston)
 const frost=0xe2e5e3,white=0xf3f4ef,slate=0x525761,silver=0xc3caca
 const walnut=0x86674f,grey=0x8d8490,dark=0x343338,red=0x9c2344
 const half=4.506,d=8.636,w=half*2,wall=6.638,rise=3.118
 const east=group(half,0,0,pi*.5,q),west=group(-half,0,0,-pi*.5,q)
 box(q,0,.346,-d*.5,w-.144,.701,d-.053,0x756c62,'cement')
 box(q,0,(wall+.642)*.5,-d*.5,w,wall-.642,d,frost,'side')
 box(q,0,.687,-d*.5,w+.07,.088,d+.09,0xcbcfca)
 box(q,0,.765,.042,w+.123,.047,.092,white)
 for(let s of [-1,1]){
  let wing=s<0?west:east,mid=s*d*.5
  face(wing,[[mid-d*.5,wall-.015,0],[mid+d*.5,wall-.015,0],[mid,wall+rise,.001]],frost,'side')
  for(let z of [0,-d])box(q,half*s,3.607,z,.147,6.091,.139,white)
 }
 const reach=d*.5+.368,angle=Math.atan2(rise+.119,reach),len=Math.hypot(reach,rise+.119)
 for(let s of [-1,1]){
  const r=group(0,wall+(rise-.119)*.5,-d*.5+s*reach*.5,0,q)
  r.rotation.x=s*angle
  box(r,0,.046,0,9.998,.139,len+.088,0x51535c,'roof')
  for(let x of [-4.896,4.896]){
   box(r,x,-.028,0,.191,.162,len+.087,silver)
   box(r,x,-.074,0,.207,.078,len+.067,white)
  }
  const lip=group(0,wall,-d*.5+s*reach,s>0?0:pi,q)
  box(lip,0,-.267,-.154,w+.774,.088,.458,silver)
  box(lip,0,-.172,.004,w+.844,.143,.084,white)
  box(lip,0,-.095,.064,w+.928,.086,.114,silver)
  box(lip,0,-.046,.106,w+.946,.051,.086,white)
  box(lip,0,-.375,-.314,w+.121,.121,.139,frost)
  if(s>0)for(let x of [-4.314,4.272]){
   post(lip,x,-3.096,-.27,.046,5.823,white)
   beam(lip,[x,-.111,.069],[x,-.346,-.275],.051,white)
   for(let y of [-1.379,-3.662,-5.61])box(lip,x,y,-.265,.157,.037,.117,silver)
   beam(lip,[x,-5.982,-.267],[x,-6.12,.082],.057,silver)
  }
 }
 box(q,0,wall+rise+.119,-d*.5,10.048,.105,.176,0x45424a)
 // Single flue with a small, round rain cap above the clay collar.
 const chimney=group(-.747,9.881,-4.444,0,q)
 box(chimney,0,.231,0,.496,1.632,.582,0x94554c,'redBlock')
 box(chimney,0,1.048,0,.571,.107,.667,0x887266,'cement')
 post(chimney,0,1.207,0,.088,.236,0x5f6263)
 post(chimney,0,1.326,0,.152,.051,0x45494d)
 post(chimney,0,1.363,0,.101,.038,0x999490)
 // The exposed end of the rear shed roof begins partway up the old gable.
 const back=group(.657,0,-d,0,q)
 box(back,0,.311,-2.147,w-1.148,.671,4.341,0x6e6c69,'cement')
 box(back,0,3.008,-2.002,w-1.114,4.951,4.082,frost,'side')
 const drop=1.129,deep=4.296
 for(let [x,s] of [[-3.959,-1],[3.958,1]]){
  const pts=[[x,5.459,-.006],[x,6.558,-.006],[x,5.48,-4.044]]
  face(back,s<0?pts:pts.reverse(),frost,'side')
  box(back,x,2.939,-3.996,.117,5.088,.137,white)
 }
 const lean=group(0,6.068,-deep*.471,0,back)
 lean.rotation.x=-Math.atan2(drop,deep)
 const extent=Math.hypot(drop,deep)+.37
 box(lean,0,.053,0,w-.659,.109,extent,slate,'roof')
 for(let s of [-1,1])box(lean,s*4.121,-.045,0,.121,.186,extent,white)
 box(back,0,5.421,-4.31,8.329,.124,.104,silver)
 box(back,0,5.479,-4.316,8.329,.058,.128,white)
 post(back,3.867,3.048,-4.188,.047,4.978,silver)
 shade(q,0,-5.925,12.766,15.099)
 // INCLUDE fitzroy236Frames
 // INCLUDE fitzroy236Entries
 // INCLUDE fitzroy236Landing
 // INCLUDE fitzroy236Paving
 // INCLUDE fitzroy236Lane
 seed=keep
}
