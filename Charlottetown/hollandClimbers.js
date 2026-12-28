// Street View source: Vines on the east fence (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=4&pitch=0&fov=26.07
// Surveyed changes in height along the fence. Stems wind between
// individual battens. The small shoots and leaf distribution are estimated.
{
 const green=[0x495827,0x32481a,0x354d20,0x485920,0x596932],sun=[0x74834a,0x859050,0x8b8c4a]
 const world=(x,y,z)=>p.localToWorld(v(x,y,z))
 const vine=(x,z,h,w,count,pale=false,back=false)=>{
  const base=collegeH(x,z)-.018
  function pt(t,offset,outward){
   const a=Math.sin(z*1.748+t*5.29+x*2.177)
   const u=offset+a*.082
   return back?world(x+u,base+h*t,z+outward):world(x-outward,base+h*t,z+u)
  }
  const origin=pt(0,0,0),stem=trunk(origin.x,origin.z)
  const coords=[]
  for(let j=0;j<=5;j++)coords.push(pt(j*.2,.024*j,.056*Math.sin(j)))
  stem.woodPath(coords,[.014,.013,.009,.006,.004,.002],4)
  for(let i=0;i<count;i++){
   const t=(i+1)/count,a=i*2.401
   const out=range(.044,.129)+w*.386*Math.cos(a)
   const tip=pt(t,.106*t+Math.sin(a)*w,out)
   const at=coords[Math.max(0,Math.floor(4.98*t))]
   const c=pick(pale&&i%6===1?sun:green)
   if(h>1.1&&i%2===0)stem.woodPath([at,tip],[.007,.002],4)
   pushFrond(at,tip,Math.min(.306,.132+w*.582),c,range(.772,1.44),2,range(-1.18,1.317))
   if(i%5===0)spray(tip.x,tip.y,tip.z,.113,.139,.135,c)
  }
  stem.place()
 }
 // Tufts in the joints of the old paint.
 for(let [z,size,w] of [[107.07,.362,.139],[106.067,.431,.197],[105.114,.31,.207],[104.551,1.328,.166],
  [103.676,.338,.192],[103.33,1.276,.167],[102.66,.626,.143],[101.44,.46,.139],[100.216,.308,.115],
  [99.493,.63,.195],[98.308,.632,.237],[97.301,.91,.257],[96.564,.726,.251],[95.33,.53,.271],
  [94.536,.346,.186],[93.351,.465,.23],[92.398,.421,.315],[90.26,.61,.357],[89.465,.34,.367],
  [88.092,.382,.191],[81.095,.537,.302],[80.397,.517,.304],[63.372,.613,.243],
  [62.863,.561,.266],[57.358,.687,.351],[51.27,.325,.217],[46.067,.43,.23]]){
  const x=collegeRight(z)-.179
  vine(x,z,size,w,14,z===63.372)
 }
 for(let [x,h] of [[251.455,1.149],[253.779,.651],[255.648,.823],[256.765,.454],[257.253,.697],[258.182,1.278],[259.447,.438]]){
  vine(x,43.809+.031*(x-251.46),h,.316,24,false,true)
 }
 // Patches of dead grass and fallen leaves trapped at the boards.
 for(let i=0;i<952;i++){
  const z=range(60.83,107.475),x=collegeRight(z)-.037-range(.023,.467)*r()
  const h=collegeH(x,z),w=range(.012,.051)
  face(p,[[x,h+.011,z],[x+w,h+.021,z-.023],[x+.024,h+.018,z+w]],pick([0x87744f,0x756848,0x816648,0x695a43]))
 }
 for(let i=0;i<99;i++){
  const z=range(89.525,107.31),x=collegeRight(z)-range(.084,.279)
  const low=world(x,collegeH(x,z)-.036,z)
  for(let j=0;j<5;j++){
   const top=low.clone().add(v(range(-.182,.183),range(.114,.421),range(-.146,.14)))
   pushFrond(low,top,.18,pick(green),range(.817,1.175),2)
  }
 }
 // Long pale sprays of flowers fringe the dark canopy near the lamp.
 for(let i=0;i<9;i++){
  const z=97.051+i*.713
  const centre=world(284.428,.411,z)
  const tree=trunk(centre.x,centre.z)
  for(let j=0;j<6;j++){
   const elbow=world(284.433+range(-.226,.218),range(2.15,2.53),z+range(-.318,.32))
   const tip=world(284.062+range(-.644,.441),range(2.629,3.571),z+range(-.498,.498))
   tree.woodPath([centre,elbow,tip],[.021,.013,.004],4)
   for(let k=0;k<7;k++){
    const a=k*2.3999
    const patch=tip.clone().add(v(.382*Math.cos(a),range(-.382,.356),.358*Math.sin(a)))
    const c=pick(k===1||k===5?sun:green)
    pushFrond(elbow,patch,.307,c,.903,2)
    spray(patch.x,patch.y,patch.z,.256,.235,.247,c)
   }
  }
  tree.place()
 }
}
