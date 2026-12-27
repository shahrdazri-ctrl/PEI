// Street View source: White gable behind the shed (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=117&pitch=6&fov=28.22
// The dark-roofed white gable appears above the shed from the street
// opposite 228. All four upper sashes and parts of the lower row show.
// The height and distance are coupled in this narrow run of views.
// Continue only the visible mass behind the gable, without assigning a
// house number. One lower sash is visible from the lane by 240.
{
 const save=seed
 seed=441064
 const q=group(244.06,0,160.182,-pi*.5,euston)
 const ice=0xdfe3e4,white=0xf2f4ee,zinc=0xb3b8b8,roof=0x424853,grey=0x777d7f
 const a=5.48,d=8.144,wall=6.297,ridge=9.13
 box(q,0,.916,-d*.5,2*a-.096,1.354,d-.134,0x7c7975,'cement')
 box(q,0,(wall+1.488)*.5,-d*.5,2*a,wall-1.488,d,ice,'side')
 for(let z of [-d,.001]){
  face(q,[[-a,wall-.01,z],[a,wall-.01,z],[.019,ridge,z]],ice,'side')
  for(let s of [-1,1])box(q,s*a,3.854,z,.123,4.881,.113,white)
 }
 const reach=a+.359,rise=ridge-wall+.108,w=Math.hypot(reach,rise)
 for(let s of [-1,1]){
  const slope=group(s*reach*.5,ridge-rise*.5,-d*.5,0,q)
  slope.rotation.z=-s*Math.atan2(rise,reach)
  box(slope,0,.038,0,w+.047,.118,d+.596,roof,'roof')
  box(slope,0,-.084,0,w+.034,.119,d+.522,zinc)
  box(slope,0,-.044,d*.5+.272,w+.104,.136,.112,white)
  box(slope,0,.043,d*.5+.319,w+.152,.054,.086,zinc)
  box(slope,0,-.116,d*.5+.259,w+.097,.05,.091,grey)
  const lip=group(s*reach,wall,-d*.5,0,q)
  box(lip,0,-.157,0,.122,.218,d+.61,white)
  box(lip,s*.068,-.121,0,.103,.109,d+.669,grey)
  box(lip,s*.079,-.072,0,.163,.057,d+.736,white)
  box(lip,-s*.208,-.292,0,.453,.052,d+.164,zinc)
 }
 box(q,0,ridge+.111,-d*.5,.169,.075,d+.741,0x363940)
 post(q,-5.412,3.644,.129,.047,4.79,white)
 beam(q,[-5.412,6.009,.132],[-5.864,6.091,.121],.049,white)
 beam(q,[-5.4,1.272,.132],[-5.313,1.1,.466],.051,zinc)
 // The sash third from the left is noticeably shallower in the photos.
 const openings=[[-4.194,.719,4.845,1.124],[-.806,.67,4.809,1.148],
  [1.982,.713,5.181,.826],[4.112,.712,4.819,1.136]]
 for(let [x,w,b,h] of openings)for(let lower of [false,true]){
  const lo=lower?2.241:b,ht=lower?1.387:h
  const f=group(x,lo,.037,0,q)
  box(f,0,ht*.5,.011,w+.078,ht+.081,.093,zinc)
  box(f,0,ht*.5,.056,w,ht,.075,white)
  box(f,0,.012,.096,w+.107,.056,.167,white)
  box(f,0,ht+.003,.087,w+.072,.04,.105,white)
  const pane=ht*.5-.071
  for(let s of [-1,1]){
   const u=ht*.5+s*(pane*.5+.01)
   box(f,0,u,.092,w-.107,pane,.031,pick([0x273236,0x364245,0x31393a]),'glass')
   if(s>0){
    box(f,0,u,.115,.018,pane,.024,0x8e938f)
    box(f,0,u,.119,w-.107,.018,.018,0x90938f)
   }
  }
  box(f,0,ht*.5,.125,w-.071,.052,.041,white)
 }
 // An oblique look up the lane reveals a lower sash through the
 // branches above the end of the timber fence.
 const lane=group(250.881,2.887,154.675,pi,euston)
 box(lane,0,.588,.019,.832,1.227,.093,white)
 box(lane,0,.588,.071,.729,1.102,.052,0x252f32,'glass')
 box(lane,0,.011,.106,.933,.064,.166,zinc)
 box(lane,0,.598,.114,.751,.045,.055,zinc)
 for(let s of [-1,1]){
  box(lane,0,.596+s*.249,.109,.725,.017,.021,0x818584)
  box(lane,s*.117,.596,.109,.012,1.085,.022,0x868986)
 }
 shade(q,0,-3.922,13.731,10.441)
 seed=save
}
