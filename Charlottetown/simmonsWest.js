// Street View source: Eight openings below the low parapet by Grafton (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=1vfl4LcaEl0kWjY56IcIbw&heading=48&pitch=5.33&fov=33.59
// Prince of Wales Campus. Two groups of four openings on each
// side of the taller central hall. Distances are along Weymouth,
// increasing toward Grafton. Both banks sit below a plain silver cap.
{
 function lowWing(x,z,angle,end,starts,widths,blinds,sills,belt,cap){
  const p=group(x,1.2,z,-pi/2+angle,euston),length=end-z
  const windows=high=>starts.map((left,i)=>{
   const w=widths[i],shade=blinds[high][i]
   return [left-z+w/2,w,[1,1],typeof shade==='number'?[shade,shade]:shade,'roller']
  })
  const [a,b]=sills
  simmonsWall(p,0,length,4.331,cap,[[a,2.647,windows(0)],[b,2.648,windows(1),true]])
  simmonsBand(p,0,length,belt,.282)
  for(const [y,h,d,col] of [[cap-.133,.057,.361,0x645b54],[cap-.029,.194,.379,0xb9bdc2],
   [cap+.073,.033,.439,0xd0d3d0]])box(p,length/2,y,-.111,length,h,d,col)
  for(let k=1;k<13;k++)box(p,k*length/13,cap-.021,.083,.009,.172,.015,0x85878a)
  // The photos show a small dark clip at the bottom of the coping.
  const t=z>300?length*.453:length*.415
  box(p,t,cap-.143,.043,.138,.107,.179,iron)
  box(p,t,cap-.183,.129,.111,.068,.115,0x393533)
  // A weathered footing and occasional darker vertical strips of
  // brick below the sills. Keep the sill shadows free of the backing.
  box(p,length/2,1.97,-.174,length,4.729,.354,0x6c6156,'cement')
  for(let[i,left] of starts.entries()){
   for(let side of [0,1]){
    const u=left-z+side*widths[i]
    for(const [bottom,top] of [[4.341,a-.124],[belt+.153,b-.122]]){
     const w=(.071+.051*Math.cos(i*3+side))*(side?1:-1)
     if(Math.abs(w)<.06)continue
     face(p,[[u,bottom,.003],[u+w*.534,bottom,.003],[u+w,top,.003],[u,top,.003]],0x914f3c,'faceBrick')
    }
   }
  }
  recordParcel(p,length/2,-.164,length,.333)
  // The two visible end walls indicate the thickness of the returns.
  // Keep the roof inside the coping. The far wall is hidden by the hall.
  const d=9.623
  box(p,length/2,8.357,-d/2-.256,length,10.489,d,simmonsBrick,'faceBrick')
  box(p,length/2,1.416,-d/2-.226,length,3.62,d,0x958571,'cement')
  box(p,length/2,13.611,-d/2-.244,length,.118,d,0x786e64)
  recordParcel(p,length/2,-d/2-.238,length,d)
 }
 // Light from behind the dark upper lights makes the individual
 // blind edges visible. On the south wing the last three pairs have gaps
 // above and below. Downstairs the third and fourth extend past
 // the meeting rail. See measurements/simmonsBeds.json.
 lowWing(194.266,279.394,-.0073,297.154,
  [280.102,282.058,283.988,285.933,289.135,291.098,293.039,294.99],
  [1.412,1.395,1.416,1.405,1.438,1.411,1.413,1.402],
  [[0,0,0,0,0,[.571,.617],1.617,1.602],[1.084,1.606,1.608,.811,2.143,1.952,[0,.306],1.612]],
  [5.395,9.503],8.595,13.851)
 lowWing(193.788,317.315,.0093,335.38,
  [318.236,320.166,322.108,324.046,327.221,329.163,331.112,333.089],
  [1.418,1.419,1.427,1.403,1.414,1.408,1.424,1.416],
  [[1.607,1.61,2.008,2.514,1.611,1.604,1.61,[1.612,1.595]],
   [1.288,1.609,1.612,1.602,[.924,.929],[[.907,.386],[.911,.388]],
    [[1.117,.321],[1.11,.334]],[[1.084,.316],[1.096,.327]]]],
  [5.386,9.537],8.589,13.814)
}
