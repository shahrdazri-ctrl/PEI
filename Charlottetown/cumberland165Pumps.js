// Street View source: Twin condensers above the bins (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=vV053zMYi0DSmRivHeqxvw&heading=260&pitch=-1&fov=31.97
// Two compressors high on the end wall by 161, on separate brackets.
// The third, on Fitzroy, sits on a single timber post. Its fan is at
// the opposite end of the box from the terminal cover.
function cornerCondenser(wall,x,y,z,w=1){
 const unit=group(x,y,z,0,wall)
 unit.scale.x=w
 box(unit,0,0,0,.874,.523,.333,0xbabebd)
 box(unit,0,.251,.003,.903,.034,.353,0xd2d5d0)
 box(unit,0,-.255,0,.916,.023,.359,aluminium)
 for(let s of [-1,1]){
  box(unit,s*.441,.014,-.009,.009,.392,.232,iron)
  for(let k=0;k<14;k++)box(unit,.448*s,.208-k*.031,-.007,.012,.009,.254,0xa8afb1)
  for(let j of [-1,1])box(unit,.455*s,.016,-.008+.051*j,.017,.416,.019,aluminium)
  box(unit,s*.284,-.297,-.014,.068,.043,.423,0x55534c)
 }
 box(unit,.438,-.043,.097,.09,.221,.139,aluminium)
 box(unit,.344,.181,.172,.102,.02,.012,0x5b6567)
 box(unit,.29,-.126,.175,.19,.063,.009,0xadb2b1)
 for(let y of [-.107,-.128,-.147])box(unit,.292,y,.184,.151,.007,.007,zinc)
 const fan=group(-.137,0,.164,0,unit)
 part(fan,new T.CylinderGeometry(.222,.222,.024,36),0,0,.015,1,1,1,0x253238).rotation.x=pi*.5
 for(let j=0;j<5;j++){
  const blade=group(0,0,.03,0,fan)
  blade.rotation.z=tau*j/5
  box(blade,.036,.115,0,.103,.145,.006,0x3a4547).rotation.z=-.448
 }
 for(let i=-8;i<=8;i++){
  const x=i*.0265,h=2*Math.sqrt(.221**2-x*x)
  box(fan,x,0,.051,.006,h,.007,i%2?zinc:aluminium)
  if(i%2===0)box(fan,0,x,.048,h,.006,.007,slate)
 }
 post(fan,0,0,.039,.047,.009,slate).rotation.x=pi*.5
 return unit
}
{
 for(let i of [-.651,.46]){
  const pump=cornerCondenser(back,i,2.619,.264,1.083)
  for(let x of [-.285,.285]){
   box(pump,x,-.346,-.047,.055,.054,.526,slate)
   box(pump,x,-.457,-.222,.058,.321,.047,iron)
   beam(pump,[x,-.599,-.213],[x,-.371,.092],.018,slate)
  }
  beam(pump,[.486,.008,.06],[.521,-.141,-.131],.031,iron)
 }
 for(let [u,y,start] of [[-.851,5.54,2.85],[.21,5.081,2.85],[1.08,3.675,.736],[1.557,3.68,2.956]]){
  const width=u<0?.048:.109
  box(back,u,(y+start)*.5,.064,width,y-start,.087,pearl)
  box(back,u,y,.076,width+.033,.071,.105,white)
  for(let j=start+.341;j<y;j+=.93)box(back,u,j,.074,width+.023,.027,.097,aluminium)
 }
 box(back,1.31,3.676,.083,.569,.119,.108,pearl)
 box(back,.91,2.56,.086,.158,.241,.114,zinc)
 box(back,.91,2.604,.162,.137,.095,.065,aluminium)
 for(let [x,y] of [[.383,2.223],[1.16,2.683]]){
  beam(back,[.905,2.451,.089],[x,2.081,.075],.014,iron)
  beam(back,[x,2.081,.075],[x,y,.145],.015,slate)
 }
 box(back,4.32,1.702,.04,.123,.208,.174,zinc)
 box(back,4.31,1.707,.133,.105,.163,.043,pearl)
}
