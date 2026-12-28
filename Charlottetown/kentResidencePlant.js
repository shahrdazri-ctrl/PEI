// Street View source: Utility housings below the service yard (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=173.5&pitch=-3.5&fov=29.91
// Three post bases and the top of the green louvres place the plant
// below the edge of the service lane. Keep the grass between the two
// housings open. Heights follow the local terrace beside the gate.
{
 const p=euston,save=seed
 seed=413270
 for(let [x,z,h] of [[413.056,268.407,.745],[413.095,270.35,.914],[413.022,272.744,.898]]){
  const q=group(x,0,z,0,p)
  post(q,0,h*.5,0,.099,h,0xe3d7ad,'cement')
  for(let [y,r,d,c] of [[.063,.105,.126,0x978c67],[h-.01,.102,.022,0xbab18a],[h+.005,.087,.015,0xddd6ab]])
   post(q,0,y,0,r,d,c,'cement')
  for(let i=0;i<21;i++){
   const a=range(0,tau),u=.1*Math.cos(a),v=.1*Math.sin(a)
   beam(q,[u,0,v],[1.18*u,range(.043,.105),1.18*v],.006,pick([0x84804b,0x5f722d]))
  }
  recordParcel(q,0,0,.199,.199,false,2)
 }
 // The long side of each box is parallel to the bars of the gate.
 const green=group(411.977,0,269.701,pi/2+.015,p)
 box(green,0,.074,0,1.362,.142,.896,0x9c9482,'cement')
 box(green,0,.196,0,1.115,.147,.709,0x3d453d,'sheet')
 box(green,0,.562,0,1.256,.617,.744,0x697b51,'sheet')
 box(green,0,.889,0,1.308,.054,.794,0xb0b693,'sheet')
 for(let s of [-1,1]){
  const grille=group(0,.566,s*.372,s<0?pi:0,green)
  box(grille,0,0,0,1.152,.462,.017,0x354336)
  for(let j=0;j<7;j++)box(grille,0,.067*j-.193,.029,1.165,.052,.059,0x87926b,'sheet').rotation.x=-.39
  for(let k=-2;k<=2;k++)box(grille,k*.29,0,.048,.021,.536,.033,0x707652)
  for(let j=0;j<6;j++)box(green,s*.638,.348+j*.069,0,.042,.041,.617,0x8a9373,'sheet')
  for(let x of [-.53,.53])post(grille,x,.263,.038,.012,.019,iron).rotation.x=pi/2
 }
 recordParcel(green,0,0,1.326,.844,false,2)
 const low=group(412.024,0,271.347,pi/2+.017,p)
 box(low,0,.051,0,1.477,.096,.924,0xaca392,'cement')
 box(low,0,.355,0,1.32,.504,.76,0xaaa496,'sheet')
 for(let s of [-1,1]){
  box(low,0,.369,.387*s,1.233,.396,.024,0x878679,'sheet')
  for(let x of [-.628,0,.628])box(low,x,.368,s*.399,.021,.453,.032,0xbab9ac)
  box(low,0,.614,s*.208,1.402,.043,.428,0xb9bbb1,'sheet').rotation.x=s*.101
  box(low,s*.662,.373,0,.024,.435,.697,0x706f65,'sheet')
 }
 recordParcel(low,0,0,1.417,.859,false,2)
 // The hedge stops at the short ends of the housings, leaving both
 // covers exposed from the east. Taller flower heads reach the fence.
 for(let [x,z,w,l,h] of [[412.19,265.978,1.811,1.909,1.177],[412.376,267.295,1.587,1.866,1.415],
  [411.371,267.828,1.099,1.217,1.056],[411.827,273.121,1.852,1.612,1.223],
  [411.784,274.218,1.921,1.513,1.296],[411.734,275.476,1.774,1.636,1.282],
  [411.79,276.629,1.687,1.547,1.118],[411.694,277.773,1.799,1.546,1.16],[411.893,278.906,1.636,1.591,1.132]]){
  clippedShrub(p,x,.027,z,w,h*.944,l,0x817c43,.844)
  // Pink tips cluster on the upper surface in the view past the lamp.
  const heads=[],colour=[]
  for(let i=0;i<125;i++){
   const a=i*2.39996,b=range(.165,1.55),k=.506*Math.cos(b)**.844
   const X=x+w*k*Math.cos(a),Y=.041+h*(.474+.49*Math.sin(b)**.844),Z=z+l*k*Math.sin(a)
   const tone=new T.Color(pick([0xbc846a,0xbe745e,0xce8376,0x9c6c4e,0xd39078]))
   for(let j=0;j<4;j++){
    const angle=a+j*pi/2,r=range(.022,.046),u=r*Math.sin(angle),v=r*Math.cos(angle)
    heads.push(X-u,Y,Z-v,X+u,Y,Z+v,X+v,Y+r*1.61,Z-u)
    for(let f of [.68,.851,1.271])colour.push(tone.r*f,tone.g*f,tone.b*f)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(heads,3))
  geo.setAttribute('fields',new T.Float32BufferAttribute(colour,3))
  geo.computeVertexNormals()
  part(p,geo,0,0,0,1,1,1,0xffffff,'tuft')
  gardenFringe(p,[x-.611,z-.502],[x+.619,z+.607],.357,h*.917,71,[0x6a662e,0x995545,0x986343])
 }
 seed=save
}
