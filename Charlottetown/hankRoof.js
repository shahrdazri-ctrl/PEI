// Street View source: Timber house (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gBK0BEUxLNmcpeeZ_CJH7A&heading=302&pitch=0&fov=100
// Pale timber building visible between the blue house and the end apartments.
{
 const c=0xeaddbf
 const p=home(153.71,26.781,1,.016)
 house(p,17.88,10.89,9.575,3.075,c,true,0x988e89,.749)
 chimney(p,3.549,12.171,-2.779,2.889)
 for(let x of [-6.41,-3.64,.02,3.49,7.79]){
  for(let y of x===7.79?[3.78]:[2.782,5.43,8.046])pane(p,x,y,0,x===7.79?.821:1.046,y>8?1.46:1.43)
 }
 for(let x of [-3.591,5.552]){
  let q=group(x,0,-.242,0,p)
  walls(q,2.055,3.461,10.772,c)
  pane(q,0,10.158,0,1.46,.911,2)
  let top=box(q,0,11.22,-1.492,2.414,.201,3.794,0x868484,'roof')
  top.rotation.x=.24
  box(q,0,10.756,.359,2.508,.176,.121,white)
 }
 for(let a of [1.123,2.579]){
  let ta=group(a,10.628,-1.763,0,p)
  ta.rotation.x=.515
  box(ta,0,.137,0,.67,.101,1.182,0xa8a796)
  box(ta,0,.217,0,.54,.072,1.055,0xb6cccb,'glass')
 }
 let e=group(8.94,0,-5.444,pi*.5,p)
 for(let y of [2.345,5.268,8.041])for(let u of [-2.136,2.123])pane(e,u,y,0,1.119,1.471)
 pane(e,0,10.392,0,.739,.95)
 const q=group(1.533,0,1.394,0,e)
 house(q,3.545,1.59,6.326,.52,c,true,0x514949)
 for(let y of [2.48,5.013])pane(q,0,y,0,1.572,1.567,2)
 // Outdoor stair visible above the timber fence
 for(let level=0;level<3;level++){
  let x=-1.739+2.24*(level%2),y=.68+level*2.778
  box(p,x-2.4,y,.946,3.82,.208,1.911,0x8c8174,'wood')
  for(let a of [-1,1])box(p,x-2.4+a*1.817,y*.5+.63,1.797,.163,y+1.28,.163,wood)
  for(let i=0;i<16;i++)box(p,x-4.178+i*.225,y+.682,1.832,.125,1.286,.108,0x817567,'wood')
  box(p,x-2.4,y+1.293,1.837,3.97,.111,.163,0x695a4c,'wood')
  if(level<2)for(let a of [-1,1])beam(p,[x-2.4-1.512*(level?-1:1),y,.9+.778*a],[x-2.4+3.7*(level?-1:1),y+2.84,.9+.778*a],.185,wood)
 }
}
