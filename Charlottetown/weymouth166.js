// Street View source: 166 Weymouth Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=pR_0Eyt5urGQkwa7LW-Z6Q&heading=62&pitch=4&fov=82.3
// The darker shingled half has three upper sashes and a lower,
// shallower gable. The tree and the utility pole mask the ridge tip.
{
 const p=group(168.857,1.2,200.844,-pi/2,euston)
 const trim=0xe7e5d9,green=0x3e4944,cap=0x40403d,w=6.577,d=12.337
 box(p,0,1.831,-d/2,w+.022,6.492,d,0x56473f,'cement')
 box(p,0,7.902,-d/2,w,5.693,d,green,'cedar')
 gable(p,w+.183,d,10.761,2.067,green,cap)
 box(p,0,10.719,.057,w+.042,.137,.142,trim)
 for(let s of [-1,1]){
  const rake=group(s*1.698,11.736,.312,0,p)
  rake.rotation.z=-s*.55
  box(rake,0,0,0,4.132,.236,.09,trim)
  box(p,s*(w/2-.07),7.846,.045,.149,5.804,.144,trim)
 }
 for(let x of [-1.879,.213,2.161])weymouthSash(p,x,9.593,1.121,1.588)
 for(let x of [.213,2.161])weymouthSash(p,x,6.381,1.09,1.701)
 weymouthSash(p,-.16,11.813,1.103,.849)
 const north=group(-w/2,0,0,-pi/2,p)
 for(let [x,y,l,h] of [[-2.077,9.524,.93,1.475],[-2.065,6.328,.898,1.54],[-8.701,6.446,.87,1.107]])
  weymouthSash(north,x,y,l,h)
 for(let [x,c] of [[-.169,trim],[-1.196,0x676762]]){
  post(north,x,7.589,.172,.051,6.433,c)
  beam(north,[x,4.391,.172],[x-.57,4.182,.201],.051,c)
 }
 weymouthRedDoor(p,-1.846,5.09,2.134,0x8d2520)
 box(p,-1.127,6.172,.124,.248,.281,.181,0x8b261d)
 for(let i=0;i<3;i++)decal(p,-2.437+i*.034,6.288-i*.127,.132,.106,.136,'166'[i],'#ece9df','#282723')
 const deck=group(.037,0,1.808,0,p),dark=0x484342
 box(deck,0,4.976,-.868,6.202,.231,1.962,dark,'wood')
 box(deck,0,4.418,-.952,6.179,1.041,1.798,0x292623)
 recordParcel(deck,0,-.886,6.17,1.967,false,2)
 for(let j=0;j<50;j++)box(deck,(j-24.5)*.122,4.48,.025,.063,.739,.06,dark)
 for(let [y,h,b,c] of [[7.219,.181,6.657,trim],[7.326,.085,6.83,trim],[7.398,.068,6.949,cap]])
  box(deck,0,y,-.697,b,h,2.292,c)
 face(deck,[[-3.497,7.441,.458],[3.497,7.441,.458],[2.55,8.305,-1.828],[-2.55,8.305,-1.828]],cap,'roof')
 for(let s of [-1,1]){
  face(deck,[[s*3.497,7.441,.458],[s*3.497,7.441,-1.827],[s*2.55,8.305,-1.828]],cap,'roof')
  const g=group(s*1.204,7.862,-.747,0,deck)
  g.rotation.z=-s*.341
  box(g,0,0,0,2.621,.091,2.33,cap,'roof')
  box(g,0,-.039,1.217,2.54,.093,.097,trim)
 }
 face(deck,[[-2.439,7.421,.348],[2.439,7.421,.348],[0,8.262,.348]],green,'cedar')
 for(let x of [-2.947,.091,2.968]){
  box(deck,x,6.123,.017,.176,2.204,.177,trim)
  box(deck,x,5.157,.017,.204,.334,.204,dark)
  box(deck,x,7.073,.017,.241,.126,.236,trim)
 }
 function pickets(q,l,u,fence=false){
  const n=Math.floor((u-l)/.143)
  for(let j=0;j<n;j++){
   const x=l+(j+.5)*(u-l)/n
   box(q,x,5.54,0,.084,.852,.059,trim)
   if(fence)box(q,x,5.964,0,.059,.059,.058,trim).rotation.z=.785
  }
  for(let y of [5.188,5.884])box(q,(l+u)/2,y,.021,u-l,.083,.114,fence?trim:dark)
 }
 pickets(deck,-3.051,-2.464)
 pickets(deck,-2.47,-1.055,true)
 pickets(deck,-1.055,3.065)
 pickets(group(-3.031,0,0,-pi/2,deck),-1.847,0)
 for(let j=0;j<5;j++){
  const z=.193+j*.251,y=5.069-.186*j
  box(deck,-1.78,y-.107,z,1.394,.214,.263,dark,'wood')
  box(deck,-1.78,y-.024,z,1.454,.051,.287,0x695e52,'wood')
  for(let s of [-1,1])box(deck,-1.78+s*.678,y+.36,z,.064,.827,.068,trim)
 }
 for(let s of [-1,1]){
  const x=-1.78+s*.676
  const rail=group(x,5.494,.68,0,deck)
  rail.rotation.x=.635
  box(rail,0,0,0,.116,.096,1.511,dark,'wood')
 }
}
