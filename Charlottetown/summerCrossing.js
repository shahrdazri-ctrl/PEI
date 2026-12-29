// Street View source: Stop sign in front of Gospel Hall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=-dVr4qlN49n0ayZVlrs92Q&heading=251.73&pitch=-3.49&fov=25.87
// The two arms of Summer have different widths and meet Upper Prince
// out of line. All the points here use the Upper Prince axes. See
// qa/summer_crossing.py for the local fit of the poles and ironwork.
// The orchard side rises to the blue house. Sample the same
// surface for the white fence, buried edge of the path and porch.
// Concrete at the sidewalk, fresh paving, a rise to the globe,
// then a flatter section alongside the green door and the kitchen.
function princeDriveHeight(z){
 return .092+.083*softstep(3.761,5.012,z)+.437*softstep(4.68,9.047,z)+.132*softstep(8.614,15.265,z)
}
function summerVerge(x,z){
 const u=softstep(-132.569,-133.438,x),w=softstep(3.811,4.971+.94*softstep(-139.42,-145.61,x),z)
 const slope=.351+.204*softstep(-133.104,-136.823,x)+.201*softstep(4.18,10.79,z)+.112*softstep(12.63,21.17,z)
 const root=.246*(1-softstep(.19,1.671,Math.hypot(x+134.635,z-4.911)))
 const blend=softstep(-147.592,-146.233,x)
 const driveEdge=princeDriveHeight(z)-.024
 const lawn=.012+u*w*(slope+root+.019*Math.cos(x*4+.218)*Math.sin(z*2.23))
 // Guide the shoulder away from the widened mouth. The curved
 // brick courses have to finish flush with the asphalt.
 const taper=softstep(3.774,5.112,z)
 const margin=softstep(-148.492+.892*taper,-147.792+.892*taper,x)
 const grass=driveEdge+(lawn-driveEdge)*blend*margin
 const toward=softstep(24.198,26.61,z)*softstep(-139.85,-138.73,x)
 const drive=Math.max(.015,summerDriveLevel(x)-.027)
 return grass+(drive-grass)*toward
}
{
 const p=upperPrince,save=seed
 seed=139451
 const zinc=0xa5aca8,edge=0x767e78,dark=0x484e4c
 // The wood leans southwest. The foot and the pin on the crossarm
 // are distinct targets in the photographs from all three approaches.
 const foot=v(-123.84,.016,-5.79),top=v(-124.44,10.608,-6.53)
 const line=top.clone().sub(foot),at=y=>foot.clone().addScaledVector(line,(y-foot.y)/line.y)
 const incline=v(0,1,0),direction=line.clone().normalize()
 function taper(h,y,a,b,c,m='plain'){
  const u=at(y)
  const post=part(p,new T.CylinderGeometry(a,b,h,15),u.x,u.y,u.z,1,1,1,c,m)
  post.quaternion.setFromUnitVectors(incline,direction)
 }
 taper(line.length()+.026,(foot.y+top.y)*.5,.095,.153,0x967c66,'barkpole')
 recordParcel(p,-123.883,-5.843,.31,.32,false,2)
 for(let y of [5.804,5.903,7.116,7.415,7.636,7.798,8.164,8.963,9.207]){
  const a=.163-.0056*y
  taper(.036,y,a,a,0x59605c)
 }
 taper(.124,3.184,.143,.143,0xcac5ad)
 const arm=group(-124.494,9.095,-6.445,-.043,p)
 box(arm,0,0,0,.113,.14,2.362,0x887362,'wood').rotation.x=-.059
 for(let s of [-1,1]){
  const z=s*1.091
  beam(arm,[.113,-.501,0],[0,.055*s,z*.687],.015,edge)
  post(arm,0,.138+s*.062,z,.021,.18,iron)
  for(let i=0;i<3;i++)post(arm,0,.176+i*.031+s*.062,z,.053-i*.004,.025,0x514d42)
 }
 // Carry each span to its own attachment. The two streets used to
 // finish on separate upright poles, one in the travelled lane.
 function lead(y,u,end,sag,r=.015){
  const q=at(y)
  beam(p,q.toArray(),[q.x+u,y,q.z],.029,dark)
  serviceLine(p,[q.x+u,y,q.z],end,sag,r)
 }
 for(let [x,z,h] of [[-149.461,-5.496,10.582],[-94.006,-6.548,10.349]]){
  const side=Math.sign(x+124.2)
  lead(5.841,.147*side,[x,h+(side>0?-5.033:-4.379),z],side>0?.378:.652,.025)
  lead(7.664,.133*side,[x,h-(side>0?2.779:3.042),z],.516)
  lead(7.817,.133*side,[x,h-(side>0?2.601:2.889),z],.542)
  lead(8.161,.133*side,[x,h-(side>0?2.455:2.53),z],.411)
  serviceLine(p,[-124.546,9.399,-5.353],[x,h+(side>0?-1.051:-1.185),z+(side>0?.337:0)],.403,.011)
 }
 lead(5.88,-.117,[-124.103,6.479,-43.029],.56,.026)
 lead(7.53,-.117,[-124.103,6.908,-43.029],.592,.015)
 serviceLine(p,[-124.452,9.273,-7.535],[-124.103,9.771,-43.029],.638,.014)
 lead(5.892,.091,[-121.421,6.72,6.672],.412,.022)
 lead(7.643,.111,[-121.421,7.076,6.672],.408,.014)
 // Bent lamp arm and the short diagonal brace. The shade pitches
 // down slightly at the rounded end. Connect to the night lights.
 const arc=[[-124.24,7.238,-6.155],[-124.25,7.446,-6.026],[-124.26,7.601,-5.856],[-124.27,7.713,-5.562],[-124.286,7.761,-5.254],[-124.306,7.781,-4.381]]
 for(let j=1;j<arc.length;j++)beam(p,arc[j-1],arc[j],.035,zinc)
 beam(p,[-124.179,7.08,-6.163],arc[3],.018,edge)
 const lamp=group(-124.312,7.748,-4.185,-.032,p)
 lamp.rotation.x=.037
 box(lamp,0,0,-.041,.309,.089,.371,edge)
 for(let s of [-1,1]){
  part(lamp,new T.CylinderGeometry(.126,.158,.092,14),0,0,s*.18-.039,1,1,1,zinc)
  post(lamp,0,-.054,s*.153-.043,.125,.026,0xe9e8da,'lamp')
 }
 box(lamp,0,-.059,-.043,.249,.025,.308,0xf2f1e5,'lamp')
 post(lamp,0,.075,-.152,.043,.053,dark)
 luminaire(p,-124.31,7.604,-4.161,false)

 function blade(q,y,rot,name,w){
  const g=group(0,y,0,rot,q)
  box(g,0,0,0,w,.205,.026,0x23483d)
  for(let side of [0,pi])sign(g,0,0,.014*Math.cos(side),w-.009,.193,'#1a604d',(c,t)=>{
   t('RUE',.101,.113,.08,.154,'#ccdcd6')
   t(name,w*.496,.1,.152,w-.402,'#eff4ed')
   t('ST',w-.113,.11,.086,.129,'#d3e6db')
  },side)
 }
 function stop(x,z,y,angle,street=false,wooden=false){
  const q=group(x,0,z,angle,p)
  if(!wooden){
   const head=y+(street?.83:.316)
   box(q,0,head*.5,0,.058,head,.028,zinc)
   for(let s of [-1,1])box(q,s*.032,head*.5,-.012,.012,head,.024,edge)
   recordParcel(q,0,0,.068,.048,false,2)
   // Perforations are cut in the two visible webs below the signs.
   for(let i=.225;i<y-.828;i+=.052)post(q,0,i,.015,.008,.005,dark).rotation.x=pi/2
   if(street){
    blade(q,y+.551,0,'UPPER PRINCE',1.524)
    blade(q,y+.775,pi*.5,'SUMMER',1.197)
   }
  }
  for(let [r,d,c] of [[.414,.017,0x969b9a],[.407,.029,white],[.385,.035,0xa12120]])
   part(q,new T.CylinderGeometry(r,r,.009,8,1,false,pi/8),0,y,d,1,1,1,c).rotation.x=pi/2
  sign(q,0,y,.041,.649,.327,'#a12120',(g,t)=>t('STOP',.325,.17,.307,.638,'#f7f4ed'))
  box(q,0,y-.603,.023,.38,.393,.024,0xb8bcb8)
  sign(q,0,y-.603,.037,.371,.383,'#ecebe3',(g,t)=>{
   const c='#8d2724'
   g.strokeStyle=street?c:'#b9b9b4';g.lineWidth=.011
   g.beginPath();g.roundRect(.013,.014,.344,.355,.034);g.stroke()
   if(street){
    t('ALL WAYS',.186,.112,.077,.305,c)
    t('TOUS SENS',.186,.278,.076,.308,c)
    g.fillStyle=c;g.fillRect(.044,.19,.282,.007)
   }else{
    t('4',.186,.082,.124,.141,c)
    t('WAY',.186,.19,.093,.233,c)
    t('STOP',.186,.29,.091,.283,c)
   }
  })
  for(let d of [-.298,.299,-.444,-.756])post(q,0,y+d,.042,.012,.009,edge).rotation.x=pi/2
 }
 stop(-123.789,-5.953,2.508,pi*.5+.036,false,true)
 stop(-136.358,3.975,2.6,-pi*.5-.054)
 stop(-132.826,-9.019,2.581,pi-.034,true)
 stop(-126.467,7.817,2.442,.032,true)

 // Three-way wooden waste station, photographed from both the lot
 // and the sidewalk. The gates open toward the lot, the fixed boards
 // face the road. Label order therefore reverses on the opposite side.
 {
  const q=group(-123.233,.027,-6.749,-.026,p)
  const timber=0x948774,postTone=0xae9e84,rim=0x6c6055
  box(q,0,.071,0,1.214,.142,.608,0xa69b88,'wood')
  box(q,0,.151,0,1.145,.03,.558,rim,'wood')
  recordParcel(q,0,0,1.213,.603,false)
  for(let s of [-1,1]){
   for(let d of [-1,1])box(q,.522*s,.592,.235*d,.082,.969,.082,postTone,'wood')
   box(q,.524*s,.454,0,.048,.586,.389,timber,'wood')
   for(let z=-.159;z<.19;z+=.063)box(q,.552*s,.437,z,.014,.54,.059,pick([0x99886e,0x817567,0x877766]),'wood')
   for(let h of [.216,.502,.702,1.044])box(q,.558*s,h,0,.031,.084,.403,timber,'wood')
   box(q,0,1.039,.249*s,1.177,.067,.077,postTone,'wood')
   box(q,0,.764,.241*s,1.126,.025,.069,0xb5b1a7)
   for(let x of [-.165,.165])box(q,x,.902,.224*s,.038,.252,.039,timber,'wood')
  }
  for(let i=-1;i<=1;i++){
   const u=i*.326
   // Square white liners inside the dark mouths. Both sides are open.
   box(q,u,.695,0,.309,.051,.392,0x535551)
   for(let s of [-1,1]){
    box(q,u+s*.147,.744,0,.019,.064,.384,0xe3dfd2)
    box(q,u,.738,s*.187,.305,.06,.02,0xe4e2d9)
    for(let k=-2;k<=2;k++){
     const c=pick([0x9a8977,0x847b6e,0x978673,0x807264])
     box(q,u+k*.063,.445,s*.215,.061,.561,.045,c,'wood')
    }
    for(let h of [.209,.498,.692])box(q,u,h,s*.253,.319,.084,.041,timber,'wood')
    box(q,u,.687,s*.277,.221,.085,.011,0xe5e7d6)
    decal(q,u,.687,s*.284,.209,.076,['Recycle','Compost','Waste'][i+1],'#e1e6da','#326052',s===1?0:pi)
    for(let k of [-1,1])post(q,u+k*.103,.687,s*.287,.005,.006,0x584e3e).rotation.x=pi*.5
   }
   for(let side of [-1,1])box(q,u+side*.131,.204,-.276,.05,.074,.019,0x553f35)
   box(q,u+.115,.489,-.281,.079,.038,.017,0x423d34)
   beam(q,[u+.126,.489,-.303],[u+.176,.489,-.303],.01,0x64564c)
  }
  for(let s of [-1,1])decal(q,s*.576,.695,0,.202,.077,s>0?'Waste':'Recycle','#e1e6da','#326052',s*pi*.5)
  // Sheet roof with a short centre ridge, folded edges and spot label.
  const a=.643,d=.346,h=1.11,r=.312
  box(q,0,h-.021,0,2*a,.042,2*d,0x32343a)
  for(let s of [-1,1]){
   const left=[-a,h,s*d],right=[a,h,s*d],l=[-r,1.356,0],t=[r,1.356,0]
   face(q,s===1?[left,right,t,l]:[right,left,l,t],0x414656)
   const ends=[[s*a,h,-d],[s*a,h,d],[s*r,1.356,0]]
   face(q,s===1?ends.reverse():ends,0x343947)
   for(let j of [-1,1])beam(q,[a*s,h,j*d],[s*r,1.356,0],.008,0x292d38)
  }
  box(q,0,1.357,0,.639,.017,.034,0x393e47)
  box(q,-.516,1.153,-.291,.111,.006,.072,0xdee1de).rotation.x=-.618
 }
 // Slab-free islands within the asphalt. The dark green caps and
 // exposed lower red sections are different lengths on each guard.
 for(let [x,z,top,band] of [[-119.836,-7.302,1.321,.916],[-118.408,-7.284,1.268,.863],[-119.112,-8.158,1.309,.852]]){
  post(p,x,top/2,z,.076,top,0xad332b)
  post(p,x,(top+band)*.5,z,.078,top-band,0x267056)
  post(p,x,top+.004,z,.073,.009,0x414e46)
  post(p,x,.047,z,.098,.027,0x584940)
  for(let j=0;j<7;j++){
   const u=range(0,tau),y=range(.103,top-.043)
   box(p,x+.074*Math.sin(u),y,z+.074*Math.cos(u),.013,range(.009,.03),.008,j<5?0x7a6152:0xb1a68d).rotation.y=u
  }
  recordParcel(p,x,z,.15,.15,false,2)
 }
 {
  const q=group(-119.121,.034,-7.313,-.128,p)
  recordParcel(q,0,0,.425,.403,false,2)
  for(let [y,r,h,c] of [[.051,.154,.098,0x833327],[.243,.128,.316,0xac3a32],[.429,.122,.213,0x9c302c],[.567,.14,.145,0xa3352b],[.64,.172,.04,0x75271f],[.678,.165,.038,0x266955],[.772,.038,.061,0x374d40]])
   post(q,0,y,0,r,h,c)
  part(q,new T.CylinderGeometry(.071,.144,.068,13),0,.724,0,1,1,1,0x407c61)
  for(let i=0;i<8;i++){
   const x=.149*Math.cos(i*pi*.25),z=.149*Math.sin(i*pi*.25)
   post(q,x,.695,z,.011,.028,iron)
   post(q,x,.087,z,.01,.038,0x553d31)
  }
  for(let s of [-1,1]){
   const k=group(0,0,0,s===1?0:pi,q)
   post(k,0,.534,.135,.074,.107,0x8f322b).rotation.x=pi/2
   post(k,0,.534,.193,.073,.056,0x356447).rotation.x=pi/2
   box(k,0,.535,.237,.048,.05,.03,0x40473a)
  }
  post(q,-.102,.373,0,.093,.117,0x8e3029).rotation.z=pi*.5
  post(q,-.173,.373,0,.091,.057,0x496247).rotation.z=pi*.5
 }
 for(let [x,z,d,w] of [[-119.117,-7.401,.531,1.441],[-119.094,-7.972,.359,.506],[-123.716,-5.904,.503,1.154]]){
  for(let i=0;i<13;i++){
   const a=range(-w*.715,w*.715),b=range(-d*.548,d*.548)
   patch(p,x+a,z+b,range(.159,.467),range(.074,.271),pick([0x84744b,0x807451,0x706844]),'mulch',.0365+.00044*i).rotateZ(range(-.8,.8))
  }
  gardenFringe(p,[x-w*.57,z-.071],[x+w*.57,z+.071],d*.42,.157,204,[0x6f7536,0xb0985f,0x6f7431,0x717332],()=>.032)
 }

 // The old chipseal ends at a bowed asphalt cut. There is a short
 // strip of older material between the two walk ramps and the
 // resurfacing, especially around the drain below the white fence.
 function sheet(points,y,c,m='road'){
  face(p,points.map(([x,z])=>[x,y,z]),c,m)
 }
 sheet([[-133.95,2.616],[-133.665,3.823],[-132.466,5.112],[-128.115,4.56],[-125.572,4.17],[-122.189,3.727],[-122.651,2.561]],.03892,0xaaa4a0)
 // Tie the flared corner into the frayed edge on the narrow arm.
 sheet([[-128.186,3.413],[-128.075,9.946],[-127.379,9.818],[-126.89,7.817],[-126.877,6.721],[-126.492,5.555],[-125.891,4.283],[-125.07,3.748]],.03846,0xb0a8a3)
 sheet([[-134.286,-5.318],[-133.374,-4.738],[-125.003,-4.013],[-124.197,-5.345],[-125.442,-6.376],[-132.056,-7.098]],.03882,0xb0a69d)
 sheet([[-124.706,-5.064],[-124.197,-4.304],[-123.01,-4.106],[-123.258,-5.593]],.03731,0x897e66)
 const edgeRow=[[-134.064,2.64],[-133.617,2.635],[-133.396,2.457],[-131.839,2.599],[-130.877,2.534],[-128.283,2.617],[-127.814,2.531],[-126.124,2.663],[-125.557,2.889],[-125.172,3.112],[-124.683,2.659],[-123.629,2.739],[-122.783,2.61]]
 for(let i=1;i<edgeRow.length;i++){
  const [u,t]=edgeRow[i-1],[x,z]=edgeRow[i]
  sheet([[u,1.934],[u,t],[x,z],[x,1.934]],.0404,0x838289)
  ribbon(p,u,t,x,z,.048,0x474347,'plain',.043)
 }
 for(let z of [-.684,-.369,.091]){
  const cut=[[-145.412,z-.195],[-142.72,z-.288],[-134.791,z-.108],[-133.127,z-.134],[-130.295,z-.207],[-127.011,z-.192],[-121.3,z-.369],[-116.415,z-.503]]
  for(let j=1;j<cut.length;j++)ribbon(p,...cut[j-1],...cut[j],range(.021,.076),pick([0x5a595b,0x625f61,0x68666b]),'road',.04152+.00014*j)
 }
 // Flush concrete between the two sidewalks. Retain asphalt under
 // the aprons so that a car can still enter the lot across the seams.
 function panel(pts,c=0xd9d1c3){
  face(p,pts,c,'cement')
  for(let i=0;i<pts.length;i++){
   const a=pts[i],b=pts[(i+1)%pts.length]
   face(p,[a,b,[b[0],.014,b[2]],[a[0],.014,a[2]]],0xb1aba2,'cement')
  }
 }
 panel([[-125.136,.054,-4.589],[-124.656,.113,-5.028],[-124.284,.089,-5.414],[-124.284,.045,-4.404]])
 panel([[-125.139,.054,-4.596],[-125.801,.107,-5.016],[-124.668,.126,-5.034]])
 panel([[-134.011,.047,2.69],[-133.948,.088,3.8],[-133.716,.082,3.78],[-133.628,.051,2.695]])
 panel([[-124.672,.047,2.684],[-124.111,.074,3.565],[-122.676,.089,3.817],[-122.676,.046,2.684]])
 panel([[-132.455,.047,-5.217],[-132.38,.084,-6.019],[-132.252,.061,-5.908],[-132.241,.047,-5.341]])
 // Worn white edge and stop bars. The west stop is much fainter,
 // particularly the middle section worn through by the right tyres.
 function paint(a,b,c,d,w,worn=false){
  const len=Math.hypot(c-a,d-b),q=group(a,.052,b,Math.atan2(b-d,c-a),p)
  const n=Math.ceil(len/.111)
  for(let i=0;i<n;i++){
   const k=len/n,x=(i+.5)*k
   const f=worn&&x>.62&&x<1.663
   if(!f||r()>.46)patch(q,x,0,k+.001,w*range(f?.24:.88,1),f?0xbbb6aa:pick([0xeee9df,0xe4dfd6,0xd6d3c9]),'plain',.002)
   for(let j=0;j<4;j++){
    const v=(j%2?1:-1)*range(.3,.511)*w
    patch(q,x+range(-.042,.042),v,range(.013,.054),range(.017,.051),pick([0x928982,0xada699,0xded9cb]),'plain',.0029+.00023*j)
   }
  }
 }
 paint(-132.984,3.696,-125.857,4.046,.133)
 paint(-129.549,7.812,-127.019,7.938,.388)
 paint(-132.178,-9.876,-129.636,-10.153,.362,true)
 paint(-132.658,-6.287,-131.566,-6.233,.089,true)
 paint(-126.598,-6.056,-125.437,-6.021,.083,true)
 // Rings sit nearly flush. The street centre has a different cover
 // from the slotted inlets on either side and the lid in concrete.
 function ironwork(x,z,radius,y,slots=false,mark=false){
  const q=group(x,y,z,.066,p)
  function disk(r,h,c){part(q,new T.CylinderGeometry(r,r,.008,32),0,h,0,1,1,1,c)}
  disk(radius+.026,0,0x534b44)
  disk(radius,.004,slots?0xab8264:0x928a7e)
  disk(radius-.033,.007,slots?0x292829:0x615d5a)
  const r=radius-.043
  if(slots){
   for(let i=-7;i<=7;i++){
    const z=i*r*.129
    box(q,0,.014,z,Math.sqrt(r*r-z*z)*2,.006,.019,0x9d795c)
   }
   for(let x of [-.08,.084])box(q,x,.014,0,.024,.006,r*1.873,0x916f55)
  }else{
   disk(r-.023,.01,0x857f78)
   for(let i=-5;i<=5;i++){
    const x=i*r*.157
    box(q,x,.017,0,.016,.006,Math.sqrt(.715*r*r-x*x)*2,0x716c67)
   }
   if(mark)for(let a of [-.2,.437])box(q,0,.021,0,r*2,.004,.069,0xc68c64).rotation.y=a
  }
 }
 ironwork(-129.695,-.286,.302,.046)
 ironwork(-131.98,2.381,.329,.047,false,true)
 ironwork(-124.834,2.227,.326,.046,true)
 ironwork(-133.655,-5.028,.314,.046,true)
 ironwork(-124.935,-14.938,.281,.114)
 for(let i=0;i<15;i++){
  const u=range(-134.711,-133.647)
  patch(p,u,-5.778+.14*Math.cos(11*u),range(.044,.134),range(.039,.157),0xd58a66,'plain',.128+.00005*i)
 }

 // Broad root flare beside the two faces of the white picket fence.
 // Use the same bank surface to support the posts, grass and feet.
 const verge=summerVerge
 gardenSurface(p,-147.642,-132.39,3.773,26.696,(x,z)=>[verge(x,z)],.168)
 gardenFringe(p,[-133.364,4.095],[-133.278,26.341],.257,.204,3684,[0x61722c,0x908039,0x566526,0x768039,0xa88d52],verge)
 gardenFringe(p,[-136.358,4.172],[-133.641,4.317],.213,.276,869,[0x88954b,0xb7a26a,0x737c45,0x727735],verge)
 for(let i=0;i<83;i++){
  const x=range(-138.84,-132.538),z=range(4.113,11.66),a=range(-pi,pi)
  const b=group(x,verge(x,z)+.014,z,a,p)
  for(let j of [-1,0,1])box(b,j*.017,.007,-Math.abs(j)*.006,.028,.005,.049,pick([0xb29654,0x97874d,0xcc9f41,0x996e41,0x827342])).rotation.y=.58*j
 }
 const tx=-134.641,tz=4.902
 // The split starts only a short way above the bank. A second
 // fork leans over the street while the bare stem rises between
 // the wires. Keep the gap between the two low leaders open.
 function maple(){
  const [x,z]=axis(p,tx,tz),b=trunk(x,z),base=verge(tx,tz)
  const at=(u,y,t)=>p.localToWorld(v(tx+u,y,tz+t))
  const prior=treeSeed(x,z)
  const wood=(pts,r,n=9)=>b.woodPath(pts.map(q=>at(...q)),r,n)
  for(let i=0;i<8;i++){
   const a=2.4*i,d=range(.672,1.166),ux=Math.cos(a),uz=Math.sin(a)
   const pt=(s,h)=>at(s*ux,verge(tx+s*ux,tz+s*uz)+h,s*uz)
   b.woodPath([at(0,base+.552,0),pt(.268,.144),pt(d*.653,.024),pt(d,-.065)],[.147,.116,.065,.036],8)
  }
  wood([[0,base-.16,0],[0,base+.072,0],[.01,1.016,-.014],[.039,1.578,-.026],[.034,1.881,-.055]],[.478,.435,.387,.334,.274],14)
  wood([[.033,1.33,-.05],[-.11,1.832,-.176],[-.126,2.521,-.217],[-.214,3.479,-.281],[-.451,4.711,-.32],[-.498,6.022,-.395],[-1.375,7.365,-.628],[-1.596,9.91,-.822]],[.252,.24,.232,.222,.211,.184,.139,.073],11)
  wood([[.032,1.32,.072],[.099,1.996,.179],[.168,3.11,.298],[.132,4.452,.481],[.057,5.765,.653],[.116,8.312,.896],[.583,10.567,1.616],[.619,13.642,1.808]],[.286,.269,.25,.227,.185,.151,.108,.044],12)
  wood([[.037,1.382,-.084],[.196,2.413,-.091],[.241,3.296,-.176],[.577,4.941,-.327],[1.036,6.056,-.792],[1.337,7.03,-1.126],[2.431,8.581,-1.047]],[.22,.232,.208,.189,.166,.14,.086],12)
  // Deep crease at the foot of the split.
  wood([[.327,.782,-.139],[.351,1.116,-.169],[.325,1.523,-.248],[.333,1.901,-.168]],[.052,.057,.032,.006])
  function branch(start,elbow,end,rad,col,level){
   const tip=at(...end),mid=at(...elbow)
   const fore=mid.clone().lerp(tip,.44)
   fore.y+=.153
   b.woodPath([at(...start),mid,fore,tip],[rad,rad*.781,rad*.496,.021],8)
   for(let i=0;i<9;i++){
    const a=i*2.4+level,len=range(.71,1.845)
    const base=mid.clone().lerp(tip,(i+.25)/9)
    const q=base.clone().add(v(len*Math.sin(a),range(-.5,1.817),len*Math.cos(a)))
    const bend=base.clone().lerp(q,.64)
    bend.y+=range(-.32,.26)
    b.woodPath([base,bend,q],[rad*.458,.033,.009],5)
    const w=range(.81,1.674)
    sprays.push([q.x,q.y,q.z,w*.946,w*.839,w*.972,col])
    for(let j=0;j<9;j++){
     const phase=2.39*j+a,d=range(.58,1.211)*w
     const leaf=q.clone().add(v(Math.sin(phase)*d,w*range(-.857,.958),Math.cos(phase)*d))
     pushFrond(q.clone().lerp(bend,.233),leaf,w*range(.92,1.719),col,range(.84,1.744)+.027*(q.y-7),0,range(-1.57,1.57))
    }
   }
  }
  branch([.168,3.11,.298],[.821,4.675,1.444],[1.013,5.288,3.609],.15,0x465928,.713)
  branch([.132,4.452,.481],[-1.236,5.431,1.012],[-3.234,5.809,1.393],.147,0x3f6022,1.442)
  branch([.577,4.941,-.327],[2.117,5.716,-.483],[4.284,6.33,-.325],.156,0x486227,.591)
  branch([-.451,4.711,-.32],[-1.22,5.612,-2.088],[-2.783,6.941,-3.213],.149,0x506c2a,2.693)
  branch([1.036,6.056,-.792],[1.461,6.702,-2.769],[1.926,7.441,-4.522],.11,0x526a22,3.76)
  branch([1.337,7.03,-1.126],[2.611,8.464,-.99],[4.286,9.883,-.204],.122,0x536525,1.373)
  branch([.116,8.312,.896],[1.374,9.123,2.124],[2.553,10.804,3.929],.11,0x63702c,2.971)
  branch([-.498,6.022,-.395],[-2.498,8.266,.238],[-3.22,10.124,.768],.096,0x495f23,3.41)
  branch([-1.375,7.365,-.628],[-1.783,10.26,-.964],[-1.202,12.603,-1.484],.116,0x5c7426,2.524)
  branch([.583,10.567,1.616],[.618,12.261,1.671],[.693,13.756,1.443],.086,0x61752c,1.551)
  b.place()
  seed=prior
 }
 maple()
 recordParcel(p,tx,tz,.791,.732,false,2)
 const railCol=0xd8d8c9
 function fence(a,b,pieces,spacing=.146,gate=false){
  const [x,z,h]=a,[u,w,t]=b,dist=Math.hypot(u-x,w-z)
  const q=group(x,0,z,Math.atan2(z-w,u-x),p)
  const crown=f=>h+(t-h)*f-(gate?.011:.065)*Math.sin(f*pi)
  const ground=f=>verge(x+(u-x)*f,z+(w-z)*f)
  const n=pieces||Math.round(dist/spacing)
  for(let i=0;i<n;i++){
   const f=(i+.5)/n,y=crown(f)+range(-.011,.012),g=ground(f)+range(.018,.058)
   const color=new T.Color(railCol).multiplyScalar(range(.878,1.064)).getHex()
   const board=box(q,f*dist,(y+g)*.5,0,gate?.089:.067,y-g,.024,color,'wood')
   board.rotation.z=range(-.022,.022)
   board.rotation.x=.026*Math.cos(f*8)+range(-.021,.018)
  }
  for(let i=0;i<4;i++){
   const l=i*.25,r=l+.25
   for(let row of [0,1]){
    const h=f=>row?crown(f)-.19:ground(f)+.119
    const d=h(r)-h(l)
    box(q,(l+r)*dist*.5,(h(l)+h(r))*.5,.04,Math.hypot(dist/4,d)+.007,.078,.038,0xcac9bc,'wood').rotation.z=Math.atan2(d,dist/4)
   }
  }
  recordParcel(q,dist*.5,.019,dist,.068,false)
 }
 const caps=[[-133.403,4.078,1.181],[-133.455,7.468,1.282],[-133.325,11.046,1.368],
  [-133.473,14.105,1.303],[-133.461,17.467,1.402],[-133.496,18.634,1.414],
  [-133.486,21.392,1.432],[-133.478,24.76,1.419],[-133.449,26.393,1.389]]
 function cap([x,z,y],size=.113){
  const ground=verge(x,z),col=0xe5e5d9
  box(p,x,(ground+y)*.5,z,size,y-ground+.025,size,col,'wood')
  box(p,x,y+.014,z,size+.011,.024,size+.012,0xcecec1,'wood')
  box(p,x,y+.035,z,size+.005,.02,size+.005,0xf4f0dc)
 }
 caps.forEach((a,i)=>{
  cap(a)
  if(i)fence(caps[i-1],a,0,i===5?.114:.143,i===5)
 })
 const mid=[-135.825,12.074,1.665],end=[-138.14,11.953,1.945]
 cap(mid,.167);cap(end)
 fence([-133.372,12.088,1.236],mid,15)
 fence(mid,end,15)
 // The diagonal brace is visible through the spaces between boards.
 beam(p,[-133.556,.824,17.523],[-133.556,1.228,18.541],.032,railCol)
 for(let z of [17.527,18.589])for(let y of [.847,1.205]){
  box(p,-133.411,y,z,.037,.061,.122,dark)
  post(p,-133.383,y,z,.016,.051,iron).rotation.z=pi*.5
 }
 // Curved rim, closed lid and the short elbow returning from the eave.
 {
  const q=group(-137.961,verge(-137.961,9.472),9.472,0,p)
  recordParcel(q,0,0,.457,.465,false)
  part(q,new T.CylinderGeometry(.261,.222,.763,18),0,.386,0,1,1,1,0x747575)
  part(q,new T.CylinderGeometry(.23,.261,.093,18),0,.812,0,1,1,1,0x797b7a)
  post(q,0,.869,0,.249,.035,0x444644)
  post(q,0,.891,0,.227,.017,0x292b2a)
  const inlet=3.619-q.position.y
  box(q,-.097,(inlet+.961)*.5,-.013,.086,inlet-.961,.089,0xe0e0db)
  beam(q,[-.097,.961,-.013],[.025,.895,.011],.049,0xc7c9c3)
  beam(q,[-.097,inlet,-.013],[.006,inlet+.18,.035],.047,0xdcded8)
  for(let y of [1.071,1.934,2.788])box(q,-.097,y,-.013,.105,.026,.106,0xa7aaa8)
 }
 walkLot(p,-147.723,-132.712,3.233,13.164)
 walkLot(p,-138.5,-132.712,12.941,26.781)
 walkLot(p,-126.394,-119.138,-35.641,-4.612)
 seed=save
}
