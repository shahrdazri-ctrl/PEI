// Street View source: Utility trailer on Queen (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fOHxGPHVi9hkp_1LFwkLNw&heading=69&pitch=-3&fov=25.5
// The enclosed single-axle trailer beside the gravel tracks has
// its spare on the nose, a side door and low aluminium wheel covers.
// The body leans a few degrees. The wheels rest level with the lawn.
{
 const save=seed,p=street
 seed=428126
 const q=group(202.026,.019,18.133,pi-.061,p)
 const body=group(0,.036,0,0,q)
 body.rotation.z=-.057
 const steel=0x888782,silver=0xc2c2b7,black=0x16171b,tyre=0x1e1d1f
 const h=2.243,w=.746,d=1.554
 parkCustom(q,'Enclosed utility trailer',2.062,3.203,2.337,black)
 // The body already occupies the first 1.60 m of the tongue axis.
 recordParcel(q,0,2.161,.927,1.106,false,1)
 shade(q,0,0,3.495,4.967)
 shade(q,0,1.877,1.773,2.144)
 box(body,0,.408,0,1.534,.113,3.172,0x2b2b2a)
 box(body,0,h,0,1.537,.061,3.149,silver,'sheet')
 for(let side of [-1,1]){
  const z=d*side
  box(body,0,1.324,z,1.479,1.788,.047,black,'sheet')
  box(body,0,h,z,.023+2*w,.064,.083,silver)
  box(body,0,.445,z,1.508,.081,.072,0x62635b)
  box(body,0,.671,side*(d+.027),1.445,.43,.018,0x777872,'sheet')
  box(body,0,.894,side*(d+.042),1.404,.049,.086,silver)
  for(let x of [-w,w]){
   box(body,x,1.347,z,.042,1.861,.051,steel)
   for(let j=0;j<9;j++)post(body,x, .476+j*.207,z+.037*side,.009,.027,0xc7c3b2).rotation.x=pi*.5
  }
  const wall=group(side*w,0,0,side*pi*.5,body)
  box(wall,0,1.327,0,3.101,1.756,.046,0x1e1d23,'sheet')
  for(let x of [-1.043,-.062,.988]){
   box(wall,x,1.35,.027,.019,1.71,.013,0x303035)
   for(let j=0;j<8;j++)post(wall,x,.501+j*.223,.035,.009,.016,0x838581).rotation.x=pi*.5
  }
  box(wall,0,h,.006,3.151,.065,.079,silver)
  box(wall,0,.464,.018,3.119,.096,.052,steel)
  const entry=group(-side*.574,0,.047,0,wall)
  if(side<0){
   box(entry,0,1.301,.033,.714,1.605,.068,silver)
   box(entry,0,1.297,.074,.614,1.511,.037,0x333237)
   box(entry,0,1.288,.098,.569,1.456,.019,black,'sheet')
   for(let y of [.698,1.241,1.842])box(entry,.339,y,.116,.063,.124,.044,0xa4a292)
   box(entry,-.242,1.329,.135,.089,.138,.062,0x7b807f)
   box(entry,-.21,1.348,.162,.096,.037,.044,0xb2b3a7)
  }else{
   box(entry,0,1.806,.021,.968,.684,.029,0x8c918e,'sheet')
   box(entry,-.267,1.847,.057,.069,.203,.028,iron)
  }
  for(let k of [-1,1])box(wall,k*1.424,.531,.068,.104,.063,.029,k*side<0?0xc9954a:0xad4034)
 }
 // Curved fenders fold back into a pair of triangular rear brackets.
 for(let side of [-1,1]){
  const arch=(t,x,r)=>[x*side,.346+Math.sin(t*pi)*r,-.643+Math.cos(t*pi)*r]
  for(let j=0;j<22;j++){
   const a=j/22,b=(j+1)/22
   face(q,[arch(a,.747,.447),arch(a,1.021,.447),arch(b,1.021,.447),arch(b,.747,.447)],silver,'sheet')
   face(q,[arch(a,1.024,.447),arch(b,1.024,.447),arch(b,1.024,.397),arch(a,1.024,.397)],0xd3d1c4)
  }
  const wheel=group(.913*side,.329,-.642,side*pi*.5,q)
  smallWheel(wheel,.346,.219)
  box(q,side*.899,.315,-1.246,.232,.137,.535,0x4a473f)
  box(q,.619*side,1.094,-1.589,.084,.204,.035,0xa83821)
  for(let y of [.495,1.134,2.109])box(q,side*.638,y,-1.594,.187,.047,.038,steel)
 }
 function smallWheel(a,rad,depth){
  for(let [r,h,c] of [[rad,depth,tyre],[rad*.927,depth+.012,0x28282b],[rad*.627,depth+.015,steel],[rad*.56,depth+.022,silver]]){
   post(a,0,0,0,r,h,c).rotation.x=pi*.5
  }
  for(let i=0;i<10;i++){
   let t=i*tau/10
   post(a,.436*rad*Math.cos(t),.436*rad*Math.sin(t),depth*.5+.014,.022,.027,black).rotation.x=pi*.5
   if(i%2===0)post(a,.194*rad*Math.cos(t),.194*rad*Math.sin(t),depth*.5+.021,.014,.029,0x65615e).rotation.x=pi*.5
  }
  post(a,0,0,depth*.5+.02,.051,.052,0x373638).rotation.x=pi*.5
 }
 const spare=group(.007,1.389,1.705,0,body)
 smallWheel(spare,.342,.192)
 // Small light badge on the upper lip. No lettering is legible here.
 face(body,[[-.156,2.021,1.583],[.092,2.021,1.583],[.163,2.143,1.583],[-.122,2.143,1.583]],0xaaa997)
 for(let j=-2;j<=2;j++)beam(body,[j*.044-.013,2.046,1.592],[j*.044+.02,2.114,1.592],.008,0x747570)
 for(let side of [-1,1]){
  const arm=group(side*.298,.333,1.985,-.523*side,q)
  box(arm,0,0,0,.072,.112,1.289,0x4b4944)
  for(let i=0;i<11;i++){
   const u=i/10
   beam(q,[side*(.284-.228*u),.329-.216*Math.sin(pi*u),2.103+.413*u],
    [side*(.284-.228*(u+.081)),.329-.216*Math.sin(pi*(u+.081)),2.103+.413*(u+.081)],.012,0x726450)
  }
 }
 box(q,0,.319,2.551,.153,.131,.318,0x716453)
 post(q,.072,.279,2.178,.044,.514,steel)
 box(q,.072,.052,2.178,.202,.078,.235,0x58514a)
 beam(q,[-.446,.049,1.983],[-.334,1.534,1.752],.018,0x716d61)
 gardenFringe(q,[-.693,1.678],[.591,2.294],.195,.351,97,[0x645c30,0x70643b,0x516326])
 seed=save
}
