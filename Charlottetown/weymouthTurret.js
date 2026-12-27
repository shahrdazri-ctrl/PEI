// Street View source: Porch fretwork at 168 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=W2CLgKaMtSiojIuMzPCAVg&heading=44&pitch=9&fov=46.02
// The front and both returns are open on two levels. The flat sawn
// balusters have two lobes, a narrow neck and a small diamond foot.
function weymouthBalustrade(a,x,y,z,angle,span,count,h,drop=0){
 const q=group(x,y,z,angle,a),base=0xd5dde3,cap=0x98aebc
 const shape=new T.Shape()
 const profile=[[.352,0],[.321,.122],[.149,.188],[.209,.327],[.394,.379],[.407,.463],[.282,.511],[.444,.604],[.431,.717],[.273,.761],[.194,.832],[.368,.902],[.43,1]]
 shape.moveTo(-profile[0][0],0)
 for(let [u,v] of profile)shape.lineTo(u,v)
 for(let j=profile.length-1;j>0;j--)shape.lineTo(-profile[j][0],profile[j][1])
 shape.closePath()
 const cut=new T.ExtrudeGeometry(shape,{depth:.035,bevelEnabled:false,steps:1})
 const spacing=span/count
 for(let j=0;j<count;j++){
  const t=(j+.5)/count
  part(q,cut,(t-.5)*span,.089-drop*t,-.017,spacing,h-.153,1,base)
 }
 const rails=group(0,-drop*.5,0,0,q),len=Math.hypot(span,drop)
 rails.rotation.z=-Math.atan2(drop,span)
 for(let [at,b,w,c] of [[.06,.08,.1,base],[h-.049,.093,.108,base],[h+.019,.052,.153,cap]])box(rails,0,at,0,len+.038,b,w,c)
}
{
 const p=weymouth,save=seed
 seed=396553
 const q=group(-185.909,0,16.133,pi,p)
 const trim=0xe3e7e8,whitewash=0xeff1ed,fog=0xa9bdc8,shadow=0x74868e,slate=0x3a4056
 // Square skirt below the pyramid. Narrow fascia and brackets project
 // further than the shakes and leave a small return around each corner.
 const top=group(0,0,1.213,0,q)
 box(top,0,7.732,0,2.397,.999,2.308,0xe5e6e6,'cedar')
 box(top,0,8.187,0,2.854,.077,2.727,0x93a6ac)
 box(top,0,8.273,0,3.151,.097,2.911,fog)
 box(top,0,8.396,0,3.262,.164,2.991,trim)
 box(top,0,8.477,0,3.328,.059,3.062,fog)
 const ring=[[-1.676,8.505,-1.567],[1.676,8.505,-1.567],[1.676,8.505,1.567],[-1.676,8.505,1.567]]
 for(let j=0;j<4;j++){
  const a=ring[j],b=ring[(j+1)%4],peak=[0,11.037,0]
  face(top,[a,b,peak],slate,'roof')
  beam(top,a,peak,.026,0x34394a)
 }
 post(top,0,11.033,0,.093,.058,slate)
 const fronts=[group(0,0,2.273,0,q),...[-1,1].map(s=>group(s*1.105,0,1.095,s*pi*.5,q))]
 for(let wall of fronts){
  box(wall,0,7.205,.056,2.635,.156,.249,trim)
  box(wall,0,7.317,.128,2.765,.069,.339,fog)
  box(wall,0,7.348,.226,2.827,.046,.23,whitewash)
  for(let i=-3;i<=3;i++){
   let x=i*.443
   box(wall,x,8.105,.233,.089,.191,.357,trim)
   box(wall,x,8.018,.201,.094,.087,.279,trim).rotation.x=-.545
   box(wall,x,7.934,.167,.096,.092,.139,trim)
  }
 }
 box(q,0,7.174,1.096,2.264,.097,2.222,0x92a9ac)
 for(let i=0;i<20;i++)box(q,0,7.124,.063+i*.112,2.224,.021,.105,0xa3b7b7)
 // Trim is cut out at full depth so the ceiling can be seen from below.
 function spandrel(wall,x,span,drop,inner){
  const g=new T.Shape(),a=span*.5
  g.moveTo(-a,0);g.lineTo(a,0);g.lineTo(a,-drop)
  g.lineTo(.918*a,-drop)
  g.bezierCurveTo(.92*a,-drop*.336,.47*a,-drop*.052,0,-drop*.269)
  g.bezierCurveTo(-.47*a,-drop*.052,-.92*a,-drop*.336,-.918*a,-drop)
  g.lineTo(-a,-drop);g.closePath()
  if(inner)for(let s of [-1,1]){
   const cut=new T.Path()
   cut.absarc(s*(a-.085),-.099,.03,0,tau)
   g.holes.push(cut)
  }
  part(wall,new T.ExtrudeGeometry(g,{depth:.064,bevelEnabled:false,curveSegments:8}),x,7.139,-.026,1,1,1,trim)
 }
 for(let [i,wall] of fronts.entries()){
  if(i===0){
   spandrel(wall,0,1.189,.584,true)
   for(let s of [-1,1])spandrel(wall,s*.87,.346,.676,false)
  }else spandrel(wall,0,2.078,.701,true)
  weymouthBalustrade(wall,0,4.638,.005,0,2.083,12,.813)
 }
 for(let [x,z] of [[-1.107,2.266],[-.655,2.266],[.655,2.266],[1.107,2.266],[-1.107,.111],[1.107,.111]]){
  box(q,x,5.609,z,.153,2.104,.165,trim)
  box(q,x,6.861,z,.112,.619,.127,trim)
  for(let [h,w,b,col] of [[4.637,.214,.119,fog],[5.463,.192,.054,trim],[6.232,.171,.026,fog],[6.29,.194,.095,trim],
    [6.359,.226,.058,fog],[6.408,.205,.059,trim],[6.537,.164,.235,trim],[6.653,.188,.06,fog],[6.739,.154,.037,trim]])
   box(q,x,h,z,w,b,w,col)
 }
 // Recessed door off the upper porch and dark lantern inside its arch.
 const back=group(-.203,0,.011,0,q)
 box(back,0,5.736,.056,1.119,2.443,.109,fog)
 box(back,0,5.719,.119,.899,2.294,.042,0x48322a)
 box(back,0,6.085,.148,.731,1.229,.021,0x35393c,'glass')
 for(let s of [-1,1])box(back,s*.191,5.081,.141,.283,.576,.032,0x513b31)
 post(q,0,6.983,1.983,.018,.32,0x272428)
 post(q,0,6.846,1.983,.091,.181,0x343638)
 post(q,0,6.933,1.983,.123,.05,0x242326)
 const ledge=(y,w,h,d,z,c)=>box(q,0,y,z,w,h,d,c)
 ledge(4.242,2.499,.14,2.271,1.108,fog)
 ledge(4.331,2.635,.067,2.353,1.157,trim)
 ledge(4.388,2.739,.068,2.427,1.187,fog)
 ledge(4.447,2.873,.081,2.471,1.21,trim)
 ledge(4.512,2.879,.039,2.467,1.217,shadow)
 ledge(4.568,2.538,.072,2.367,1.158,trim)
 seed=save
}
