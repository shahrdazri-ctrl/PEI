// Street View source: Weymouth beyond the stone wall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=f-HhWOM8hKaeHT7Pol0sIw&heading=317&pitch=-3&fov=100
// End of the previous cut is shared by asphalt, sidewalks and navigation.
// Keep the first white dash separate from the continuous yellow line.
const wePastDairy=[
 weToFitzroy.at(-1),[-87.204,-3.312,8.509],[-82.15,-3.327,8.568],
 [-78.081,-3.366,8.631],[-73.562,-3.402,8.692],[-69.472,-3.475,8.803],
 [-66.043,-3.519,8.914],[-63.298,-3.54,9.026],[-59.19,-3.554,9.167],
 [-55.972,-3.568,9.321],[-52.443,-3.594,9.474],[-49.337,-3.61,9.581]
]
{
 const old=seed,p=weymouth
 seed=90933
 const road=curvingRoad(p,wePastDairy,0xb3ada7,.0316,[false,false])
 road.walk(0,-90.831,-49.337,1.381,[[-62.132,-49.337]])
 road.walk(1,-90.831,-49.337,1.309,[[-80.008,-70.521],[-58.573,-49.337]])
 const paint=(x,z,u,t,w,c)=>{
  ribbon(p,x,z,u,t,w,c,'plain',.041)
  for(let i=0;i<(u-x)*6;i++){
   const f=r(),a=x+(u-x)*f,b=z+(t-z)*f+range(-.045,.045)
   ribbon(p,a,b,a+range(.013,.095),b+.004,range(.007,.022),0x928579,'road',.043)
  }
 }
 for(let [a,b,x,z] of [[-90.831,2.499,-80.1,2.725],[-80.1,2.725,-66.043,2.95],[-66.043,2.95,-49.337,2.942]])
  paint(a,b,x,z,.102,0xe5be72)
 for(let [a,b,x,z] of [[-66.043,3.087,-63.849,3.256],[-59.19,3.682,-55.972,4.136],[-52.443,4.74,-49.337,5.125]])
  paint(a,b,x,z,.12,0xf0ede1)
 seed=old
}
