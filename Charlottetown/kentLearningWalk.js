// Street View source: Gate under the Early Learning window (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xKdHGWO1zpYzBDuMYnqFmw&heading=166&pitch=-4&fov=30.69
// Walk from the white door to the cut in the grass island. The
// asphalt side is lower, so the joints and edges follow the grade.
{
 const p=euston
 const q=group(294.147,0,340.638,.078,p)
 for(let j=0;j<4;j++){
  const x=.638+1.276*j
  patch(q,x,0,1.268,1.903,j%2?0xcabdab:0xcfbfae,'cement',.068)
  for(let s of [-1,1])box(q,x,.026,.934*s,1.273,.071,.039,0xb8a693,'cement')
 }
 walkLot(q,-.18,5.101,-.951,.951,.068)
}
// Gate beside the door, pale boards and the repaired section below
// the window. Reduce the height on the hinged leaf and do not block
// the concrete path with the timber collision volumes.
{
 const p=euston
 const corner=group(297.213,0,344.316,-.026,p)
 function span(q,length,h,tone,inward=-1){
  const n=Math.round(length/.149)
  for(let j=0;j<n;j++){
   const high=h+.012*Math.sin(j*71.4)
   box(q,0,high*.5-.028,(j+.5)*length/n,.062,high+.097,length/n-.006,tone[j%tone.length],'wood')
  }
  for(let y of [.229,h-.131])box(q,inward*.082,y,length*.5,.091,.086,length,0x745a43)
  for(let x=0;x<length;x+=2.072)box(q,inward*.073,h*.5,x,.096,h+.025,.104,0x75614e,'wood')
  recordParcel(q,inward*.039,length/2,.156,length,false,2)
 }
 const faded=[0xb0a48f,0xb4a897,0xae9e8c,0xc1b39e,0xb8a789],fresh=[0xb07b4c,0xbe8852,0xaf7649,0xb8814b]
 span(corner,2.096,1.442,fresh)
 span(group(0,0,2.096,0,corner),5.196,1.447,faded)
 const gate=group(-.039,0,.042,-pi/2,corner)
 span(gate,1.322,1.213,faded,1)
 span(group(0,0,1.331,0,gate),1.637,1.434,faded,1)
 for(let z of [.043,1.302,1.457])box(gate,-.034,.728,z,.105,1.455,.099,0x87664b,'wood')
 for(let y of [.254,1.106])box(gate,-.094,y,1.303,.021,.09,.175,iron)
 box(gate,-.092,1.074,.093,.057,.068,.104,iron)
 post(gate,-.141,1.008,.123,.017,.147,iron)
 box(gate,-.038,.058,.695,.047,.091,1.214,0x8f7253,'wood')
 span(group(0,0,7.29,-pi/2,corner),6.148,1.446,faded)
 const notice=group(.053,1.296,6.02,pi/2,corner)
 box(notice,0,0,0,.353,.275,.024,0xe7e2d6)
 sign(notice,0,0,.014,.348,.271,'#e7e2d6',(g,t)=>{
  g.fillStyle='#314982'
  g.fillRect(.008,.012,.332,.087)
  t('NOTICE',.174,.056,.068,.304,'#faf8e8','bold')
  g.fillStyle='#474546'
  for(let i=0;i<3;i++)g.fillRect(.057,.124+i*.043,.227,.014)
 })
 patch(p,297.856,348.172,.976,1.158,0xb29b90,'cement',.035)
 for(let j of [-1,1]){
  const a=group(297.593,.016,352.998+j*.531,.157,p)
  box(a,0,.263,0,.589,.527,.876,0x485b3d)
  for(let k=0;k<7;k++)box(a,0,.063+.066*k,0,.634,.04,.922,0x667853)
  box(a,0,.547,0,.611,.102,.904,0x647a54)
  recordParcel(a,0,0,.642,.918,false,2)
 }
}
