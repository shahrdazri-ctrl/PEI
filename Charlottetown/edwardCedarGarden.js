// Street View source: Flower clusters past the pole (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=iagQpc-OGIrr7oBNRPQ4vQ&heading=198&pitch=-9&fov=65.96
// Plants follow the ground grade independently of the siding datum.
{
 const save=seed
 seed=470145
 // Hosta mounds and a flowering tree just north of the two porches.
 for(let [x,z,w,h] of [[451.151,234.184,.637,.504],[451.15,231.975,.536,.444],[451.14,228.807,.697,.509],
  [451.01,227.386,.761,.551],[451.224,223.923,.471,.351],[450.339,235.084,.426,.371]]){
  for(let j=0;j<36;j++){
   const a=j*2.399,d=range(.34,1.02)*w,u=Math.cos(a),v=Math.sin(a),b=range(.076,.131)
   const at=(t,r,y)=>[x+d*t*u-r*b*v,h*y,z+d*t*v+r*b*u]
   const c=pick([0x769033,0x516724,0x5c771c,0x809641,0x596d2a])
   for(let k of [-1,1]){
    face(euston,[at(0,0,0),at(.56,k,.75),at(.59,0,.87)],c)
    face(euston,[at(.59,0,.87),at(.56,k,.75),at(1,0,.354)],c)
   }
  }
  plant(euston,x,z,w,h,pick([0x496127,0x516c27,0x526a2b]))
  gardenFringe(euston,[x,z-.143],[x,z+.108],.221,h,71,[0x526b2f,0x6e8b38,0x3c5617])
 }
 gardenFringe(euston,[443.732,235.259],[447.11,235.379],.253,.329,328,[0x9e9347,0x73743d,0x879051,0xc6b687])
 const q=group(452.387,0,219.629,.453,euston)
 beam(q,[0,0,0],[.116,1.829,0],.107,0x736046)
 for(let j=0;j<8;j++){
  const a=j*2.4,d=range(.479,1.193),x=Math.sin(a)*d,z=Math.cos(a)*d,y=4.126-.704*d
  beam(q,[.107,1.645,0],[x,y,z],.044,0x695237)
  clippedShrub(q,x,y-.761,z,1.64,1.754,1.572,pick([0x72912e,0x727326,0x707424,0x667725]),.954)
  for(let i=0;i<41;i++){
   const t=i*2.4
   part(q,new T.IcosahedronGeometry(1,0),x+range(.716,.891)*Math.sin(t),y+range(-.56,.68),z+range(.713,.886)*Math.cos(t),
    .083,.106,.092,pick([0xe3a384,0xe8b9a4,0xd88a65,0xe5d4a2]))
  }
 }
 recordParcel(q,0,0,.208,.216,false,2)
 seed=save
}
