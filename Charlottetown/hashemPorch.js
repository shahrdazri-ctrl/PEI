// Street View source: Entry beneath the street plaque (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HzExHrZ_ecJ_LvdqBobLlw&heading=278.5&pitch=-2.5&fov=42.06
// The plywood cheeks have different widths and finishes. All the
// support posts are plumb, including the two set on lower treads.
{
 const e=entry,pale=0xb5a998,ash=0x897969,pine=0xb58d63
 const postAt=(x,z,y,Y,w,c=pale)=>box(e,x,(Y+y)/2,z,w,Y-y,w,c,'wood')
 const board=(a,b,w,h,c)=>entranceBoard(e,a,b,w,h,c)
 // Wear is concentrated by the handrail on the short Fitzroy side.
 function panel(x,z,X,Z,rising){
  const width=Math.hypot(X-x,Z-z)
  const side=group((x+X)/2,0,(z+Z)/2,-Math.atan2(Z-z,X-x),e)
  const start=.802
  const col=rising?0xc9a47c:0xb8afa3
  const post=(u,y,Y,w)=>box(side,u,(Y+y)*.5,0,w,Y-y,.097,col,'wood')
  post(-width/2,.989,3.448,.1)
  post(width/2,start,3.456,.103)
  for(let k=1;k<3;k++){
   const x=width*(k/3-.5)
   post(x,1.171,1.962,.051)
   box(side,x,1.18,.056,.052,.021,.016,greyWood)
  }
  const sheet=rising?0xbe7651:0x948e8a
  box(side,0,2.695,-.011,width-.071,1.43,.047,sheet,'wood')
  box(side,0,3.246,-.007,width-.088,.424,.053,rising?0x996040:0xaa805e,'wood')
  box(side,0,1.183,0,width,.052,.093,col,'wood')
  for(let y of [1.966,3.018,3.399]){
   box(side,0,y,0,width,.062,.103,rising?0x916340:0x928172,'wood')
   for(let s of [-1,1])for(let v of [-1,1]){
    postNail(side,s*(width/2-.03),y,v*.057)
   }
  }
  // Separate knots on both faces of the plywood.
  for(let i=0;i<24;i++){
   const X=range(.072-width/2,width/2-.07),Y=range(2.067,2.908)
   for(let s of [-1,1])box(side,X,Y,s*.026-.011,range(.004,.035),.009,.006,
    rising?0x975d41:0x736e66,'wood').rotation.z=range(-.41,.43)
  }
 }
 function postNail(p,x,y,z){
  post(p,x,y,z,.008,.011,0x5b5142).rotation.x=pi/2
 }
 panel(-.388,.617,.279,1.214,false)
 panel(.702,-.791,1.524,-.817,true)
 postAt(.638,1.562,.436,1.551,.084,bleached)
 board([.253,1.979,1.188],[.716,1.467,1.608],.138,.051,0x989698)
 board([.28,1.187,1.222],[.651,.921,1.564],.058,.04,pale)
 board([.615,2.837,-.562],[1.02,3.383,-.117],.064,.091,pine)
 board([.647,3.36,-.712],[1.578,3.353,.201],.113,.083,0x906d4a)
 board([-.379,3.38,.604],[.717,3.38,-.72],.104,.094,0x876d57)
 // Folded drip edge. Near the shop the cap rises from both sides
 // to a short ridge, then drops towards the front.
 const A=[-.449,3.632,.55],B=[.222,3.559,1.244],C=[.439,3.512,1.516]
 const D=[1.976,3.426,.006],E=[1.958,3.526,-1.024],F=[.595,3.658,-.971]
 const G=[.59,3.668,.411],R=[.881,3.641,-.281]
 const ring=[A,B,C,D,E,F,G],dark=0x515553
 const below=(p,h)=>[p[0],p[1]-h,p[2]]
 for(let j=0;j<ring.length;j++){
  const a=ring[j],b=ring[(j+1)%ring.length]
  const centre=j===0?G:R
  if(j===6)continue
  face(e,[a,b,centre],j===4?0x484b4d:dark,'roof')
  face(e,[below(a,.076),below(b,.076),below(centre,.076)],0x89735f,'wood')
  board(below(a,.071),below(b,.071),.063,.099,pale)
  entranceBoard(e,below(a,.009),below(b,.009),.089,.025,aluminium,'plain')
  entranceBoard(e,a,b,.08,.009,0x454646,'plain')
 }
 face(e,[B,R,G],dark,'roof')
 face(e,[below(B,.076),below(R,.076),below(G,.076)],0x8c7560,'wood')
 board(below(B,.051),below(G,.051),.098,.112,ash)
 for(let j=1;j<12;j++){
  const t=j/12,L=C.map((a,i)=>a+(D[i]-a)*t)
  const U=G.map((a,i)=>a+(R[i]-a)*t)
  entranceBoard(e,L,U,.007,.009,0x515255,'plain')
 }
 // Cumberland Street plaque on the return just above the porch.
 const plate=group(4.36,3.908,-.463,pi/2,q)
 box(plate,0,0,0,.795,.139,.034,iron)
 sign(plate,0,0,.02,.781,.129,'#36465a',(g,t)=>{
  t('CUMBERLAND ST.',.393,.068,.102,.704,'#c5c7c4')
  g.fillStyle='#88909d'
  for(let x of [.019,.758])g.fillRect(x,.061,.009,.011)
 })
}
