// Cut-out lettering stays separate from brick, siding, or cladding behind it.
// Reuse the sign atlas path and let the letters receive light like the wall.
function channelLetters(p,x,y,z,w,h,words,tint='#eee8dd',font='900',spacing=1,angle=0){
 let plate=sign(p,x,y,z,w,h,'rgba(0,0,0,0)',(g,t)=>{
  g.textBaseline='middle';g.textAlign='center'
  g.font=font+' 100px '+(font.includes('italic')?'serif':'Arial')
  let widths=[...words].map(c=>g.measureText(c).width)
  let advance=widths.reduce((a,b)=>a+b,0)+(widths.length-1)*spacing
  g.save();g.translate(w*.037,h*.529)
  g.scale(.914*w/advance,.01093*h)
  let offset=0
  for(let k=0;k<words.length;k++){
   let cx=offset+widths[k]*.5
   g.lineWidth=5;g.lineJoin='round'
   g.strokeStyle='rgba(20,15,9,.71)';g.strokeText(words[k],cx+2,4)
   g.fillStyle=tint;g.fillText(words[k],cx,0);offset+=widths[k]+spacing
  }
  g.restore()
 },angle)
 if(plate){
  let m=plate.material
  plate.material=new T.MeshLambertMaterial({map:m.map,alphaTest:.28,side:T.DoubleSide})
  plate.receiveShadow=true;plate.castShadow=true
  m.dispose()
 }
 return plate
}
function slopeAwning(p,x,top,z,width,drop,push,tone,hem=.143,flutes=true){
 let u=group(x,top,z,0,p)
 const len=Math.hypot(drop,push),angle=Math.atan2(drop,push)
 let slope=group(0,-.5*drop,.5*push,0,u)
 slope.rotation.x=angle
 box(slope,0,0,0,width,.091,len,tone,flutes?'tin':'plain')
 if(flutes)for(let i=1;i<width/.213;i++)box(slope,-width*.5+i*.213,.046,0,.031,.038,len-.038,tone)
 for(let s of [-1,1]){
  let v=s*width*.5
  face(u,[[v,-drop,0],[v,.016,0],[v,-drop,push]],tone)
  beam(u,[v,-drop-.018,0],[v,-drop-.021,push],.027,iron)
 }
 box(u,0,-drop-hem*.463,push,width+.031,hem+.015,.099,tone)
 box(u,0,-drop-hem,push,width+.017,.038,.113,0x453631)
 return u
}
function wallLantern(q,x,y,z){
 box(q,x,y,z,.159,.372,.129,0x483b32)
 beam(q,[x,y+.089,z+.031],[x,y+.153,z+.321],.022,0x473f38)
 box(q,x,y+.093,z+.304,.243,.312,.199,0x66574b)
 box(q,x,y+.092,z+.394,.162,.207,.038,0xd2ba8d,'lamp')
 box(q,x,y+.289,z+.297,.318,.069,.315,0x3c352f)
 post(q,x,y+.349,z+.281,.046,.088,0x463d32)
}
function rectangularLamp(p,x,z,h=7.53,angle=pi/2,medium=0x434339){
 let q=group(x,0,z,angle,p)
 post(q,0,.34,0,.352,.68,0xa3a091,'cement')
 box(q,0,.756,0,.224,.161,.226,medium)
 box(q,0,h*.501,0,.124,h,.124,medium)
 box(q,.181,h-.117,0,.407,.091,.083,medium)
 box(q,.521,h-.122,0,.519,.163,.307,medium)
 box(q,.521,h-.217,0,.505,.039,.288,0xf9e0c9,'lamp')
 luminaire(q,.527,h-.263,0,false)
 return q
}
function burgerPanel(p,x,y,z,w,h,bg='#292d2b'){
 sign(p,x,y,z,w,h,bg,(g,t)=>{
  g.scale(w,h)
  t('ONE',.475,.104,.144,.856,'#ede2cf','900')
  t('ONLY',.497,.223,.102,.854,'#e3854d','900')
  for(let j=0;j<2;j++){
   g.save()
   g.translate(.563-j*.101,.456+j*.284)
   g.rotate(j?-.032:.013)
   for(let [d,w,h,c] of [[.099,.411,.043,'#d5873e'],[.06,.433,.031,'#652914'],[.038,.436,.024,'#e5a536'],[.011,.425,.028,'#623119'],[-.017,.417,.021,'#ce6731'],[-.036,.422,.022,'#909141'],[-.083,.42,.063,'#d4954f']]){
    g.fillStyle=c;g.beginPath();g.ellipse(0,d,w,h,0,0,tau);g.fill()
   }
   g.restore()
  }
  t('HARVEY’S',.487,.939,.056,.747,'#f4d2a4')
 })
}
