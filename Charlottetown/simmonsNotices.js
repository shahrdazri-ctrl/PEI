// Street View source: Camera symbol and notices at the yard corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=345.05&pitch=-6.42&fov=25.5
// Several of the white and blue plates recur along the narrow rail.
// Model their colours, fasteners and blocks of small print. Only the
// heading above the camera is clear enough to set as lettering.
{
 const white='#e4e4da',navy='#30466d',blue='#244f89',oxide='#923e30'
 function plate(x,z,b,w,h,yaw,kind){
  const q=group(x,1.2+b,z,-pi/2+yaw,euston)
  box(q,0,0,-.007,w,h,.014,0xb6b6ae)
  box(q,0,0,-.026,w*.82,h*.78,.03,0x70685c,'wood')
  sign(q,0,0,.001,w,h,white,(g,t)=>{
   const fill=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(w*x,h*y,w*a,h*b)}
   if(kind==='camera'){
    fill(.021,.036,.958,.326,blue)
    t('NOTICE',w*.5,h*.2,h*.235,w*.895,white)
    g.save()
    g.fillStyle='#1a2232'
    g.translate(w*.187,h*.567)
    g.rotate(.374)
    g.fillRect(-w*.115,-h*.059,w*.226,h*.119)
    g.fillRect(w*.111,-h*.039,w*.04,h*.078)
    g.restore()
    fill(.126,.577,.042,.151,navy)
    fill(.086,.687,.079,.043,navy)
    fill(.396,.464,.501,.042,blue)
    fill(.392,.581,.18,.105,navy)
    fill(.618,.581,.276,.105,navy)
    fill(.242,.803,.629,.04,navy)
   }else if(kind==='red'){
    fill(.338,.332,.334,.018,'#acaea6')
    fill(.144,.746,.704,.191,oxide)
    fill(.322,.831,.356,.029,'#e7c5a2')
    for(const x of [.034,.875])fill(x,.843,.091,.094,oxide)
   }else if(kind==='blue'){
    fill(.023,.036,.954,.71,'#373e78')
    fill(.036,.794,.928,.174,oxide)
    g.beginPath()
    g.ellipse(w*.51,h*.41,.192*w,.218*h,0,0,2*pi)
    g.lineWidth=w*.047
    g.strokeStyle='#d2d4d1'
    g.stroke()
    fill(.395,.316,.2,.213,'#c2c9cb')
    fill(.235,.122,.54,.048,'#cfd0cf')
   }else if(kind==='pair'){
    fill(.081,.442,.427,.227,'#626567')
    fill(.52,.116,.37,.547,navy)
    fill(.551,.369,.314,.045,'#bfbbb1')
    fill(.18,.812,.618,.03,'#82877e')
   }else fill(.213,.773,.562,.026,'#959a97')
  })
  for(const a of [-1,1])for(const d of [-1,1])
   post(q,a*(w/2-.018),d*(h/2-.014),.002,.006,.005,0x525048).rotation.x=pi/2
 }
 plate(244.278,324.566,.827,.292,.194,-.008,'pale')
 plate(244.267,324.891,.823,.205,.184,-.016,'blue')
 plate(244.17,327.754,.952,.278,.197,-.049,'pair')
 plate(244.15,328.152,.932,.297,.213,-.049,'blue')
 plate(243.971,334.106,1.462,.295,.202,-.026,'blue')
 plate(244.168,341.18,1.511,.273,.225,.009,'blue')
 plate(244.164,341.718,1.556,.31,.224,-.012,'pair')
 plate(244.077,346.576,1.382,.262,.244,-.021,'blue')
 plate(243.977,349.912,1.638,.298,.204,-.026,'pair')
 plate(243.94,351.91,1.398,.347,.252,-.015,'camera')
 plate(243.932,352.43,1.38,.389,.305,-.015,'red')
 // White tapered forms sit on the rails at each building. Their
 // use is obscured. Keep the lip, shallow interior and darker foot.
 for(const [x,z,y,h,r] of [[244.287,325.947,1.119,.155,.044],[253.714,347.336,1.744,.205,.051]]){
  const p=group(x,1.2+y,z,0,euston)
  const shape=new T.CylinderGeometry(r,.75*r,h,14,1,true)
  part(p,shape,0,h*.5,0,1,1,1,0xe2e4df)
  post(p,0,.006,0,r*.78,.023,0xbec0b8)
  post(p,0,h-.014,0,r*.971,.003,0x928d83)
  part(p,new T.TorusGeometry(r,.004,5,16),0,h,0,1,1,1,0xf0f0e6).rotation.x=pi/2
 }
}
