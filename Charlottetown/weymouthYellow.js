// Street View source: Round canopy on Weymouth (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=AmgRchtqZ5VCTk6T0TWsxA&heading=227&pitch=4&fov=97.08
// East gable of the yellow corner building. The four service boxes and
// fifth meter sit between a boarded opening and the row of three lights.
// A small air conditioner occupies the narrow sash over the draped window.
{
 const p=weymouth,save=seed
 seed=397615
 const o=group(-175.18,0,-10.758,0,p)
 const trim=0xf4f2e9,wall=0xe4cc96,grey=0x7b7d7c
 box(o,0,6.459,.078,15.638,.111,.209,trim)
 for(let s of [-1,1]){
  const a=group(3.837*s,7.113,.238,0,o)
  a.rotation.z=-s*.19765
  box(a,0,0,0,7.966,.202,.172,trim)
  box(a,0,.046,.102,7.973,.051,.052,0x979484)
 }
 box(o,-.102,7.421,.036,.221,.152,.068,0x948471)
 duplexWindow(o,-6.681,5.508,.007,1.587,.81,[.487,.513],1)
 duplexWindow(o,.571,5.174,.005,1.929,1.441,[.272,.728],1)
 duplexWindow(o,5.897,5.272,.005,1.397,.812,[.539,.461],4)
 duplexWindow(o,-2.487,2.448,.009,1.511,1.001,[.327,.337,.336],4)
 duplexWindow(o,5.834,2.421,.005,1.508,1.007,[.331,.343,.326],4)
 duplexWindow(o,.549,2.483,.016,1.803,1.388,[.283,.717],4)
 // Staggered scallops pulled up on the left of the centre lower pane.
 for(let k=0;k<4;k++){
  let pts=[]
  for(let j=0;j<=16;j++){
   const t=j/16
   pts.push([.186+t*(.685-.089*k),3.111-k*.261-.207*Math.sin(t*pi)-.035*t,.204])
   if(j){
    const [u,y,z]=pts[j-1],[x,h]=pts[j]
    face(o,[[u,y,z],[x,h,z],[x,h+.046,z],[u,y+.046,z]],0xc6b5a1)
   }
  }
 }
 box(o,-.141,4.732,.293,.401,.31,.314,0xb6b9b5)
 box(o,-.141,4.733,.46,.359,.266,.019,0x393e3e)
 for(let k=-3;k<4;k++)box(o,-.141,4.737+k*.031,.48,.351,.008,.016,grey)
 box(o,-5.756,1.808,.052,1.086,2.323,.121,0xc3aa7e)
 box(o,-5.756,1.81,.118,1.019,2.257,.051,0xe0ca9e)
 for(let j=0;j<4;j++){
  let u=-4.593+.193*j
  box(o,u,2.125,.112,.173,.322,.191,0x818786)
  box(o,u,2.137,.213,.151,.279,.046,0xabb2ad)
  post(o,u,2.482,.13,.102,.18,0x6f6961).rotation.x=pi*.5
  post(o,u,2.482,.238,.074,.071,0xb9c0bd).rotation.x=pi*.5
  post(o,u,2.482,.277,.042,.014,0x69726c).rotation.x=pi*.5
  for(let [h,v] of [[1.334,1.431],[2.336,.171]])post(o,u,h,.118,.016,v,grey)
 }
 post(o,-3.82,2.345,.145,.092,.188,0x797e79).rotation.x=pi*.5
 post(o,-3.82,2.345,.248,.059,.065,0x979b97).rotation.x=pi*.5
 for(let u of [-3.778,-3.686])post(o,u,3.751,.104,.023,3.998,0xe5dbb2)
 beam(o,[-3.71,5.536,.106],[-3.51,5.739,.204],.019,grey)
 for(let h of [5.452,5.607,5.774])post(o,-3.544,h,.212,.044,.065,0x242528)
 serviceLine(o,[-3.537,5.743,.212],[-9.95,7.234,6.276],.492,.016)
 serviceLine(o,[-3.54,5.577,.231],[-9.95,7.051,6.277],.488,.017)
 serviceLine(o,[-3.56,5.481,.203],[-7.695,5.751,.121],.162,.013)
 serviceLine(o,[-8.188,5.066,.163],[3.872,4.663,.097],.448,.012)
 box(o,-2.731,6.54,.166,.204,.126,.151,0x726c5e).rotation.x=.225
 drain(o,-7.539,6.331)
 seed=save
}
