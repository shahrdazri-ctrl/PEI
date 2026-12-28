// Street View source: White hatch with roof clamps (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9Ga8TDqias9vLdGWU1DJ_Q&heading=23&pitch=-9&fov=49.4
// Dark patch at the sidewalk, then two tracks in gravel. The hedge
// hides the right edge from the south. The second car is seen through
// the tree at the yellow wall and the gap above the white hatch.
{
 const p=euston,save=seed
 seed=521949
 stripYard(p,473.883,194.955,109,34,(s,t)=>{
  const x=467.725+12.558*s
  const drift=.298*softstep(467.9,475,x)
  const a=193.398+drift+.05*Math.sin(47*s)
  const b=196.134+drift+.058*Math.sin(s*34)
  const worn=softstep(.504,.375,Math.abs(t-.5)+range(-.062,.052))
  return [x,.062,a+t*(b-a)+.024*Math.sin(t*73+x),.13+worn*range(.46,.84),0,0]
 }).userData.paved=true
 for(let j=0;j<14;j++){
  const at=(x,k)=>[x,.067+.027*softstep(467.837,467.206,x),193.276+k*.211+.08*Math.sin(k*.777)]
  face(p,[at(467.231,j),at(467.231,j+1),at(468.183,j+1),at(468.183,j)],0xb0ada9,'lot')
 }
 walkLot(p,466.94,480.3,193.076,196.25)
 for(let j=0;j<5;j++){
  box(p,469.632+1.292*j,.055,193.356+.062*j,1.274,.106,.081,0x978e7c,'wood').rotation.y=-.046
 }
 const hose=group(474.11,0,193.712,-pi/2+.045,p)
 post(hose,0,.119,0,.068,2.128,0xe7e6da).rotation.x=pi/2
 post(hose,0,.119,1.068,.058,.014,0x363535).rotation.x=pi/2
 const hybrid=park(p,470.362,194.924,-pi/2+.024,0xf4f4f1,7)
 hybrid.position.y=.07
 edwardInsert(hybrid,.024,.978,.958,0xeeeeed)
 const {panel,cord}=bodyPanels(hybrid)
 const black=0x1e2022
 for(let z of [-1.043,.019]){
  for(let s of [-1,1]){
   box(hybrid,s*.598,1.552,z,.071,.203,.106,black).rotation.z=s*.476
   box(hybrid,s*.554,1.639,z,.117,.055,.143,black)
   box(hybrid,s*.187,1.686,z,.078,.074,.121,0x353639)
  }
  cord(t=>[1.397*(t-.5),1.661-.034*(2*t-1)**2,z],14,.025,black)
 }
 for(let s of [-1,1]){
  box(hybrid,s*.189,1.716,-.521,.056,.046,1.531,0x292b2b)
  box(hybrid,s*.189,1.744,-.521,.026,.008,1.507,0x86827b)
  box(hybrid,s*.189,1.768,-.939,.08,.077,.147,0x313236)
 }
 // Dark lip laid across the crown. Sweep it back toward both lamps.
 const strip=(u,t)=>{
  const k=2*u-1,z=2.464-.077*k*k-(.145+.13*k**4)*t
  return [k*(.542+.128*t),.929-.025*k*k+.066*t,z]
 }
 panel(32,5,strip,0x222528,'sheet')
 cord(t=>strip(t,0),28,.013,0x33363b)
 panel(32,3,(u,t)=>{
  const k=2*u-1
  return [k*.527,.665+.067*k*k+.092*t,2.465-.041*k*k]
 },0x17191c)
 part(hybrid,new T.SphereGeometry(1,20,12),0,.777,2.47,.077,.054,.021,0x173054)
 cord(t=>[1.033*(t-.5),.711+.062*(2*t-1)**2,2.476-.04*(2*t-1)**2],23,.029,0x96999a)
 cord(t=>[.072*Math.cos(t*tau),.775+.049*Math.sin(t*tau),2.49],24,.009,0x8c97a2)
 const rear=park(p,477.392,195.254,-pi/2+.014,0x36363a,1)
 rear.position.y=.066
 for(let y of [.682,.799])box(rear,0,y,2.434,.918,.048,.022,0xa09e9c)
 seed=save
}
// The two glass insets on the sedans and the painted roof between
// the rack clamps follow the rounded greenhouse in glazingCar.js.
function edwardInsert(q,start,end,w,c){
 const [L,B,R,W,S,H,back,bow,rear,hood]=designs[q.userData.vehicle.kind]
 const {panel,cord}=bodyPanels(q)
 const pt=(a,t)=>{
  const u=start+(end-start)*t,k=w*(2*a-1),cut=Math.abs(2*u-1)
  const h=H-.037-.084*cut**2.38+.044*(1-.61*k*k-.39*k**6)
  return [k*(B*.739+.027*Math.sin(u*pi)-.051*cut**4),h+.012,
   rear+(hood-rear)*u+(.042*u**4-.055*(1-u)**5)*(1-k*k)]
 }
 panel(18,14,pt,c,'sheet',true)
 for(let s of [0,1]){
  cord(t=>pt(s,t),14,.008,0x272832)
  cord(t=>pt(t,s),18,.009,0x212325)
 }
}
