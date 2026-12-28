// Street View source: Service lane behind the hoops (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=133&pitch=-4&fov=26.15
// Service asphalt south of the hoops. The wall return and its raised
// walk share a slight skew. Stop at the end of the surveyed brick face.
{
 const p=euston,save=seed
 seed=308302
 const lane=group(309.32,0,299.498,-.029,p)
 const run=47.26
 // Short panels keep the seam flush beside the lighter parking apron.
 for(let k=0;k<32;k++)for(let j=0;j<5;j++)
  patch(lane,-(j+.5)*1.0064,(k+.5)*run/32,1.007,run/32+.001,0xb2a9a6,'lot',.034)
 // The concrete and gutter get narrower in the view past the car.
 for(let i=0;i<32;i++){
  const z=run/32*(i+.5)
  patch(lane,1.406,z,2.793,run/32-.009,i%3===2?0xcbbca9:0xcebfad,'cement',.112)
  box(lane,.047,.051,z,.123,.12,run/32-.011,0xb1a593,'cement')
  patch(lane,-.083,z,.149,run/32-.003,0x746760,'cement',.041)
 }
 for(let z of [4.726,14.178,23.63,33.082,42.534]){
  box(lane,2.746,.164,z,.132,.231,9.447,0xb9aa99,'cement')
 }
 walkLot(lane,-5.041,2.781,-.209,run)
 // Keep the short end of the walk flush with the lowered asphalt.
 for(let j=0;j<6;j++)for(let k=0;k<6;k++){
  const x=-4.644+k*1.213
  patch(lane,x,-.071-j*.136,1.211,.139,0xcab9a6,'cement',.041+j*.009)
 }
 for(let [x,z,s] of [[309.877,299.487,-1],[306.719,299.21,1]]){
  const q=group(x,.068,z,-.083,p)
  post(q,0,.694,0,.09,1.398,0x28232a)
  post(q,0,.069,0,.111,.12,iron)
  post(q,0,1.391,0,.11,.062,iron)
  part(q,new T.SphereGeometry(.104,10,6),0,1.412,0,1,.587,1,0x27272c)
  const point=a=>[s*(.764+.21*Math.sin(a)),.869+.21*Math.cos(a),0]
  for(let j=0;j<12;j++)beam(q,point(pi*j/12),point(pi*(j+1)/12),.024,iron)
  for(let a of [0,pi])beam(q,point(a),[0,point(a)[1],0],.024,iron)
  recordParcel(q,.446*s,0,1.087,.185,false,2)
 }
 // The black vehicle is visible from three approaches on Kent.
 // Earlier Cumberland views show a pickup in the same part of the lane.
 car(307.053,-306.25,-.028,0x191920,1,p)
 seed=save
}
