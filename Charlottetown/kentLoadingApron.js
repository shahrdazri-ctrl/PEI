// Street View source: Coiled turf and stacked panels (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xKdHGWO1zpYzBDuMYnqFmw&heading=321&pitch=0&fov=36.41
// Across the grass tip, the lane opens to the garage. The long edge
// is visible between the wheel arches and the crossover.
// End the apron at the last visible course on the garage wall.
{
 const p=euston
 // Subdivide across the fall. A single rectangle would bridge the
 // change in grade under the trailer instead of sitting on the lawn.
 const q=group(294.177,0,299.991,-.014,p)
 const n=12,d=19.106
 for(let j=0;j<6;j++)for(let i=0;i<n;i++){
  const w=10.245/n
  patch(q,(i+.5)*w,(j+.5)*d/6,w+.002,d/6+.002,0xd7c9b7,'washed',.031)
 }
 walkLot(q,0,10.245,0,d)
 // Two stacks of green panels. Each has light ends and dark gaps.
 for(let j=0;j<2;j++){
  const pile=group(300.138,.027,295.038+1.324*j,-.061,p)
  for(let i=0;i<6;i++){
   const a=group(.023*Math.sin(i*7),.071+.137*i,0,.036*Math.sin(i+1),pile)
   box(a,0,-.041,0,1.051,.069,1.159,0x25482d)
   box(a,0,.013,0,1.094,.082,1.177,0x39623c)
   for(let z of [-.562,.562])box(a,0,.023,z,1.062,.071,.079,0x698059)
   for(let x of [-.541,.541])box(a,x,.032,0,.049,.084,1.186,0xc4c3a3)
  }
  recordParcel(pile,0,0,1.107,1.192,false,2)
 }
}
// Rolls on the asphalt are separate from the trailer. The closest
// green end and upper yellow coil can be seen from both sides of it.
{
 const p=euston
 for(let [x,z,rot,r,len,c] of [[299.19,306.636,-.119,.433,2.817,0x586340],[298.348,304.674,1.456,.416,3.023,0x87816e],[299.65,303.605,1.471,.444,3.02,0x9d9576],[301.13,303.591,-.151,.423,1.496,0xa78338]]){
  const q=group(x,.031,z,rot,p)
  const wrap=0x98917e
  box(q,0,.045,0,r*1.95,.087,len*.956,0x866142,'wood')
  part(q,tireGeo,0,r+.073,0,r,len,r,wrap,'cement').rotation.x=pi/2
  for(let s of [-1,1]){
   part(q,tireGeo,0,r+.073,s*len/2,r*.966,.017,r*.966,c).rotation.x=pi/2
   for(let j=1;j<=5;j++)part(q,new T.TorusGeometry(r*.17*j,.011,5,24),0,r+.073,s*(len/2+.012),1,1,1,j%2?0x554e37:0x6a6044)
  }
  recordParcel(q,0,0,2*r,len,false,2)
 }
 // Raised white sheets alongside two slatted pallets at the entrance.
 const q=group(295.68,.036,310.27,-.112,p)
 for(let j=0;j<3;j++)box(q,0,.078,.453*(j-1),1.108,.145,.092,0x996f4d,'wood')
 for(let j=0;j<8;j++){
  const a=group(Math.sin(j)*.03,.173+j*.119,0,.017*Math.sin(j*6),q)
  box(a,0,0,0,1.012,.091,1.065,0x8c8882)
  box(a,0,.049,0,1.083,.038,1.114,0xe1ded5)
 }
 recordParcel(q,0,0,1.094,1.126,false,2)
 const a=group(294.975,.032,311.627,.05,p)
 for(let j=0;j<2;j++){
  const b=group(j*.126,.054,0,0,a)
  b.rotation.z=.274
  for(let z of [-.486,0,.486])box(b,0,.576,z,.089,1.148,.096,0x75563f,'wood')
  for(let i=0;i<7;i++)box(b,.062,i*.17+.059,0,.038,.103,1.184,0xa17c58,'wood')
 }
 recordParcel(a,0,0,.395,1.181,false,2)
}
