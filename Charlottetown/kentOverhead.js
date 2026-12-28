// Street View source: Rubber seal at the overhead door (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=308&pitch=0&fov=37.85
// The apron beside the two box trucks leads around a projecting elbow
// to the overhead door. Retain the clear strip between apron and fence.
{
 const p=group(0,1.2,0,0,euston),trim=0xece8df,ash=0xd9d6d2,concrete=0xcdb597
 // Connect the long, low return with the roof over the grey door.
 box(p,422.907,-1.151,221.063,2.166,.623,1.886,concrete,'cement')
 box(p,422.907,.724,221.063,2.151,3.247,1.888,ash,'cedar')
 face(p,[[421.823,1.647,225.976],[421.823,1.647,231.364],[421.823,3.077,231.364],[421.823,3.077,225.976]],ash,'cedar')
 const q=group(424.039,0,0,pi/2,p)
 box(q,-225.573,1.514,.071,.404,.395,.078,0x7d7365)
 box(q,-225.573,1.543,.137,.316,.275,.086,0xc7bcab)
 const wing=group(422.961,2.648,220.921,0,p)
 wing.rotation.z=-.383
 box(wing,0,0,0,2.741,.135,1.659,0x747261,'roof')
 box(p,424.183,2.091,226.943,.168,.176,13.656,trim)
 box(p,424.195,2.172,226.943,.183,.057,13.71,0xb3b1a5)
 for(let i=0;i<6;i++)box(p,422.27,2.662+.049*i,233.51,.282,.021,.048,0x85817a)
 // Offset parapets, rubber dock seal, steel bumper guards and threshold.
 for(let [x,z,w,h] of [[423.719,223.748,3.408,3.789],[427.771,221.432,4.666,3.776]]){
  const d=z-217.933
  box(p,x,-1.21,z-d/2,w,.925,d,concrete,'cement')
  box(p,x,(h-.764)/2,z-d/2,w,h+.764,d,ash,'cedar')
  box(p,x,h-.107,z-d/2,w+.087,.307,d+.104,trim)
  box(p,x,h-.268,z+.04,w+.083,.023,.038,0x83776c)
  box(p,x,h+.054,z-d/2,w+.125,.034,d+.128,0x9c9893)
 }
 const door=group(428.019,0,221.441,0,p)
 box(door,0,.657,.052,2.806,3.012,.082,0x403f3b)
 for(let i=0;i<7;i++)box(door,0,-.592+i*.391,.123,2.569,.38,.072,white,'sheet')
 box(door,0,2.053,.284,3.151,.324,.557,0x504f49)
 for(let s of [-1,1]){
  box(door,s*1.428,.671,.263,.252,2.919,.424,0x514e49)
  box(door,s*1.43,.669,.485,.143,2.83,.07,0x635e55)
  box(door,s*1.296,-.964,.304,.217,.549,.506,0x35322e)
  for(let j=0;j<3;j++)box(door,s*1.294,-1.127+.164*j,.566,.133,.031,.022,0x7e7367)
 }
 box(door,0,-.968,.191,2.319,.524,.345,0xa6a895,'sheet')
 for(let j=-4;j<=4;j++)post(door,.25*j,-.785,.37,.023,.019,0x675b49).rotation.x=pi/2
 box(door,0,2.668,.088,.327,.243,.182,iron)
 box(door,0,2.684,.203,.242,.131,.101,0xeceada,'lamp')
 luminaire(door,0,2.519,.331)
 recordParcel(door,0,.327,3.062,.533,false,2)
}
