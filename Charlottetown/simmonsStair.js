// Street View source: Turn at the exposed stair below the two wall lights (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=313.18&pitch=1.14&fov=25.5
// The projecting white landing and the dark shape on the wall
// beneath it are separate observations. Use the edge of the slab
// to locate the platform and the bright ring below it for the post.
{
 const old=seed
 seed=231866
 const p=group(0,1.2,0,0,euston),datum=terrain.floor('simmonsStair.js')+1.2
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 const bottom=2.217,deck=3.334,top=4.407
 const wall=317.713,edge=319.207,kink=319.452,low=231.757,turn=233.925,end=235.737
 const grey=0xb6b1a1,slab=0xcbc1ab,dull=0x826f60,stile=0xa69c8d,metal=0x81776d
 // Keep the width of the door reveal and its landing clear on the
 // lower level. The two surfaces touch the sill at different depths.
 function surface(x1,x2,z1,z2,level){
  banks.push({X,Z,ca:m[0],sa:-m[2],x1,x2,z1,z2,
   sample:(x,z)=>[level(x,z)+datum-terrain.at(X+m[0]*x+m[8]*z,Z+m[2]*x+m[10]*z)]})
  walkLot(p,x1,x2,z1,z2)
  recordParcel(p,(x1+x2)/2,(z1+z2)/2,x2-x1,z2-z1,false,walkDeck)
 }
 // The railing is continuous around the near turn. The upper
 // flight drops to the right, the lower flight rises to the right.
 function guard(a,b,h,rise,tint=stile,bar=true,pickets=true){
  const [x,z,y]=a,[u,v,w]=b,k=Math.hypot(u-x,v-z)
  const q=group(x,0,z,Math.atan2(z-v,u-x),p)
  const y0=y+h,y1=w+rise
  const n=Math.ceil(k/1.29)
  for(let i=0;i<=n;i++){
   const t=i/n,foot=y+(w-y)*t,head=y0+(y1-y0)*t
   box(q,k*t,(foot+head)/2,0,.046,head-foot,.049,tint)
   box(q,k*t,foot+.024,0,.084,.048,.086,metal)
   for(const d of [-.027,.027])post(q,k*t+d,foot+.051,.021,.006,.009,0x6c6966)
  }
  for(const dh of [0,-.125]){
   beam(q,[0,y0+dh,0],[k,y1+dh,0],dh===0?.021:.012,tint)
  }
  beam(q,[0,y+.126,0],[k,w+.126,0],.017,metal)
  if(pickets){
   const count=Math.ceil(k/.13)
   for(let i=1;i<count;i++){
    if((n*i)%count===0)continue
    const t=i/count,foot=y+(w-y)*t+.122,head=y0+(y1-y0)*t-.123
    box(q,k*t,(foot+head)*.5,0,.016,head-foot,.017,tint)
   }
  }
  if(bar)recordParcel(q,k/2,0,k,.041,false,2)
 }
 // Lower stairs behind the cast return. Estimate the intervening
 // treads from the visible toe, rail and common bridge level.
 const widthAt=x=>{
  const t=(x-low)/(turn-low)
  return 321.223+1.953*(1-t)**2+.031*(1-t)
 }
 const inside=x=>kink+.665*Math.min(1,Math.max(0,(turn-x)/(turn-low)))
 function flight(a,b,y,w,n,near,far,reverse=false){
  const run=(b-a)/(n-1),rise=(w-y)/n
  for(let i=0;i<n-1;i++){
   const l=a+i*run,r=l+run,t=y+rise*(i+1)
   const u=far(l),v=far(r),q=near(l),k=near(r)
   const x=reverse?r:l,h=reverse?v:u,j=reverse?k:q
   face(p,[[l,t,q],[l,t,u],[r,t,v],[r,t,k]],i%2?0xc5bbab:0xcac1b1,'cement')
   const front=[[x,t,j],[x,t,h],[x,t-Math.abs(rise)-.045,h],[x,t-Math.abs(rise)-.045,j]]
   face(p,reverse?front:front.reverse(),0xaaa092,'cement')
   const underside=f=>reverse?y+(w-y)*f/(n-1)-.301:1.956
   const start=underside(i),finish=underside(i+1)
   face(p,[[l,t,q],[r,t,k],[r,finish,k],[l,start,q]],dull,'cement')
   face(p,[[l,t,u],[l,start,u],[r,finish,v],[r,t,v]],grey,'cement')
   face(p,[[l,start,q],[r,finish,k],[r,finish,v],[l,start,u]],dull,'cement')
   box(p,x,t-.014,(j+h)/2,.041,.03,h-j,slab,'cement')
   box(p,x+(reverse?-.028:.028),t+.001,(j+h)/2,.018,.003,h-j-.062,metal)
  }
  return u=>y+rise*Math.max(1,Math.min(n-1,1+Math.floor((u-a)/run)))
 }
 const grade=flight(low,turn,bottom,deck,8,inside,widthAt)
 surface(low,turn,kink,323.354,(x,z)=>z>=inside(x)-.036&&z<widthAt(x)+.081?grade(x):
  terrain.at(X+m[0]*x+m[8]*z,Z+m[2]*x+m[10]*z)-datum)
 guard([231.481,320.129,2.256],[turn,kink,deck],.895,.967,0x988b7c)
 walkLot(p,223.41,low+.011,317.704,324.011)
 // A narrow fillet closes the plinth under the far rail.
 const a=[231.49,319.236,2.155],b=[low,320.117,2.217]
 for(const [x,z,h] of [a,b])box(p,x,(1.706+h)/2,z,.15,h-1.692,.103,dull,'cement')
 const shoulder=group(231.49,0,319.236,Math.atan2(-.881,.267),p)
 recordParcel(shoulder,.431,0,.865,.11,false,2)
 // Upper deck and flight, including the side edge of the slab,
 // the pale column and the handrail which casts the diagonal shadow.
 box(p,232.71,top-.119,(wall+edge)/2,2.43,.238,edge-wall,0xc8c1ac,'cement')
 box(p,232.71,4.289,edge-.013,2.43,.221,.062,0xd4cebe,'cement')
 box(p,232.71,4.191,edge+.019,2.42,.017,.012,0x90877b)
 const sx=231.862,sz=319.011
 post(p,sx,3.096,sz,.073,2.216,0xb4ae9e)
 for(const [y,r,h,c] of [[3.968,.117,.033,0xb7b6ac],[3.927,.083,.047,metal],[4.154,.108,.034,stile],[2.288,.106,.17,grey]]){
  post(p,sx,y,sz,r,h,c)
 }
 surface(231.494,turn,wall,edge+.074,()=>top)
 const down=flight(turn,end,top,deck,7,()=>wall,()=>edge,true)
 surface(turn,end,wall,edge+.074,down)
 guard([231.508,wall+.035,top],[231.508,edge,top],1.002,.941)
 guard([231.521,edge,top],[turn,edge,top],.942,.942)
 guard([turn,edge,top],[end,edge,deck],.942,1.01)
 guard([turn,wall+.069,top],[end,wall+.069,deck],.952,1.009,metal,false)
 // Level turn in front of the bridge. A strip of deck behind the
 // fascia links the two stairs and the heads of the doors below.
 const walk=(x0,x1,z0,z1)=>{
  const w=x1-x0,d=z1-z0
  box(p,x0+w/2,deck-.098,z0+d/2,w,.196,d,slab,'cement')
  surface(x0,x1,z0,z1,()=>deck)
  for(let i=1;i<w/1.391;i++)box(p,x0+1.391*i,deck+.001,z0+d/2,.008,.003,d,0x90877c)
 }
 walk(turn,end,edge+.073,321.198)
 walk(end,239.43,wall,321.18)
 walk(239.43,253.729,wall,320.498)
 box(p,246.598,deck-.081,320.78,13.977,.153,.57,slab,'cement')
 // The first upper tread meets the white platform and the last
 // one butts against the lower landing. Close both lips.
 box(p,end,deck+.062,318.456,.022,.221,1.497,grey,'cement')
 box(p,turn,top-.083,318.456,.036,.168,1.491,grey,'cement')
 box(p,turn,deck-.082,320.292,.032,.191,1.717,dull,'cement')
 const length=Math.hypot(end-turn,top-deck)
 for(const z of [wall+.037,edge+.029]){
  box(p,(turn+end)*.5,(top+deck)*.5-.185,z,length,.212,.07,grey,'cement').rotation.z=
   Math.atan2(deck-top,end-turn)
 }
 // The cast base of the last tread closes against the bridge slab.
 box(p,turn-.013,2.542,320.341,.026,1.204,1.767,dull,'cement')
 recordParcel(p,231.5,318.502,.069,1.654,false,2)
 recordParcel(p,244.731,wall,18.074,.117,false,2)
 recordParcel(p,253.706,319.078,.111,3.402,false,2)
 seed=old
}
