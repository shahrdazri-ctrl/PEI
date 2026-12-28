// Street View source: Two-tone work truck on Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=VcxUfsJoYIP6bivPkWDIig&heading=10&pitch=-16&fov=71.11
// The single cab in front of the bank of mailboxes has a long bed,
// gridded headache rack and a bright metal chest behind the cab.
{
 const q=group(380.114,.036,242.551,pi/2-.038,euston)
 const metal=0xa5a6a4,chrome=0xc7ced2,blue=0x254880,cream=0xd2d4d1,tire=0x1c1a1a,dark=0x2c2e31,seal=0x1f2229
 const {panel,cord}=bodyPanels(q)
 parkCustom(q,'Blue and white single cab',1.996,5.812,1.947,blue)
 builtVehicles.at(-1).subject='Two-tone work truck on Kent'
 box(q,0,.538,0,1.469,.292,5.491,dark)
 box(q,0,.838,1.285,1.768,.51,2.835,blue)
 box(q,0,.801,-1.384,1.937,.118,2.638,blue)
 box(q,0,.993,-.142,1.945,.476,.154,blue)
 box(q,0,1.502,-.082,1.765,.619,.08,blue)
 box(q,0,1.539,-.129,1.459,.434,.025,0x283341,'glass')
 for(let j=-2;j<=2;j++)box(q,.377*j,1.538,-.144,.019,.432,.024,seal)
 panel(12,4,(u,t)=>[(u-.5)*1.834,1.832+.073*Math.sin(pi*u)+.023*Math.sin(pi*t),-.114+1.197*t],blue,'sheet',true)
 panel(10,3,(u,t)=>[(u-.5)*(1.817-.13*t),1.241+.612*t,1.488-.427*t+.059*Math.sin(pi*u)],0x213248,'glass')
 panel(16,6,(u,t)=>[(u-.5)*1.968,1.246-.035*t+.041*Math.sin(pi*u)+.034*Math.sin(pi*t),1.421+t*1.327],blue,'sheet',true)
 for(let s of [-1,1]){
  for(let z of [-1.674,1.676]){
   const w=group(.874*s,.408,z,0,q)
   for(let [x,r,b,c] of [[0,.401,.278,tire],[.136,.349,.032,0x262428],[.149,.234,.032,iron],
    [.166,.211,.031,0x19191b],[.19,.108,.065,0x363337],[.226,.069,.034,dark]])
    part(w,tireGeo,s*x,0,0,r,b,r,c).rotation.z=pi/2
   for(let j=0;j<8;j++)post(w,.19*s,.135*Math.cos(j*pi/4),.135*Math.sin(j*pi/4),.017,.023,0x706c67).rotation.z=pi/2
   box(w,0,.369,-.468,.313,.647,.044,dark)
  }
  for(let [a,b,z] of [[-2.793,-.187,-1.674],[-.136,2.768,1.676]]){
   // Wheel openings follow the tyre rather than relying on a painted arch.
   const hem=u=>.529+.376*Math.sqrt(Math.max(0,1-((u-z)/.509)**2))
   const point=(u,t)=>[s*(.979+.021*Math.sin(pi*t)),hem(u)+(1.109-hem(u))*t,u]
   panel(60,4,(u,t)=>point(a+u*(b-a),t),cream,'sheet',s>0)
   cord(u=>point(a+(b-a)*u,0),58,.025,blue)
   box(q,.949*s,1.171,(a+b)/2,.098,.144,b-a,blue)
   for(let [l,r] of [[a,z-.508],[z+.508,b]]){
    box(q,s*.926,.498,(l+r)/2,.141,.132,r-l,blue)
    box(q,s*.998,.603,(l+r)/2,.024,.054,r-l,dark)
   }
  }
  box(q,.951*s,1.102,-1.461,.036,.047,2.462,chrome)
  box(q,.891*s,1.542,.028,.102,.668,.211,blue)
  panel(3,3,(u,t)=>[s*(.943-.079*t),1.231+t*.601,.094+u*(1.382-.449*t)],0x37455a,'glass',s>0)
  beam(q,[s*.941,1.204,1.488],[s*.866,1.851,1.046],.052,blue)
  beam(q,[s*.927,1.807,-.056],[s*.887,1.825,1.063],.052,blue)
  beam(q,[s*.952,1.233,1.069],[s*.912,1.783,1.057],.019,dark)
  for(let z of [-.037,1.522])box(q,s*1.006,.888,z,.008,.677,.013,dark)
  box(q,s*1.007,1.048,.165,.041,.054,.152,chrome)
  box(q,s*1.012,.972,1.716,.018,.062,.194,iron)
  for(let y of [.916,1.298])beam(q,[s*.998,y,1.269],[s*1.184,1.294,1.206],.016,chrome)
  box(q,s*1.171,1.362,1.205,.159,.214,.071,chrome)
  box(q,s*1.171,1.362,1.164,.126,.183,.011,0x475160,'glass')
  box(q,s*.722,1.009,2.801,.394,.197,.051,0xb3bdc4,'lamp')
  box(q,s*.901,1.011,2.812,.155,.193,.056,0xd37631)
  post(q,s*.337,.838,2.896,.066,.043,0xe2ba49,'lamp').rotation.x=pi/2
  for(let j=-3;j<=3;j++)box(q,s*(.683+.035*j),1.011,2.83,.01,.166,.009,0x9198a3)
  for(let y of [.896,1.111])box(q,s*.755,y,2.831,.445,.022,.021,dark)
  post(q,s*.337,.838,2.855,.089,.057,iron).rotation.x=pi/2
  beam(q,[s*.925,1.244,1.503],[s*.837,1.841,1.066],.018,chrome)
  beam(q,[s*.858,1.212,1.503],[s*.817,1.827,1.067],.019,seal)
  beam(q,[s*.926,1.821,.03],[s*.908,1.821,1.062],.019,chrome)
  beam(q,[s*.979,1.212,.122],[s*.984,1.212,1.468],.022,seal)
  const u=s*.378
  beam(q,[u+.209,1.293,1.546],[u-.186,1.353,1.492],.014,seal)
  beam(q,[u+.343,1.321,1.505],[u-.281,1.365,1.48],.013,seal)
  box(q,s*.915,1.009,-2.793,.125,.337,.082,0x942a27)
  box(q,s*.731,1.538,-.134,.072,.862,.063,dark)
 }
 box(q,0,.974,2.738,1.898,.412,.105,chrome)
 box(q,0,.994,2.806,1.084,.317,.053,seal)
 for(let j=-1;j<2;j++)box(q,0,.991+j*.123,2.842,1.132,.026,.032,chrome)
 box(q,0,1.005,2.864,.175,.073,.026,blue)
 for(let y of [.633,.735])box(q,0,y,2.804,2.005,.097,.188,y>.7?chrome:dark)
 box(q,0,.941,-2.738,1.861,.576,.126,blue)
 box(q,0,.965,-2.805,1.811,.339,.016,cream)
 box(q,0,.946,-2.822,1.802,.129,.021,0x952821)
 box(q,0,.587,-2.782,1.964,.144,.222,chrome)
 // Mesh partition, folded lid, tools and pair of red cylinders.
 for(let i=-12;i<=12;i++)box(q,i*.059,1.637,-.129,.009,.481,.019,dark)
 for(let j=0;j<9;j++)box(q,0,1.426+j*.055,-.146,1.486,.013,.018,dark)
 box(q,0,1.89,-.145,1.534,.065,.052,seal)
 box(q,0,1.123,-.584,1.582,.554,.647,metal,'sheet')
 box(q,0,1.346,-.584,1.889,.078,.68,0x8d8986,'sheet')
 for(let j=0;j<7;j++)box(q,0,1.037+j*.04,-.912,1.562,.013,.009,0x707174)
 for(let s of [-1,1]){
  box(q,s*.959,1.251,-1.461,.093,.027,2.552,metal)
  box(q,s*.903,1.284,-.581,.069,.078,.634,metal)
  box(q,s*.348,1.003,-1.194,.291,.067,.439,iron)
  box(q,s*.446,1.157,-1.095,.043,.339,.337,seal)
 }
 for(let s of [-1,1])box(q,.508*s,1.223,-.929,.16,.089,.028,dark)
 for(let x of [-.357,.401]){
  post(q,x,1.173,-1.162,.091,.451,0xa5261c)
  post(q,x,1.423,-1.162,.036,.081,metal)
  box(q,x,1.479,-1.177,.063,.039,.18,iron)
  for(let y of [1.081,1.313])post(q,x,y,-1.162,.096,.031,seal)
 }
}
