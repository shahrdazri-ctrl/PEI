// Street View source: Heat pump above three dials (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=327.5&pitch=0&fov=50.62
// Outdoor unit above the meters. Its face sits half a metre out
// from the siding. The white line cover drops past all three meters,
// turns twice below them and rises alongside the display window.
{
 const unit=group(-3.481,3.596,.349,0,q)
 const enamel=0xd2d3cd,putty=0xa4a5a0,steel=0x555759
 box(unit,0,0,0,.812,.684,.307,enamel)
 box(unit,0,.339,.001,.833,.026,.326,0xdedfd7)
 box(unit,0,-.339,.002,.822,.021,.318,putty)
 box(unit,.323,.111,.109,.143,.266,.093,0xcaccc8)
 // Condenser fins and the white ladder around the left end.
 box(unit,-.411,0,0,.019,.631,.29,0x29333b)
 for(let i=-5;i<=5;i++)box(unit,-.424,.054*i,0,.021,.013,.278,slate)
 for(let z of [-.145,.004,.141])box(unit,-.433,.002,z,.023,.639,.025,putty)
 for(let i=-2;i<=2;i++)box(unit,.412,.032+i*.046,0,.013,.016,.216,slate)
 const fan=group(-.113,.004,.166,0,unit)
 function disc(z,r,len,col){
  part(fan,new T.CylinderGeometry(r,r,len,34),0,0,z,1,1,1,col).rotation.x=pi/2
 }
 disc(0,.254,.029,putty)
 disc(.016,.242,.017,0x20282c)
 for(let i=0;i<5;i++){
  const blade=group(0,0,.029,0,fan)
  blade.rotation.z=i*tau/5+.11
  part(blade,new T.SphereGeometry(1,10,5),.108,.018,0,.128,.081,.01,0x343b3e).rotation.z=-.498
 }
 disc(.038,.063,.012,steel)
 for(let i=-1;i<=1;i+=2){
  box(fan,.256*i,0,.04,.016,.523,.013,putty)
  box(fan,0,.255*i,.04,.521,.015,.021,putty)
  for(let j of [-1,1])post(fan,.239*i,.241*j,.058,.008,.015,iron).rotation.x=pi/2
 }
 for(let i=-15;i<=15;i++)box(fan,0,i*.016,.051,.503,.0038,.006,0xbdbfb7)
 for(let i=-5;i<=5;i++)box(fan,i*.046,0,.056,.008,.505,.009,aluminium)
 box(unit,.26,.089,.156,.118,.022,.007,iron)
 box(unit,.269,.089,.161,.071,.006,.005,gutter)
 box(unit,.24,.035,.157,.092,.038,.007,pearl)
 face(unit,[[.203,.206,.159],[.287,.206,.159],[.203,.131,.159]],0x5eb1d1)
 face(unit,[[.203,.186,.161],[.242,.186,.161],[.203,.156,.161]],0x28486e)
 for(let i of [-1,1]){
  const g=group(.286*i,0,-.351,0,unit)
  box(g,0,-.452,.061,.037,.319,.03,0xa5957b)
  box(g,0,-.372,.302,.061,.036,.517,0x968672)
  box(g,0,-.349,.368,.104,.026,.202,iron)
  beam(g,[0,-.589,.06],[0,-.377,.462],.016,0x917856)
  for(let y of [-.569,-.439])post(g,0,y,.085,.013,.017,zinc).rotation.x=pi/2
  box(g,0,-.343,.487,.057,.039,.027,0x40607c)
 }
 const loop=[[-3.368,3.192,.239],[-3.371,3.039,.128],[-3.363,1.041,.126],
  [-3.347,.988,.126],[-3.31,.972,.126],[-3.035,.972,.128],[-2.993,.981,.128],
  [-2.972,1.016,.128],[-2.971,3.156,.121],[-2.95,3.235,.12],[-2.913,3.296,.12],
  [-2.859,3.335,.12],[-2.79,3.349,.12],[-2.517,3.349,.121]]
 for(let j=2;j<loop.length;j++){
  beam(q,loop[j-1],loop[j],.046,pearl)
  if(j!==2&&j!==8)part(q,new T.SphereGeometry(.046,9,6),...loop[j],1,1,1,pearl)
 }
 for(let i of [-1,1])beam(q,[-3.373+i*.023,3.051,.126],[-3.338+i*.021,3.219,.195],.017,i===1?iron:zinc)
 for(let [x,y] of [[-3.366,3.032],[-3.366,1.809],[-2.971,2.103],[-2.971,1.224]])post(q,x,y,.126,.05,.029,gutter)
 box(q,-2.525,3.349,.118,.032,.101,.103,white)
 box(q,-3.115,2.847,.083,.126,.16,.104,slate)
 box(q,-3.115,2.847,.139,.114,.165,.035,zinc)
 post(q,-3.106,1.889,.067,.016,1.764,zinc)
 const link=[[-3.152,2.774,.122],[-3.152,2.647,.126],[-3.167,2.593,.122],[-3.198,2.547,.126],[-3.253,2.539,.126],[-3.289,2.564,.133],[-3.31,2.608,.146],[-3.29,2.74,.157],[-3.205,2.939,.196],[-3.188,3.231,.276]]
 for(let i=1;i<link.length;i++)beam(q,link[i-1],link[i],.01,iron)
}
