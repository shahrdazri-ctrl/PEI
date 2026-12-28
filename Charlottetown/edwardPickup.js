// Street View source: Glass panel in the blue sedan (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZpA53qO_0wRm2CtN0A0iaw&heading=94&pitch=-27&fov=78.0
// Front and rear axles put the pickup just past the driveway apron.
// The blue sedan faces the same way on the other side of the opening.
{
 const p=euston,save=seed
 seed=220462
 const q=park(p,464.612,220.647,pi+.018,0xe9e9e6,2)
 const blue=park(p,464.562,212.054,pi-.006,0x1755bf,0)
 edwardInsert(blue,.417,.844,.66,0x24242e)
 const {cord}=bodyPanels(q),metal=0xb6b6b5
 for(let y of [.721,.947,1.174])
  cord(u=>[(u-.5)*1.09,y-.014*(2*u-1)**2,2.968-.024*(2*u-1)**2],14,.024,metal)
 for(let x of [-.536,0,.536]){
  box(q,x,.948,x?2.944:2.969,x?.039:.073,.463,.038,metal)
 }
 box(q,0,.939,2.999,.13,.162,.039,0x565557)
 box(q,0,.948,3.025,.084,.111,.013,metal)
 for(let s of [-1,1]){
  box(q,0,.481,s*2.926,1.984,.182,.08,metal)
  box(q,0,.502,s*2.972,.404,.14,.042,0x958d83)
  for(let z of [-1.782,1.782]){
   const a=group(1.032*s,.416,z,s*pi/2,q)
   post(a,0,0,.011,.268,.045,metal).rotation.x=pi/2
   post(a,0,0,.034,.213,.009,0x242324).rotation.x=pi/2
   for(let j=0;j<5;j++){
    const spoke=group(0,0,.039,0,a)
    spoke.rotation.z=j*tau/5
    box(spoke,0,.144,0,.065,.176,.03,metal)
    post(spoke,0,.051,.019,.014,.017,iron).rotation.x=pi/2
   }
   post(a,0,0,.044,.081,.027,metal).rotation.x=pi/2
  }
  for(let z of [-1.384,1.384]){
   const a=group(.919*s,.337,z,s*pi/2,blue)
   post(a,0,0,0,.239,.043,0x1c1e23).rotation.x=pi/2
   for(let j=0;j<5;j++){
    const t=j*tau/5
    beam(a,[0,0,.028],[.208*Math.cos(t),.208*Math.sin(t),.03],.021,0x3b3c41)
   }
  }
 }
 // Cut branches across the bed project beyond the top of the tailgate.
 const stem=[-.343,.886,-1.517]
 for(let j=0;j<11;j++){
  const end=[range(-1.124,.47),range(1.408,1.92),range(-3.074,-2.503)]
  beam(q,stem,end,.015,0x62523d)
  for(let i=0;i<12;i++){
   const a=j+i*2.4,dx=Math.cos(a)*.19,dz=Math.sin(a)*.16
   const [x,y,z]=end.map((s,k)=>s+(stem[k]-s)*(i+.5)*.03)
   beam(q,[x,y,z],[x+dx,y+.082,z+dz],.005,0x6b5638)
   for(let t of [.4,.72,1]){
    const u=x+t*dx,v=z+t*dz
    face(q,[[u,y+.067*t,v],[u+.058,y+.134*t,v-.043],[u+.082,y+.03,v-.092],[u+.012,y+.022,v-.07]],pick([0x445823,0x64743b,0x74893d]))
   }
  }
 }
 seed=save
}
