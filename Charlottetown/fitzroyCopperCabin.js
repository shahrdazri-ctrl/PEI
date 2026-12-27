// Street View source: Copper roof and side window mouldings (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=158&pitch=-5&fov=26.85
// The roof is deepest behind the front seats. It rolls quickly into
// the small rear glass and curves across the top of the windscreen.
const cowl=1.016
const rake=t=>blend(cowl,.281,t)+.067*Math.sin(pi*t)
const hatch=t=>blend(tailZ,-1.472,t)-.043*Math.sin(t*pi)
const pin=z=>1.398-.057*(z+.532)**2-.039*softstep(1.204,1.531,-z)
const rail=z=>.624-.064*(z+.524)**2
const flank=(s,z,t,offset=0)=>{
 const y=blend(belt(z),pin(z),t)
 const xx=blend(profile(z,belt(z)),rail(z),t)+.051*Math.sin(t*pi)
 return [s*(xx+offset),y,z]
}
const pane=(s,u,t,offset=0)=>flank(s,blend(hatch(t),rake(t),u),t,offset)
const light=(s,u,t,off=0)=>{
 const z=s===1?rake(t):hatch(t),k=u*2-1
 const [w,y]=flank(1,z,t)
 return [k*w,y+(.036+.026*t)*(1-k*k),z+s*((.079+.031*t)*(1-k*k)+off)]
}
{
 const canopy=(u,t)=>{
  const z=blend(hatch(1),rake(1),t),k=2*u-1
  return [k*rail(z),pin(z)+(1-k*k)*(.062+.029*Math.sin(pi*t)),
   z+.11*(1-k*k)*(2*t-1)]
 }
 panel(26,22,canopy,body,'clearcoat',true)
 for(let s of [-1,1]){
  cord(t=>canopy(s<0?.035:.965,t),21,.009,lit)
  cord(t=>canopy(s<0?.064:.936,t),21,.006,deep)
  // Paint continues around the A post, the high solid rear corner
  // and the slim strip just above the glass rubber.
  panel(34,14,(u,t)=>pane(s,u,t),body,'clearcoat',s>0)
  const frame=(u,t,off)=>{
   const limit=blend(-1.667,-1.362,t)+.06*Math.exp(-((1-t)*24))
   const z=blend(limit,rake(t)-.103,u)
   const frac=t*(.864-.058*softstep(-1.044,-1.503,z))+.066
   return flank(s,z,frac,off)
  }
  panel(31,11,(u,t)=>frame(u,t,.012),seal,'plain',s>0)
  const line=t=>-.228-.122*t
  const corner=t=>-1.264+.116*t
  for(let [i,a,b] of [
   [0,t=>blend(-1.598,-1.276,t)+.112*t*t*t,t=>corner(t)-.027],
   [1,t=>corner(t)+.028,t=>line(t)-.048],
   [2,t=>line(t)+.046,t=>rake(t)-.164]
  ]){
   const point=(u,t)=>{
    const f=.105+.735*t,z=blend(a(f),b(f),u)
    return flank(s,z,f,.022)
   }
   panel(12,9,point,i===0?0x17232c:i===1?0x1f2c39:glass,'autoGlass',s>0)
   cord(t=>point(t,0),12,.007,steel)
   cord(t=>point(t,1),12,.011,dark)
   for(let fixed of [0,1])cord(t=>point(fixed,t),9,.01,dark)
  }
  cord(t=>frame(t,0,.018),31,.011,edge)
  cord(t=>frame(t,1,.016),31,.016,deep)
  cord(t=>pane(s,1,t,.007),19,.018,lit)
  for(let i=0;i<3;i++){
   const seam=t=>i===0?-.857-.389*t:i===1?-.243+.02*t:.879-.023*t
   cord(t=>{
    const z=seam(t),y=blend(sill(z)+.035,belt(z),t)
    return side(s,y,z,.004)
   },21,.0065,deep)
  }
  for(let z of [-1.008,.032]){
   const y=belt(z)-.122
   const handle=group(s*(profile(z,y)+.014),y,z,s*pi*.5,q)
   handle.rotation.order='YXZ'
   handle.rotation.z=s*.054
   const geo=new T.SphereGeometry(1,12,6)
   part(handle,geo,0,0,0,.103,.034,.014,deep)
   part(handle,geo,0,.014,.016,.088,.022,.019,lit,'sheet')
   box(handle,.056,.008,.031,.008,.029,.007,deep)
  }
  const mirror=group(.883*s,.979,.756,s*pi*.5,q)
  beam(mirror,[.079,-.059,-.167],[.014,-.027,.017],.023,dark)
  part(mirror,new T.SphereGeometry(1,14,9),0,-.014,0,.085,.046,.122,dark)
  part(mirror,new T.SphereGeometry(1,14,9),0,.015,.012,.087,.059,.123,body,'clearcoat')
  part(mirror,new T.SphereGeometry(1,14,9),.074*s,.003,.012,.016,.041,.091,steel,'glass')
 }
 for(let s of [-1,1]){
  const frame=(u,t)=>light(s,.014+u*.972,.016+.922*t,.007)
  const window=(u,t)=>light(s,.045+u*.91,.052+.854*t,.018)
  panel(22,12,(u,t)=>light(s,u,t),body,'clearcoat',s<0)
  panel(23,14,frame,dark,'plain',s<0)
  panel(24,14,window,s===1?screen:glass,'autoGlass',s<0)
  for(let j of [0,1]){
   cord(t=>frame(j,t),17,.012,dark)
   cord(t=>frame(t,j),22,.011,seal)
  }
 }
 for(let d of [0,1]){
  const x=.342+.417*d
  cord(t=>light(1,x-.297*t,.059+.039*t,.033),9,.011,seal)
  cord(t=>light(1,x+.038-.154*t,.033+.044*t,.039),7,.009,black)
 }
 const permit=group(...light(1,.863,.156,.022),.102,q)
 permit.rotation.order='YXZ'
 permit.rotation.x=-.914
 box(permit,0,0,0,.059,.069,.008,0x5a8279)
 box(permit,0,.003,.006,.043,.038,.004,0x3e5c5c)
 post(permit,0,.003,.012,.012,.006,0x80988d).rotation.x=pi*.5
 const antenna=group(0,1.417,-1.124,0,q)
 box(antenna,0,.026,0,.054,.033,.083,seal)
 beam(antenna,[0,.019,0],[0,.253,-.159],.005,seal)
}
