// Street View source: Cottage steps across the drive (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=157.6&pitch=-1&fov=25.5
// Short flight of weathered timber steps. The rails return to the
// white porch on both sides, just inside the downspout.
{
 const entry=group(-1.968,0,.076,0,porch)
 const wood=0x82634e,cap=0x96765e,stain=0x6b503f,timber=0x745342
 const half=.797,top=2.026,step=.169,tread=.269,land=.438
 for(let j=0;j<4;j++){
  const y=top-step*j,l=j?tread:land,z=j?land+(j-.5)*tread:l*.5
  box(entry,0,y-.104,z+l*.5-.027,half*2.001,.15,.061,stain,'wood')
  const n=j?2:3
  for(let k=0;k<n;k++){
   const v=z-l*.5+(k+.5)*l/n
   const color=pick([0x98725d,0x866551,0x876651,0x755741])
   box(entry,0,y-.032,v+.026,half*2+.026,.055,l/n-.009,color,'wood')
  }
  for(let s of [-1,1]){
   box(entry,s*(half-.077),y-.14,z,.114,.231,l+.023,timber,'wood')
   for(let i of [0,.071])post(entry,s*(half-.09),y-.003,z+i,.009,.01,0x665950)
  }
 }
 for(let s of [-1,1]){
  const x=s*(half-.023),a=.102,b=land+2.739*tread
  for(let [z,base,h] of [[a,1.569,2.816],[b,1.292,2.389]]){
   box(entry,x,(h+base)*.5,z,.09,h-base,.094,wood,'wood')
   box(entry,x,h+.005,z,.116,.073,.122,cap,'wood')
  }
  const rail=group(x,2.592,(a+b)*.5,0,entry)
  rail.rotation.x=Math.atan2(.429,b-a)
  box(rail,0,.022,0,.108,.061,Math.hypot(b-a,.429)+.054,cap,'wood')
  box(rail,0,-.043,0,.067,.077,Math.hypot(b-a,.429),wood,'wood')
  for(let k=0;k<2;k++){
   const z=k===0?a:b
   for(let y of [1.632,1.713])post(entry,x+s*.049,y,z,.017,.024,grey).rotation.z=pi*.5
  }
 }
 recordParcel(entry,0,.68,1.65,1.352,false,2)
}
