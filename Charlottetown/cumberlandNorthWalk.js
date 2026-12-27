// Street View source: New sidewalk by the store (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HzExHrZ_ecJ_LvdqBobLlw&heading=311&pitch=-5&fov=50.15
// West sidewalk across the paved forecourt, then along the raised
// garden and over the lane. The mouth of the lane dips below the bed.
const westWall=z=>303.415+.184*softstep(116,109.49,z)+.118*softstep(109.49,98.445,z)+.098*softstep(98.445,93.34,z)
const westGrade=z=>.126+.117*softstep(116,109.49,z)+.093*softstep(109.49,99,z)
const roadSide=z=>westWall(z)+1.161+.086*softstep(116,109.49,z)
const lipGrade=z=>westGrade(z)-.03-.108*softstep(99.887,98.291,z)
{
 const save=seed
 seed=44384
 function pave(a,b,c,d,tone){
  const top=[a,b,c,d]
  face(p,top,tone,'cement')
  for(let i=0;i<4;i++){
   const [x,h,z]=top[i],[u,y,t]=top[(i+1)%4]
   face(p,[[x,.003,z],[u,.003,t],[u,y,t],[x,h,z]],i%2?0xaca69e:0x928879,'cement')
  }
 }
 pave([302.974,.047,117.388],[302.974,.088,116.067],[303.401,.124,115.996],[303.475,.073,117.271],0xcbbfad)
 pave([303.415,.126,115.996],[303.491,.073,117.271],[304.589,.065,117.278],[304.58,.1,116.01],0xd6d0c7)
 const breaks=[93.343,94.723,96.173,97.562,98.934,100.243,101.533,102.881,104.225,105.581,106.866,108.223,109.514,110.825,112.14,113.424,114.748,115.996]
 const inside=z=>[westWall(z),westGrade(z),z]
 const outside=z=>[roadSide(z),lipGrade(z),z]
 for(let j=1;j<breaks.length;j++){
  const a=breaks[j-1],b=breaks[j]-.013
  pave(inside(a),inside(b),outside(b),outside(a),pick([0xe6e1de,0xe1deda,0xddd9d5,0xe1ded8]))
  for(let dz of [.017,.032]){
   const line=[inside(b-dz),outside(b-dz),outside(b-dz-.004),inside(b-dz-.004)]
   face(p,line.map(([x,y,z])=>[x,y+.0018,z]),0xbdb4aa)
  }
  if(j%5===1){
   const pt=z=>axis(p,(westWall(z)+roadSide(z))*.5,z)
   walkStrips.push([pt(a),pt(breaks[Math.min(j+4,breaks.length-1)]),1.196])
  }
 }
 // The freshly cut shoulder darkens by the post. White stone dust
 // collects where the carts sit. Retain a lumpy boundary with the tar.
 const swatch=[0xa6917b,0x9d8d82,0xb5a391,0x896950]
 const gritty=[0xc3beb2,0xb6aea1,0xc9c1b7,0xd5d0c4]
 const verge=z=>.046+.057*softstep(116.31,111,z)+.064*softstep(109.5,99,z)
 let last
 for(let j=0;j<=187;j++){
  const z=93.343+23.995*j/187,x=roadSide(Math.min(116,z))
  const dust=softstep(105,100.81,z)
  const a=[x-.046,verge(z)+.027,z]
  const b=[x+.566+.12*dust,verge(z)-.037,z]
  const c=[x+.74+range(.093,.264),.0351,z]
  if(last){
   face(p,[a,b,last[1],last[0]],new T.Color(0xad9988).lerp(new T.Color(0xcfc6bb),dust).getHex(),'lot')
   face(p,[b,c,last[2],last[1]],0x9e9188,'lot')
  }
  last=[a,b,c]
  for(let n=0;n<14;n++){
   const t=r(),u=a[0]+t*(b[0]-a[0]),y=a[1]-.064*t+.0022
   const tint=pick(r()<.45+.28*dust?gritty:swatch)
   const length=range(.015,.074)
   const chip=patch(p,u,z+range(-.058,.058),length,range(.012,.047),tint,'cement',y+range(.003,.01))
   chip.rotateZ(range(-2,2))
  }
 }
 // Paving between the lower stair, plywood ramp, timber box and the
 // two walks. The central asphalt is newer than the patch at the door.
 const kerb=x=>.363-.24*softstep(300.233,303.416,x)
 const fore=(x,z)=>kerb(x)+(.119*softstep(116,109.49,z))*(.14+.86*softstep(300.81,303.34,x))
 let previous
 for(let j=0;j<=33;j++){
  const z=109.471+6.536*j/33,w=westWall(z),line=[]
  for(let k=0;k<=19;k++){
   const x=298.67+(w-298.67)*k/19
   line.push([x,fore(x,z),z])
   if(previous&&k>0)face(p,[previous[k-1],line[k-1],line[k],previous[k]],0x8c827e,'road')
  }
  previous=line
 }
 // The forecourt meets the walk along Fitzroy.
 for(let j=0;j<15;j++){
  const x=298.684+(303.409-298.684)*j/15,t=298.684+(303.409-298.684)*(j+1)/15
  face(p,[[x,fore(x,116),116],[x,.066,116.191],[t,.067,116.19],[t,fore(t,116),116]],0x8a7f76,'lot')
 }
 seed=save
}
