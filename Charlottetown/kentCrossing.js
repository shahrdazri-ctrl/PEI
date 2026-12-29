// Street View source: Cumberland signs at Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=197&pitch=-10&fov=63.07
// The stop faces approaching traffic. A round no-entry panel shares
// the post on the other side. The two street blades turn independently.
{
 const p=euston
 for(let z of [242.08,253]){
  const q=group(297,0,z,-pi/2,p)
  post(q,0,1.694,0,.033,3.381,iron)
  cornerStop(group(0,.14,0,0,q),0,0,0,true)
  decal(q,0,1.57,.056,.343,.197,'ALL WAY','#ede5d5','#952a22')
  box(q,0,2.17,-.047,.825,.824,.037,0xb3af9f)
  if(z>250){
   for(let [r,d,c] of [[.395,-.082,white],[.369,-.101,0xc12c28]])post(q,0,2.17,d,r,.026,c).rotation.x=pi/2
   box(q,0,2.17,-.121,.582,.098,.021,white)
   for(let a of [0,pi]){
    const b=group(0,2.924,0,a,q)
    box(b,0,0,0,.779,.393,.035,iron)
    decal(b,0,0,.024,.738,.325,a?'← ONE WAY':'ONE WAY →','#e1ddce','#252423')
   }
   for(let [a,x,s] of [[pi/2,.463,'KENT'],[0,-.458,'CUMBERLAND']]){
    const q1=group(0,3.406,0,a,q)
    box(q1,x,0,0,.96,.187,.033,0x211d20)
    for(let r of [0,pi])decal(q1,x,0,.022*Math.cos(r),.932,.157,'RUE '+s+' ST','#251d20','#ebe4d4',r)
   }
  }
  recordParcel(q,0,0,.079,.079,false,2)
 }
 for(let [x,s] of [[306.601,1],[309.741,-1]]){
  const at=t=>[x+s*(.739+.194*Math.sin(t)),1.001+.194*Math.cos(t),259.05]
  for(let i=0;i<10;i++)beam(p,at(i*pi/10),at((i+1)*pi/10),.021,iron)
  for(let k of [0,pi])beam(p,at(k),[x,at(k)[1],259.05],.021,iron)
  recordParcel(p,x+.444*s,259.05,.947,.06,false,2)
 }
 const south=[[301.83,256.34,10.38],[262.7,254.76,9.44],[224.59,253.931,10.715],[183.42,253.621,10.808]]
 const north=[[290.46,241.97,10.49],[265.98,241.8,10.56],[224.177,241.411,8.855],[192.83,238.7,10.63]]
 for(let line of [south,north])for(let [i,[x,z,h]] of line.entries()){
  // The last two south poles and the lamp opposite them are in
  // kentTransformers and kentPoleRun. Meet their actual attachments.
  if(i<2||line===north&&i===3)utility(p,x,z,h)
  if(i===0||line===south&&i===3)continue
  const [u,t,y]=line[i-1]
  if(line===south){
   const drop=[5.29,6.264,6.292]
   for(let dh of [0,.052])serviceLine(p,[x,drop[i]+dh,z],[u,drop[i-1]+dh,t],.203,.013)
   if(i===2)serviceLine(p,[224.676,5.688,253.963],[u,5.519,t],.326,.011)
  }else if(i===1){
   for(let a of [1.88,3.47,3.991,4.217])serviceLine(p,[x,h-a,z],[u,y-a,t],.317,.016)
  }else{
   const other=i===2?[u,y,t]:[x,h,z]
   const bundle=i===2?[[5.773,4.13],[5.926,3.991],[6.104,3.47]]:[[5.836,4.921],[6.06,4.709],[6.118,4.486],[8.39,2.21],[8.733,1.88]]
   for(const [height,offset] of bundle){
    const [a,b,c]=other
    serviceLine(p,[224.089+.011*height,height,241.491-.0139*height],[a,b-offset,c],.314,height>8?.012:.016)
   }
  }
 }
 for(let i of [0,1,3]){
  const [x,z,h]=north[i],[u,t,b]=south[i]
  serviceLine(p,[x,h-1.978,z],i===3?[183.274,7.362,253.477]:[u,b-2.062,t],.196,.012)
 }
 post(p,290.46,.683,241.97,.19,1.346,0xb1aba2)
 post(p,266.63,.942,241.79,.097,1.863,0xddd7cc)
 for(let i=0;i<7;i++){
  const at=t=>[265.98-.57*t,7.874+1.45*Math.sin(t*1.57),241.8+3.41*t]
  beam(p,at(i/7),at((i+1)/7),.041,0xaaa69d)
 }
 box(p,265.39,9.33,245.25,.326,.179,.691,iron)
 box(p,265.39,9.243,245.25,.292,.048,.611,white,'lamp')
 luminaire(p,265.39,9.01,245.25)
 // Concrete edging shields the street-side vaults.
 box(p,294.054,.214,259.19,6.453,.386,.198,0xc2b4a1,'cement')
 box(p,294.77,.549,259.877,1.993,.883,.878,0xa4a6a0)
 box(p,294.77,1.021,259.877,2.051,.107,.896,0xbabcb1)
 for(let x of [292.36,293.251]){
  box(p,x,.453,259.897,.801,.726,.832,0x657341)
  box(p,x,.837,259.897,.846,.092,.866,0xa4aa75)
  for(let j=0;j<8;j++)box(p,x,.21+.072*j,259.471,.761,.028,.061,0x8c956c)
 }
 for(let x of [298.21,287.7]){
  const y=x>295?4.971:5.236,z=256.34+(x-301.83)*.04
  const at=t=>[x+.273*Math.cos(t),y+.301*Math.sin(t),z]
  for(let i=0;i<24;i++)beam(p,at(i*pi/12),at((i+1)*pi/12),.012,iron)
 }
 box(p,301.84,2.09,256.192,.302,.412,.046,0xbebcae)
 decal(p,301.84,2.09,256.165,.289,.398,'Ⓟ','#efece1','#ac2829',pi)
 beam(p,[301.751,2.181,256.159],[301.929,1.999,256.159],.012,0xac2829)
 box(p,301.84,3.452,256.197,.379,.511,.041,0xc1beb3)
 for(let y of [3.59,3.523,3.371,3.312])box(p,301.84,y,256.172,.241,.022,.009,0x736e69)
 beam(p,[301.84,5.839,256.32],[300.85,.016,260.827],.021,iron)
 beam(p,[301.314,2.843,258.647],[300.85,.016,260.827],.038,0xe4b343)
 const before=seed
 seed=302261
 onSite(p,301.97,260.89,(x,s)=>tree(x,s,8.63,3.199,0x57652e,24,.8))
 seed=before
}
