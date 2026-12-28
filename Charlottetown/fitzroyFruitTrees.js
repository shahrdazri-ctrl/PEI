// Street View source: Pruned branches beside the garage (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=273&pitch=-1.5&fov=40.45
// Follow the two distinct forks in the planting bed. The fine branching
// is approximate. Coordinates of the visible cuts and trunks are in the
// Fitzroy frame, before the rotation into world space.
{
 const point=([x,y,z])=>p.localToWorld(v(x,y,z))
 const bark=(x,z)=>{
  const base=point([x,0,z])
  return trunk(base.x,base.z)
 }
 function limb(tree,xyz,radii,n=6){
  const curve=xyz.map(point)
  tree.woodPath(curve,radii,n)
  return curve
 }
 function shoots(tree,curve,size,cols,light,count=7){
  const last=curve.at(-1),begin=curve.at(-2)
  for(let j=0;j<count;j++){
   const f=(j+.3)/count,a=j*2.399+range(-.3,.29),c=pick(cols)
   const start=begin.clone().lerp(last,f)
   const end=start.clone().add(v(size*Math.cos(a),size*range(.08,1.38),size*Math.sin(a)))
   const tip=end.clone().add(v(.633*size*Math.cos(a-.51),size*range(.17,.96),.682*size*Math.sin(a-.53)))
   tree.woodPath([start,end,tip],[size*.058,.006,.0019],4)
   const s=size*range(.42,.69)
   if(j%2===0)spray(tip.x,tip.y,tip.z,s*1.23,s*.89,s*1.17,c)
   for(let t=0;t<5;t++){
    const k=a+t*2.411,h=s*range(.766,1.642)
    const u=start.clone().lerp(tip,.22+t*.182)
    pushFrond(u,u.clone().add(v(h*Math.cos(k),h*range(-.367,1.37),h*Math.sin(k))),
     s*range(.784,1.252),pick(cols),light*range(.723,1.363),2,range(-1.18,1.243))
   }
  }
 }
 const tall=bark(280.315,114.052)
 const ochre=[0x7b8737,0x738331,0x596525,0x6f822d,0x66762b]
 const leaf=[0x394e18,0x586f23,0x667b2b,0x455c1c,0x586829]
 const stem=[
  [280.315,.527,114.052],[280.369,1.263,114.05],[280.349,1.495,114.038],
  [280.288,1.94,113.97],[280.467,2.279,113.875],[280.469,2.959,113.908],
  [280.672,3.563,113.63],[280.655,3.922,113.566],[280.936,4.658,113.481]]
 limb(tall,stem,[.104,.074,.059,.057,.052,.042,.029,.017,.006],9)
 // A low spray leans into the lot. The high shoots grow nearly vertically.
 for(let [i,x,y,z] of [[1,279.221,2.312,114.406],[1,279.472,2.187,113.43],[2,279.403,3.282,114.144],
  [3,280.062,3.624,115.005],[3,281.527,2.727,114.167],[3,279.913,2.817,112.992],
  [4,281.226,3.221,113.512],[4,279.651,3.717,113.702],[5,280.068,4.489,114.371],
  [5,279.85,4.125,113.431],[5,281.498,3.638,114.162],[6,280.686,4.461,114.32],
  [6,281.43,4.159,113.454],[6,280.342,4.566,113.593],[7,280.948,4.591,113.474]]){
  const [a,b,c]=stem[i]
  const bent=limb(tall,[stem[i],[a+(x-a)*.44,b+.424*(y-b),c+(z-c)*.29],
   [a+(x-a)*.696,b+.593*(y-b),c+(z-c)*.72],[x,y,z]],[.034-i*.002,.021,.013,.004])
  shoots(tall,bent,i<5?.291:.196,i<=3?ochre:leaf,i<5?1.183:1.09)
  shoots(tall,bent.slice(0,3),i<5?.245:.172,leaf,.928,6)
  if(i<5)shoots(tall,bent.slice(0,2),.19,ochre,.84,5)
 }
 tall.place()
 const short=bark(282.643,114.103),dark=[0x294321,0x466426,0x395a26,0x364823]
 const fork=[282.681,1.402,114.231],spur=[282.969,1.436,114.254],bend=[283.139,1.592,114.078]
 limb(short,[[282.643,.56,114.103],[282.655,.971,114.168],[282.672,1.197,114.184],fork,spur,bend],
  [.134,.114,.098,.089,.062,.034],10)
 const cut=[282.911,1.364,114.433]
 limb(short,[[282.679,1.263,114.207],[282.815,1.32,114.332],cut],[.064,.047,.04])
 beam(p,[282.9,1.36,114.428],[282.919,1.368,114.442],.036,0xad6132)
 beam(p,[282.917,1.368,114.441],[282.921,1.37,114.444],.023,0xcd7840)
 const limbs=[
  [fork,[282.74,1.882,114.183],[282.99,2.487,113.926],[283.588,2.788,113.532],[284.043,2.837,113.401]],
  [fork,[282.356,1.931,114.244],[282.211,2.318,114.561],[281.611,2.433,114.794],[281.023,2.592,115.103]],
  [fork,[282.411,1.603,114.508],[282.512,2.021,114.793],[282.277,2.387,115.099],[282.073,2.617,115.342]],
  [bend,[282.988,1.929,114.121],[282.577,2.236,114.289],[282.168,2.625,114.119],[281.48,2.861,114.241]],
  [fork,[282.834,1.907,113.752],[283.068,2.52,113.246],[283.472,2.807,112.96],[283.827,3.221,112.497]],
  [spur,[283.062,1.901,114.178],[283.251,2.138,114.065],[283.714,2.292,113.824],[284.129,2.274,113.708]],
  [fork,[282.589,1.868,114.303],[282.2,2.19,114.294],[281.834,2.549,114.056],[281.612,3.057,113.66]],
  [fork,[282.555,1.704,114.146],[282.344,2.295,113.58],[282.503,2.826,113.376],[282.35,3.37,113.314]]
 ]
 for(let [j,L] of limbs.entries()){
  const main=limb(short,L,[j===3?.032:.047,.034,.025,.016,.005])
  for(let i=2;i<=3;i++){
   const u=main[i],d=u.clone().sub(main[i-1]).normalize(),e=v(d.z,.24,-d.x)
   for(let t of [-1,1]){
    const mid=u.clone().addScaledVector(d,.271).addScaledVector(e,.306*t)
    const end=mid.clone().addScaledVector(d,.233).addScaledVector(e,.166*t)
    end.y+=range(-.246,.217)
    short.woodPath([u,mid,end],[.018,.011,.003],5)
    shoots(short,[u,mid,end],.136,dark,.88,4)
   }
  }
  shoots(short,main,.168,dark,.936,6)
 }
 short.place()
 // Thin-caned shrubs at the pavement and beside the garage.
 for(let [x,z,w,h,c] of [[279.532,115.184,.431,1.183,0x657533],[279.907,114.896,.336,.706,0x586526],[283.618,113.465,.299,.848,0x465f30]]){
  const base=point([x,height(x,z)-.032,z]),plant=trunk(base.x,base.z)
  for(let j=0;j<16;j++){
   const a=j*2.443,d=w*Math.sqrt(r()),dy=h*Math.sqrt(1-.666*(d/w)**2)*range(.742,1.054)
   const elbow=base.clone().add(v(.48*d*Math.cos(a+.212),dy*.49,.537*d*Math.sin(a+.21)))
   const end=base.clone().add(v(d*Math.cos(a),dy,d*Math.sin(a)))
   plant.woodPath([base,elbow,end],[.009,.005,.0015],4)
   shoots(plant,[base,elbow,end],.129,[c,0x50661f,0x596d29],1.164,5)
   shoots(plant,[base,elbow],.106,[c,0x616a26,0x48582b],1.054,5)
  }
  plant.place()
 }
}
