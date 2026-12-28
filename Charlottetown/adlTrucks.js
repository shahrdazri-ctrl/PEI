// Street View source: Pale blue milk tanker (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=319&pitch=1&fov=26.54
// The trucks share a wheel construction but have different nose profiles,
// glazing, mirror brackets and bodies. Local +Z is the front bumper.
{
 const tyre=0x212029,steel=0x90969e,trim=0x555664,chrome=0xc4c9d0,glass=0x24394f
 function tractor(x,z,angle,tanker){
  const len=tanker?9.687:19.981,c=tanker?0x9cbbea:0xe2e4e4
  const centre=group(x-Math.sin(angle)*len/2,.815,z-Math.cos(angle)*len/2,angle,p)
  parkCustom(centre,tanker?'Dairy tanker':'Refrigerated semi',2.511,len,tanker?3.672:4.021,c)
  builtVehicles.at(-1).subject=tanker?'Pale blue milk tanker':'ADL refrigerated trailer'
  const a=group(0,0,len/2,0,centre)
  const width=tanker?.612:.734,slope=tanker?.176:.319
  box(a,0,.797,-3.583,1.542,.363,6.393,trim)
  box(a,0,1.53,-2.532,2.156,1.414,1.637,c)
  // Tapered bonnet, windshield rake, dark side windows and a sun visor.
  box(a,0,1.123,-1.008,1.216,.798,1.552,c)
  face(a,[[-width,1.565,-.232],[width,1.565,-.232],[1.027,1.85,-1.729],[-1.027,1.85,-1.729]],c)
  box(a,0,2.167,-1.675-slope*.5,2.096,.766,.108,glass,'glass').rotation.x=-slope
  box(a,0,2.174,-1.61-slope*.5,.038,.77,.037,trim).rotation.x=-slope
  box(a,0,2.593,-2.586,2.197,.163,1.552,c)
  box(a,0,2.507,-1.752,2.186,.062,.327,chrome)
  box(a,0,2.192,-3.24,2.127,.871,.172,c)
  for(let i=-2;i<=2;i++)box(a,i*.402,2.683,-1.966,.127,.061,.109,0xe2a34d)
  box(a,0,.556,-.127,2.48,.324,.222,steel)
  box(a,0,.591,-.007,.377,.14,.026,tyre)
  box(a,0,1.141,-.171,width*2+.044,.919,.146,chrome)
  box(a,0,1.151,-.083,width*2-.045,.831,.036,trim)
  if(tanker){
   for(let j=-9;j<=9;j++)box(a,j*.058,1.152,-.062,.019,.795,.021,steel)
   box(a,0,1.157,-.042,.048,.821,.035,chrome)
  }else{
   for(let j=0;j<7;j++)box(a,0,.786+j*.121,-.062,1.384,.041,.042,steel)
  }
  box(a,0,1.586,-.048,.142,.101,.043,tanker?0x912734:tyre)
  function wheel(s,z){
   const hub=group(1.048*s,.529,z,0,a)
   for(let [x,r,l,col] of [[0,.521,.348,tyre],[.176,.343,.04,steel],[.2,.27,.031,trim],[.222,.188,.062,chrome]])
    post(hub,x*s,0,0,r,l,col).rotation.z=pi/2
   for(let i=0;i<8;i++)post(hub,.263*s,.133*Math.cos(i*pi/4),.133*Math.sin(i*pi/4),.024,.035,trim).rotation.z=pi/2
  }
  for(let s of [-1,1]){
   for(let z of tanker?[-1.091,-6.618,-7.986]:[-1.041,-4.917,-6.273,-17.203,-18.617])wheel(s,z)
   face(a,[[s*width,1.57,-.234],[s*1.028,1.856,-1.721],[s*1.027,1.093,-1.721],[s*width,.836,-.234]],c)
   box(a,s*.922,1.133,-1.141,.657,.208,1.356,c)
   box(a,s*.937,.91,-.374,.612,.43,.388,c)
   box(a,s*.951,.936,-.165,.475,.163,.068,0xf0efdc)
   box(a,s*1.148,.954,-.121,.087,.099,.017,0xe69542)
   box(a,s*1.068,2.158,-2.536,.073,.716,1.198,glass,'glass')
   box(a,s*1.058,2.158,-3.177,.112,.761,.129,c)
   beam(a,[s*1.054,1.811,-1.693],[s*1.019,2.52,-1.701-slope],.068,c)
   for(let y of [1.851,2.228])beam(a,[s*1.048,y,-2.018],[s*1.358,y,-1.964],.028,trim)
   box(a,s*1.375,2.044,-1.951,.128,.462,.195,steel)
   box(a,s*1.094,1.687,-2.928,.064,.071,.199,trim)
   for(let y of [.493,.751])box(a,s*.996,y,-2.621,.465,.087,1.155,steel)
   post(a,s*.963,.771,-3.745,.324,1.118,steel).rotation.x=pi/2
   for(let z of [-3.421,-4.167])post(a,s*.963,.771,z,.33,.084,trim).rotation.x=pi/2
   if(!tanker)box(a,s*1.089,1.322,-2.57,.025,.171,1.549,0x263d72).rotation.x=.16
  }
  if(tanker){
   const t=group(0,2.223,-6.442,0,a)
   const barrel=(z,r,l,col)=>part(t,new T.CylinderGeometry(1,1,1,48),0,0,z,r,l,r,col,'sheet').rotation.x=pi/2
   barrel(0,1.196,5.839,0x9f292e)
   for(let s of [-1,1]){
    part(t,new T.SphereGeometry(1,36,20),0,0,s*2.894,1.196,1.196,.292,chrome,'sheet')
    for(let z of [2.766,1.196,.988])barrel(z*s,1.209,.076,steel)
    box(t,s*1.118,-1.071,0,.274,.123,5.732,steel)
    beam(t,[s*1.255,-.511,-2.861],[s*1.255,-.511,2.862],.029,chrome)
    for(let i=0;i<7;i++)post(t,s*1.231,-.797,-2.815+i*.94,.021,.579,steel)
   }
   post(t,0,1.211,.65,.338,.218,steel)
   post(t,0,1.327,.65,.393,.06,chrome)
   for(let z of [.873,1.343])post(t,1.225,.025,z,.031,2.218,chrome)
   for(let j=0;j<8;j++)beam(t,[1.228,-.962+j*.282,.854],[1.228,-.962+j*.282,1.364],.021,chrome)
   sign(t,1.206,.073,-.324,1.42,1.19,'rgba(0,0,0,0)',(g,txt)=>{
    g.fillStyle='#3461ab';g.beginPath();g.ellipse(.71,.592,.691,.556,-.23,0,tau);g.fill()
    txt('ADL',.71,.598,.452,1.17,'#f9faff','italic bold')
   },pi/2)
  }else{
   box(a,0,2.699,-11.991,2.483,2.516,15.946,0xd3d6db,'sheet')
   box(a,0,3.132,-3.711,1.928,1.591,.692,lip)
   box(a,0,3.363,-3.35,1.723,.817,.064,trim)
   for(let j=0;j<8;j++)box(a,0,3.01+j*.098,-3.301,1.672,.039,.053,steel)
   for(let s of [-1,1]){
    for(let y of [1.474,3.967])box(a,s*1.235,y,-11.981,.073,.092,15.963,zinc)
    for(let z of [-4.097,-19.875])box(a,s*1.238,2.731,z,.069,2.491,.125,lip)
    for(let j=0;j<13;j++)box(a,s*1.272,1.572,-4.497-j*1.204,.021,.049,.416,0x963139)
    box(a,s*.911,.917,-8.114,.135,1.226,.124,steel)
   }
   sign(a,1.25,2.738,-11.232,12.743,2.287,'rgba(0,0,0,0)',(g,txt)=>{
    g.fillStyle='#a72533';g.beginPath();g.ellipse(5.77,.787,1.36,.569,0,0,tau);g.fill()
    txt('ADL',5.77,.799,.878,2.217,'#f9f7f4','italic bold')
    txt('ALL THINGS GOODNESS',5.77,1.758,.382,9.12,'#212c4a')
    g.fillStyle="#7c879d";g.beginPath();g.moveTo(10.58,2.12);g.lineTo(11.81,.109);g.lineTo(12.73,.109);g.lineTo(12.73,2.12);g.fill()
    g.fillStyle="#623530";g.beginPath();g.ellipse(12.05,1.329,.591,.386,.55,0,tau);g.fill()
   },pi/2)
  }
 }
 tractor(240.887,65.425,.015,true)
 tractor(248.183,61.666,-.019,false)
}
