// Street View source: Spare tire by the curb (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=162&pitch=-9&fov=58.06
// Five knobby tires with inset dark rims and ten split spokes. The
// two front tires show through the open space under the red flares.
{
 const drum=new T.CylinderGeometry(1,1,1,31),bead=new T.TorusGeometry(1,.119,6,36)
 const tread=new T.TorusGeometry(1,.301,9,36)
 function wheel(g,spare){
  const band=(radius,width,z,c,m)=>{part(g,drum,0,0,z,radius,width,radius,c,m).rotation.x=pi*.5}
  band(.402,.259,0,0x1b1b20)
  part(g,tread,0,0,0,.329,.329,.464,rubber)
  band(.32,.039,.12,0x23242c)
  band(.249,.024,.141,shadow)
  part(g,bead,0,0,.142,.224,.224,.166,gun,mat)
  part(g,bead,0,0,.158,.221,.221,.087,ink)
  band(.09,.051,.156,0x34333b,mat)
  band(.063,.029,.179,ink)
  for(let j=0;j<10;j++){
   const a=group(0,0,0,0,g);a.rotation.z=.2*pi*j
   for(let k of [-1,1]){
    box(a,.139,k*.023,.156,.149,.019,.023,0x2c2e38,mat).rotation.z=k*.246
   }
   if(j%2===0)post(a,.068,0,.194,.012,.031,0x5d5c5f,mat).rotation.x=pi*.5
  }
  for(let j=0;j<38;j++){
   const a=group(0,0,0,0,g)
   a.rotation.z=tau*j/38
   for(let k of [-1,1]){
    const lug=box(a,.419,.013*k,k*.065,.032,.045,.119,j%3?0x222328:0x25252a)
    lug.rotation.x=.229*k
    if(spare||k>0)box(a,.371,-.021,k*.13,.071,.032,.025,rubber).rotation.z=.302
   }
  }
 }
 for(let s of [-1,1])for(let k of [-1,1]){
  const z=k*axle
  wheel(group(s*.854,.436,z,s*pi*.5,q),false)
  shade(q,s*.787,z,1.243,1.539)
  post(q,s*.317,.436,z,.074,1.094,ink).rotation.z=pi*.5
  const outline=k===1?[[-.682,.543],[-.513,.902],[-.421,1.012],[-.277,1.061],[.394,1.032],[.56,.95],[.689,.762]]:[[-.614,.552],[-.484,.909],[-.373,1.01],[-.177,1.039],[.18,1.039],[.359,1.015],[.483,.889],[.643,.538]]
  for(let j=1;j<outline.length;j++){
   const [a,y]=outline[j-1],[b,h]=outline[j]
   const f=group(s*.865,(y+h)*.5,z+(a+b)*.5,0,q)
   f.rotation.x=-Math.atan2(h-y,b-a)
   const length=Math.hypot(h-y,b-a)
   box(f,0,0,0,.339,.088,length+.024,red,mat)
   box(f,s*.168,-.029,.002,.039,.126,length+.031,lit,mat)
   box(f,0,-.076,0,.351,.022,length+.038,lip)
  }
  if(k<0)span(.838*s,.798,-.567,.114,.526,.275,red)
  if(k>0)span(.823*s,.819,.583,.103,.429,.151,red)
 }
 wheel(group(0,.941,-2.032,pi,q),true)
 for(let [x,z,w,d] of [[274.901,5.757,.345,.267],[275.731,5.926,.579,.374],[277.473,5.351,.178,.237]]){
  post(p,x,.036,z,w*.5,.0028,0x595450).scale.z=d*.5
 }
}
