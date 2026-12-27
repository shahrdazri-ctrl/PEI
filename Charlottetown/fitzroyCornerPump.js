// Street View source: Heat pump on a single post (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=125&pitch=-4&fov=29.08
// The compressor stands part way up a single weathered post with
// a transverse foot. A bleached cone leans next to the orange one.
{
 const pump=cornerCondenser(q,-.394,2.431,.339,.968)
 box(pump,-.069,-1.053,.077,.098,1.501,.096,0x7c7061,'wood')
 box(pump,-.076,-1.776,.068,.434,.048,.201,0x958873,'wood')
 box(pump,-.021,-.338,.024,.631,.056,.366,slate)
 for(let v of [-.642,-1.307])post(pump,-.064,v,.133,.017,.019,iron).rotation.x=pi*.5
 box(q,-.494,2.961,.083,1.537,.087,.084,pearl)
 box(q,.262,2.713,.079,.098,.559,.108,pearl)
 box(q,.251,2.942,.076,.121,.102,.124,white).rotation.z=-.474
 box(q,-1.247,2.961,.077,.085,.102,.144,white)
 box(q,.36,2.407,.108,.144,.218,.159,zinc)
 box(q,.356,2.399,.205,.116,.178,.058,aluminium)
 post(q,.383,1.477,.074,.019,1.606,aluminium)
 for(let y of [1.258,2.181])box(q,.382,y,.052,.067,.029,.11,zinc)
 const loop=[[.368,2.309,.119],[.352,2.142,.197],[.276,2.054,.261],[.19,2.032,.311],[.069,2.05,.294],[.012,2.132,.269],[.001,2.315,.289]]
 for(let j=1;j<loop.length;j++)beam(q,loop[j-1],loop[j],.012,iron)
 beam(q,[.251,2.433,.074],[.019,2.337,.253],.027,zinc)
 function cone(x,z,fade){
  const a=group(x,.667,z,fade?-.191:.218,q)
  const c=fade?0x9c7e70:0xde5221
  box(a,0,.021,0,.321,.039,.321,0x24242a)
  const head=group(0,.029,0,0,a)
  if(fade)head.rotation.z=-.061
  for(let [l,t,b,h,colour] of [
   [0,.031,.15,.139,c],[.031,.343,.135,.074,c],
   [.343,.444,.074,.055,fade?0xbbb8b1:0xe8e7dc],
   [.444,.513,.055,.043,c],[.513,.553,.043,.038,c]
  ])part(head,new T.CylinderGeometry(h,b,t-l,16),0,(l+t)*.5,0,1,1,1,colour)
  post(head,0,.555,0,.025,.009,iron)
  if(fade){
   box(head,-.013,.536,.026,.079,.127,.043,0xb8b1a5).rotation.z=.343
   box(a,-.067,.139,-.166,.164,.198,.072,iron).rotation.z=.31
   box(a,-.116,.043,-.124,.128,.066,.17,coal)
  }else head.scale.y=1.12
 }
 cone(.104,.611,true)
 cone(.491,.497,false)
}
