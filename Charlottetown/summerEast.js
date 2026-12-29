// Street View source: PaleGreenEnd (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ef614Yz-tFFwgs68eCt6uA&heading=110&pitch=0&fov=100
// The long face of 139 Upper Prince, with a smaller sunroom behind
// the white sedan. The gable on the right is the wall seen on Summer.
// The survey is in the Upper Prince frame. Keep the two street faces
// on one datum and fit the rising garden to the step.
{
 const q=group(-140.08,0,-19.642,.012,upperPrince)
 const c=0xc6d1c2,sh=0x5b6645,tile=0xd59679,cream=0xe9e7d9,shadow=0xb1b1a6
 const tar=0x634738,dark=0x313436,glazing=0x3c4b50,net=0x514f4b
 const end=group(5.73,0,-3.66,pi/2,q),back=group(0,0,-7.32,pi,q)
 const sun=group(-7.091,0,0,0,q)
 seed=1390735
 function shell(g,w,d,h,base){
  box(g,0,(base-.12)/2,-d/2,w,base+.12,d,0x936853,'brick')
  box(g,0,(base+h)/2,-d/2,w+.023,h-base,d+.028,c,'cedar')
  for(let s of [-1,1])for(let z of [-d,0])box(g,s*w*.5,(base+h)*.5,z,.086,h-base,.087,c,'wood')
  shade(g,0,-d*.5,w+3,d+3)
 }
 shell(q,11.46,7.32,6.009,.583)
 // The fascia returns under the two horizontal gutters. Run cedar
 // courses up to the rake on both ends, including behind the fanlight.
 function endRoof(g,w,d,y,h){
  const t=Math.atan2(h,w*.5),over=.285
  const limit=w*.5+over
  const len=limit/Math.cos(t)
  for(let s of [-1,1]){
   face(g,[[0,y+h,s<0?-d:0],[-w*.5,y,s<0?-d:0],[w*.5,y,s<0?-d:0]],c,'cedar')
   const m=group(s*limit*.5,y+h-len*.5*Math.sin(t),-d*.5,0,g)
   m.rotation.z=-s*t
   box(m,0,.023,0,len+.079,.124,d+.71,tile,'roof')
   for(let a of [-1,1]){
    box(m,0,-.077,a*(d*.5+.161),len+.034,.085,.356,cream)
    box(m,0,-.066,a*(d*.5+.338),len+.089,.186,.092,white,'wood')
    box(m,0,.043,a*(d*.5+.378),len+.089,.043,.034,cream)
    for(let j=1;j<len/.284;j++)box(m,j*.284-len*.5,-.122,a*(d*.5+.155),.009,.008,.291,0xd3d3cb)
   }
   const e=y-over*Math.tan(t)
   box(g,s*(limit-.081),e-.065,-d*.5,.38,.153,d+.738,cream)
   box(g,s*(limit-.218),e-.212,-d*.5,.182,.173,d+.124,cream)
   box(g,s*(limit+.106),e-.037,-d*.5,.118,.114,d+.77,white)
   box(g,s*(limit+.149),e+.025,-d*.5,.078,.045,d+.78,cream)
   for(let z of [.207,-d-.207])box(g,s*(limit-.223),e-.155,z,.542,.12,.331,white)
  }
  beam(g,[0,y+h+.061,.353],[0,y+h+.061,-d-.352],.047,tile)
 }
 endRoof(end,7.32,11.46,6.248,2.622)
 // Bring each course to the triangular panel rather than leaving a
 // slit above the timber wall at the edge of the eaves.
 for(let g of [end,group(-5.73,0,-3.66,-pi/2,q)])
  box(g,0,6.126,-.077,7.324,.277,.2,c,'cedar')
 for(let g of [q,back]){
  box(g,0,5.924,.094,11.485,.256,.177,cream)
  for(let x of [-5.554,5.554]){
   box(g,x,3.183,.097,.078,5.606,.061,c)
   beam(g,[x,5.888,.102],[x,6.025,.408],.045,cream)
   for(let y of [1.215,3.669,5.628])box(g,x,y,.105,.103,.036,.079,0x95a299)
  }
 }
 for(let s of [-1,1]){
  beam(end,[s*3.757,.486,-.176],[s*3.802,.513,.055],.047,white)
  beam(end,[s*3.802,.513,.055],[s*3.802,.414,.276],.051,white)
  beam(end,[s*3.802,.414,.276],[s*3.802,.135,.996],.046,white)
 }
 // Stacked layers keep the black stops behind the painted beads.
 function lights(g,x,b,z,w,h,n,m,col=glazing,trim=white,material='glass'){
  box(g,x,b+h*.5,z,w,h,.042,dark)
  box(g,x,b+h*.5,z+.024,w-.048,h-.044,.014,col,material)
  for(let i=0;i<=n;i++){
   const f=i===0||i===n
   box(g,x+(w-.032)*(i/n-.5),b+h*.5,z+.037,f?.038:.017,h,f?.052:.022,trim)
  }
  for(let i=0;i<=m;i++){
   const f=i===0||i===m
   box(g,x,b+.017+(h-.034)*i/m,z+.04,w,f?.038:.018,f?.052:.022,trim)
  }
 }
 function shutter(g,x,b,h,w){
  const n=Math.max(5,Math.round(w/.075))
  box(g,x,b+h*.5,.069,w,h,.075,0x354030,'wood')
  for(let i=0;i<n;i++)
   box(g,x+(i+.5-n*.5)*w/n,b+h*.5,.108,w/n-.006,h-.005,.031,i%2?sh:0x505c43,'wood')
  for(let y of [.167,.825])box(g,x,b+h*y,.139,w+.004,.047,.044,0x45523a,'wood')
  for(let [u,y] of [[0,.645],[-.187,.558],[.187,.558]]){
   post(g,x+w*u,b+y*h,.133,.016,.03,0x293027).rotation.x=pi/2
  }
 }
 function sash(g,x,b,w,h,n,cols,rows,lower,wing){
  box(g,x,b+h*.5,.061,w,h,.093,white,'wood')
  const a=(w-.113)/n
  for(let i=0;i<n;i++){
   const u=x+(i+.5-n*.5)*a,mid=b+h*(rows===1?.683:rows===2?.54:.491)
   if(lower==='full')lights(g,u,b+.079,.091,a-.014,h-.153,cols,rows)
   else{
    lights(g,u,b+.088,.088,a-.021,mid-b-.072,1,1,lower==='net'?net:0x465259,cream,'glass')
    lights(g,u,mid,.095,a-.021,b+h-mid-.059,cols,rows,lower==='net'?0x293138:0x4b5b63)
    box(g,u,mid+.009,.164,a-.012,.044,.068,cream)
   }
  }
  box(g,x,b+.019,.098,w+.108,.064,.223,cream)
  box(g,x,b+h-.019,.107,w+.046,.069,.165,cream)
  if(wing)for(let s of [-1,1])shutter(g,x+s*(w+wing+.023)*.5,b+.035,h-.062,wing)
 }
 for(let x of [-3.437,3.48]){
  sash(q,x,4.231,1.384,1.32,1,4,1,'net',.604)
  sash(q,x,1.552,1.354,1.556,1,4,2,'net',.619)
 }
 sash(q,.056,4.646,.975,.896,1,3,1,'net',.441)
 for(let x of [-1.806,1.304])sash(end,x,4.251,1.076,1.328,1,1,2,'clear',.493)
 sash(end,-1.408,2.175,2.298,1.096,2,3,3,'full',.491)
 sash(end,1.968,1.851,1.046,1.325,1,3,3,'full',.476)
 // A shallow half ellipse. Divide the moulding into paired inner and
 // outer curves so the stone key sits over the centre of the arch.
 function fan(g,x,b,z,a,r,spokes,color=glazing,trim=white){
  const edge=(j,d)=>[x-(a+d)*Math.cos(pi*j/24),b+(r+d)*Math.sin(pi*j/24),z]
  const arc=Array.from({length:25},(_,j)=>edge(j,0))
  face(g,arc,color,'glass')
  for(let j=0;j<24;j++){
   face(g,[edge(j,0),edge(j,.079),edge(j+1,.079),edge(j+1,0)],trim)
   const lip=t=>{let [u,y]=edge(t,.068);return [u,y,z+.026]}
   beam(g,lip(j),lip(j+1),.022,trim)
  }
  box(g,x,b,z+.024,2*a+.174,.061,.117,cream)
  for(let i=1;i<spokes;i++){
   const [u,y]=edge(i*24/spokes,0)
   beam(g,[x,b,z+.019],[u,y,z+.019],.012,white)
  }
  box(g,x,b+r+.067,z+.041,.073,.174,.106,white)
 }
 function attic(g){
  fan(g,.004,6.784,.076,.61,.611,4,0x526171)
  box(g,.004,6.751,.094,1.402,.064,.172,cream)
 }
 attic(end)
 attic(group(-5.731,0,-3.66,-pi/2,q))
 // Shallow basement light well. The masonry curb partly buries the
 // lower glass when seen looking downhill towards the intersection.
 box(end,-1.384,.255,.044,1.269,.511,.059,0x332c26)
 lights(end,-1.384,.058,.076,1.146,.441,2,1,0x1f2428,shadow)
 recordParcel(end,-1.384,.344,1.425,.595,false)
 box(end,-1.384,.116,.31,1.372,.077,.556,0x493e38)
 box(end,-1.384,.163,.59,1.45,.219,.066,0x8d8b81,'cement')
 for(let s of [-1,1])box(end,-1.384+s*.693,.173,.321,.064,.271,.539,0x9f9b91,'cement')
 post(end,-2.933,.576,.109,.03,.741,0x3a3432)
 post(end,-2.933,.927,.109,.039,.064,0x564d47)
 post(end,-3.077,.378,.267,.021,.476,0x5b5551)
 // Two stacks. The paired black caps are offset in depth, so the
 // nearer cap masks the other one in several of the frontal views.
 for(let [x,y,z,w,d] of [[-5.898,9.869,-3.55,.422,.793],[4.118,9.306,-4.406,.48,.453]]){
  const b=x<0?5.491:7.93
  box(q,x,(b+y)*.5,z,w,y-b,d,0xab624d,'brick')
  for(let t of [0,.081])box(q,x,y-t,z,w+.067,.048,d+.068,0x9b5b49)
  box(q,x,y+.064,z,w+.031,.102,d+.026,0xb4aba1,'cement')
  if(x<0){
   box(q,x,5.92,z,w+.159,.11,d+.189,0x77645a)
   for(let v of [-.20,.2]){
    post(q,x,y+.34,z+v,.119,.574,iron)
    for(let i=0;i<6;i++)post(q,x,y+.204+.065*i,z+v,.134,.024,i===0?0x72675b:0x444449)
    post(q,x,y+.661,z+v,.097,.103,0x343438)
   }
  }else{
   post(q,x,y+.14,z,.119,.11,iron)
   beam(q,[x+.153,y-.15,z],[x+.18,y+.404,z],.014,dark)
   beam(q,[x+.18,y+.404,z],[x+.406,y+.569,z],.012,iron)
  }
 }
 // The dormer front has two diagonal returns. The back of its
 // shallow hipped roof dies into the main slope just below the ridge.
 {
  const bay=group(.056,0,.059,.004,q)
  const border=[[-1.587,-.527],[-.66,0],[.674,0],[1.562,-.527]]
  const base=6.341,top=8.122
  const peak=[0,8.928,-1.492],a=[-1.65,top,-2.967],b=[1.65,top,-2.967]
  for(let i=1;i<border.length;i++){
   const [x,z]=border[i-1],[u,v]=border[i]
   const width=Math.hypot(u-x,v-z),middle=i===2
   const g=group((x+u)*.5,0,(z+v)*.5,-Math.atan2(v-z,u-x),bay)
   const bottom=middle?base:base+.084
   box(g,0,(bottom+top)*.5,-.103,width+.03,top-bottom,.185,0xe6e6dc,'cedar')
   for(let side of [-1,1])box(g,side*(width-.069)/2,7.369,.027,.091,1.56,.099,white)
   sash(g,0,6.618,width-.172,1.453,1,middle?3:2,1,'clear')
   box(g,0,7.112,.177,width-.354,.023,.016,white)
   for(let k=0;k<(middle?2:1);k++)
    box(g,(k-.5*(middle?1:0))*(width-.364)/3,7.117,.169,.02,.828,.037,white)
   for(let h of [6.606,8.071,8.167])box(g,0,h,.078,width+.084,.088,.192,cream)
   const pt=j=>[border[j][0]*1.075,8.206,border[j][1]+.103]
   face(bay,[pt(i-1),pt(i),peak],tile,'roof')
   beam(bay,pt(i-1),peak,.022,0xc68267)
   if(i===3)beam(bay,pt(i),peak,.022,0xc68267)
  }
  for(let s of [-1,1]){
   const x=s*1.579
   box(bay,x,7.36,-1.693,.047,1.598,2.368,0xe6e5dd,'cedar')
   box(bay,x,8.096,-1.693,.159,.159,2.485,white)
   face(bay,[[x*1.076,8.206,-.429],[x*1.076,8.206,-2.917],peak],tile,'roof')
  }
  face(bay,[peak,a,b],tile,'roof')
 }
 // The single-storey glass room ends just short of the rear wall.
 // Only one station sees the depth of the two arches on the drive.
 shell(sun,2.843,5.628,3.452,.58)
 const along=group(-1.432,0,-2.814,-pi/2,sun)
 endRoof(along,5.628,2.863,3.645,2.275)
 box(along,0,3.528,-.059,5.63,.237,.16,c,'cedar')
 box(along,0,4.372,.049,.217,1.201,.071,cream)
 for(let i=0;i<11;i++)
  box(along,0,3.912+.094*i,.096,.143,.071,.016,0x98a09b)
 for(let x of [-1.34,1.392]){
  fan(along,x,2.646,.084,.788,.418,1)
  lights(along,x,1.018,.071,1.575,1.613,4,3,0x4e5d60)
  for(let s of [-1,1])box(along,x+.795*s,1.807,.106,.092,1.755,.081,white)
  for(let i=-1;i<2;i++){
   const h=.421*Math.sqrt(1-i*i*.25)
   box(along,x+.393*i,2.643+h*.5,.114,.026,h,.022,white)
  }
  box(along,x,.981,.11,1.729,.073,.158,cream)
 }
 function gardenLight(g,rear=false){
  fan(g,0,2.54,.079,.84,.495,1,glazing)
  for(let s of [-1,1]){
   const screen=rear?s<0:s>0
   const u=s*.426,trim=screen?0x3a473c:white
   box(g,u,1.546,.059,.875,2.094,.072,trim)
   lights(g,u,.877,.082,.781,1.656,3,6,0x3e4a50)
   for(let i=1;i<=2;i++){
    const x=s*i*.258,h=.486*Math.sqrt(1-(x/.839)**2)
    box(g,x,2.536+h*.5,.127,.023,h,.037,white)
   }
   box(g,s*.886,1.573,.101,.103,2.133,.128,white)
   if(screen){
    const col=0x303d35
    box(g,u,1.621,.162,.782,1.781,.025,0x232e2c,'glass')
    for(let q of [-1,1])for(let n of [-.12,.12])
     box(g,u+n,1.632+q*.422,.177,.019,.711,.011,0x29322f)
    for(let y of [1.221,1.983,2.241])box(g,u,y,.177,.749,.017,.011,0x313933)
    const top=x=>2.536+.485*Math.sqrt(1-(x/.839)**2)
    for(let j=0;j<13;j++){
     const a=.82*j/13,b=.82*(j+1)/13
     face(g,[[s*a,2.535,.165],[s*b,2.535,.165],[s*b,top(b),.165],[s*a,top(a),.165]],0x27302f,'glass')
    }
    for(let x of [.033,.791])box(g,s*x,1.629,.19,.089,1.938,.065,col)
    for(let y of [.754,1.635,2.546])box(g,u,y,.19,.836,.094,.066,col)
    box(g,u,.821,.19,.826,.141,.074,col)
    box(g,s*.068,1.573,.247,.039,.149,.033,0x867959)
   }
  }
  box(g,0,2.567,.172,.078,.913,.106,cream)
  box(g,0,.622,.202,1.88,.117,.397,shadow,'cement')
 }
 gardenLight(sun)
 gardenLight(group(0,0,-5.628,pi,sun),true)
 box(sun,-1.182,1.875,.101,.072,2.987,.069,0xb0bbac)
 beam(sun,[-1.182,3.273,.099],[-1.182,3.392,.376],.051,white)
 // The entrance projects ahead of the two lower sashes. A simple
 // solid behind the glazing keeps its actual footprint in the grid.
 const porch=group(.067,0,1.478,0,q)
 box(porch,0,1.916,-.719,3.369,2.851,1.502,c,'cedar')
 face(porch,[[-1.741,3.319,.033],[1.741,3.319,.033],[0,4.372,.033]],c,'cedar')
 for(let s of [-1,1]){
  const roof=group(s*.974,3.852,-.758,0,porch)
  roof.rotation.z=-s*Math.atan2(1.182,1.958)
  box(roof,0,.057,0,2.367,.119,1.994,tile,'roof')
  box(roof,0,-.067,.987,2.377,.135,.152,white)
  box(roof,0,.035,1.054,2.401,.078,.074,cream)
  box(porch,s*1.722,3.266,.115,.515,.131,.259,white)
  box(porch,s*1.908,3.231,-.764,.107,.119,1.993,cream)
  const x=1.642*s
  box(porch,x,2.037,.108,.074,2.428,.079,cream)
  box(porch,x,2.04,.168,.054,2.437,.083,c)
  beam(porch,[x,3.121,.145],[s*1.883,3.255,.093],.039,white)
 }
 // Three-by-four central light between narrower two-by-four leaves.
 const entry=group(0,0,.093,0,porch)
 box(entry,0,1.782,.012,1.986,2.154,.094,white)
 fan(entry,0,2.844,.111,.918,.396,6,0x342e28)
 for(let s of [-1,1]){
  lights(entry,s*.683,1.391,.098,.391,1.425,2,4,0x352f29)
  box(entry,s*.673,1.092,.075,.352,.467,.054,0xe0e0d6)
  for(let x of [.454,.937])box(entry,x*s,1.785,.103,.097,2.129,.103,white)
 }
 box(entry,0,1.79,.11,.803,1.981,.074,sh,'wood')
 lights(entry,0,1.378,.154,.576,1.248,3,4,0x3e3831)
 for(let x of [-.217,-.072,.072,.217])box(entry,x,1.093,.143,.132,.419,.029,0x45523c,'wood')
 box(entry,0,.787,.179,.843,.075,.198,0xb2a995)
 for(let y of [1.632,1.797]){
  post(entry,-.354,y,.173,.036,.043,0xa58243).rotation.x=pi*.5
  if(y<1.7)post(entry,-.354,y,.214,.031,.052,0xbd9b56).rotation.x=pi*.5
 }
 for(let [i,n] of [...'139'].entries())decal(entry,-.947,2.512-i*.135,.163,.092,.146,n,'rgba(0,0,0,0)','#342f29')
 box(entry,-1.246,1.907,.136,.368,.357,.172,0x77643d)
 box(entry,-1.246,1.896,.21,.293,.263,.053,0x9b814e)
 box(entry,-1.246,2.098,.15,.394,.086,.201,0x5f5339).rotation.x=.241
 function lantern(g,x,y,z){
  box(g,x,y,z,.12,.163,.056,iron)
  beam(g,[x,y+.046,z],[x,y+.173,z+.157],.014,iron)
  beam(g,[x,y+.173,z+.157],[x,y+.101,z+.213],.014,iron)
  const k=group(x,y,z+.213,0,g)
  post(k,0,-.003,0,.073,.167,0xf1e1c3,'lamp')
  part(k,new T.ConeGeometry(.139,.107,6),0,.119,0,1,1,1,iron)
  for(let s of [-1,1])for(let u of [-1,1])beam(k,[.044*s,-.092,.042*u],[.078*s,.064,.057*u],.009,iron)
  post(k,0,-.109,0,.085,.042,iron)
  post(k,0,-.137,0,.033,.061,iron)
 }
 lantern(entry,.01,3.404,.035)
 // Two treads with staggered decking boards and a projecting nosing.
 box(porch,0,.399,.467,2.968,.621,1.079,0x75685a,'wood')
 for(let j=0;j<9;j++)box(porch,0,.729,.027+.114*j,3.024,.082,.108,0xb9ad98,'wood')
 box(porch,0,.625,1.121,2.937,.119,.263,0x978977,'wood')
 box(porch,0,.598,1.073,2.915,.101,.193,0x776a5c,'wood')
 box(porch,0,.534,1.309,2.517,.062,.206,0xad9f8c,'wood')
 recordParcel(porch,0,-.719,3.369,1.498)
 {
  const [X,Z]=axis(porch,0,0),m=porch.matrixWorld.elements
  const surface=(x,z)=>[z<1.002?.77:z<1.253?.685:.565]
  banks.push({X,Z,ca:m[0],sa:-m[2],x1:-1.43,x2:1.43,z1:.032,z2:1.412,sample:surface})
 }
 walkLot(p,120.917,141.416,2.876,19.806)
 walkLot(p,114.01,121.073,2.876,4.765)
 walkLot(p,105.111,114.876,2.935,14.033)
 for(let [x,z,r] of [[.581,.613,.107],[.758,.81,.093],[1.036,.721,.09]]){
  for(let i=0;i<10;i++){
   const a=pi*i*.2
   part(porch,new T.SphereGeometry(1,7,5),x+r*.316*Math.cos(a),.769+r*.816,z+r*.316*Math.sin(a),.716*r,.818*r,.714*r,i%3?0xe47f2a:0xd5751e)
  }
  post(porch,x,.776+r*1.685,z,.012,.061,0x695333).rotation.z=.31
 }
 const pot=group(.878,.758,.481,0,porch)
 part(pot,new T.CylinderGeometry(.114,.079,.187,12),0,.094,0,1,1,1,0x78523c)
 post(pot,0,.186,0,.129,.037,0x945d47)
 for(let i=0;i<36;i++){
  const t=i*2.4,d=range(.021,.194),x=Math.sin(t)*d,z=Math.cos(t)*d
  const y=.413-.451*d+range(-.037,.046)
  beam(pot,[.25*x,.182,.25*z],[x,y,z],.004,0x53622a)
  part(pot,new T.IcosahedronGeometry(1,0),x,y,z,.037,.025,.036,pick([0xf7d34e,0xfbebb7,0xe6b533]))
 }
 // Summer Street also reveals the back porch and the box under the
 // service loop. The gate eclipses the lower half of this door.
 for(let x of [-3.102,3.539])sash(back,x,4.283,1.388,1.306,2,2,2,'clear',.49)
 sash(back,.071,4.271,.884,1.271,1,2,2,'clear',.463)
 sash(back,-2.372,2.093,1.323,1.316,1,4,3,'full',.488)
 sash(back,3.541,1.544,1.415,1.558,1,4,2,'clear',.487)
 box(back,.442,3.456,.814,2.721,.134,1.686,cream)
 box(back,.442,3.549,.814,2.796,.093,1.736,0x7d776d,'roof')
 for(let s of [-1,1]){
  box(back,.442+1.326*s,3.49,.807,.076,.188,1.713,white)
  for(let z of [.171,1.428])box(back,.442+1.192*s,1.962,z,.121,2.921,.12,0xe6e3d2,'wood')
 }
 box(back,.442,3.48,1.657,2.77,.182,.078,white)
 box(back,.393,1.805,.099,1.982,2.301,.097,cream)
 box(back,-.071,1.802,.164,.821,2.103,.063,iron)
 lights(back,-.071,1.459,.189,.712,1.32,1,1,0x323939,dark)
 lights(back,.92,1.873,.18,.894,.936,3,3,0x484939)
 box(back,.92,1.443,.168,.909,.777,.067,0xd2cbbc,'wood')
 lantern(back,-.139,3.132,.129)
 box(back,1.315,4.804,.095,.098,2.481,.088,white)
 box(back,.446,.417,.913,2.81,.566,1.753,shadow,'cement')
 box(back,-5.058,3.886,.097,.046,3.374,.047,0x8d9390)
 box(back,-5.111,1.743,.104,.258,.794,.172,shadow)
 box(back,-4.948,2.246,.141,.279,.257,.148,0x81817c)
 post(back,-4.948,2.236,.274,.124,.165,0x616366).rotation.x=pi*.5
 post(back,-4.948,2.236,.384,.097,.069,0xafab92,'glass').rotation.x=pi*.5
 box(back,-4.333,2.026,.084,.09,3.023,.089,white)
 for(let y of [2.393,3.448])box(back,-4.333,y,.091,.12,.071,.114,cream)
 for(let i=0;i<12;i++){
  const t=tau/12,a=j=>[-5.064+.124*Math.sin(t*j),5.532+.102*Math.cos(t*j),.161]
  beam(back,a(i),a(i+1),.013,0x424747)
 }
 beam(back,[-5.064,5.643,.161],[-5.694,5.774,.167],.013,iron)
 // Keep the original pair from Summer at pole 105.041. Both
 // attach to this bracket just below the rake, clear of the roof.
 for(let k=0;k<2;k++){
  const tip=back.localToWorld(v(-5.694,5.774+k*.093,.167))
  const anchor=p.localToWorld(v(105.041,6.458+k*.183,-5.723))
  post(back,-5.694,5.774+k*.093,.167,.032,.048,iron)
  serviceLine(root,anchor.toArray(),tip.toArray(),.519+k*.104,.013)
 }
 beam(back,[-5.694,5.764,.167],[-5.694,5.889,.167],.021,iron)
 // A short slope separates the cedar pickets from the curb. End
 // this bank on the edge of the adjacent white sedan's drive.
 const soil=(x,z)=>{
  const u=softstep(114.811,116.503,x)*(1-softstep(140.786,141.019,x))
  // Continue the slope to the asphalt instead of leaving a trough
  // at the adjoining lawn. Match the three rises beside that drive.
  const v=softstep(3.086,4.831,z)*(1-softstep(20.445,20.913,z))
  const h=.336+.067*softstep(4.796,8.319,z)+.093*softstep(8.31,12.731,z)
  const side=.368+.16*softstep(4.103,5.349,z)-.045*softstep(124.114,125.574,x)*softstep(127.421,126.34,x)
  const a=softstep(127.916,130.058,x),l=softstep(135.013,140.89,x)
  const boundary=softstep(17.174,20.112,z)
  const y=(1-l)*(side*(1-a)+h*a)+l*.124
  const seam=.116+.201*softstep(140.998,138.819,x)+.119*softstep(137.895,134.551,x)
  const well=softstep(.79,.603,Math.abs(x-125.92))*softstep(4.193,4.34,z)*softstep(4.931,4.784,z)
  return .012+(1-well)*u*v*(y+(seam-y)*boundary+.013*Math.cos(2.53*x+z))
 }
 gardenSurface(p,114.811,141.019,3.086,20.913,(x,z)=>[soil(x,z)],.143)
 const f=group(128.2,0,5.101,.0157,p)
 const length=11.084
 for(let u of [.454,1.016])box(f,length*.5,u,.013,length,.074,.06,0xc69864,'wood')
 const tan=[0xdab587,0xd8ad79,0xdebb8e,0xdcb482]
 // The pointed heads are separated from the board by a narrow neck.
 for(let k=0;k<72;k++){
  const u=(k+.5)*length/72,h=1.406+.008*Math.sin(k*1.96),co=tan[(k*7+Math.floor(k*.53))%4]
  box(f,u,(h+.156)*.5,-.031,.091,h-.536,.024,co,'wood')
  box(f,u,h-.153,-.031,.057,.075,.024,co,'wood')
  box(f,u,h-.101,-.031,.092,.064,.024,co,'wood')
  for(let z of [-.043,-.019]){
   face(f,[[u-.046,h-.073,z],[u-.02,h,z],[u+.02,h,z],[u+.046,h-.073,z]],co,'wood')
  }
 }
 for(let j=0;j<=5;j++){
  const x=length*j/5
  box(f,x,.741,.063,.096,1.126,.097,0xc69d70,'wood')
  box(f,x,1.299,.063,.089,.063,.091,0xd7b282,'wood')
  box(f,x,1.334,.063,.054,.02,.056,0xe9c290)
 }
 recordParcel(f,length*.5,0,length,.134,false)
 // Orange stakes with a white tie around the newly planted tree.
 {
  const state=seed
  seed=75443
  const u=135.632,z=9.295,y=soil(u,z)
  const q=group(u,y,z,.087,p)
  post(q,0,.713,0,.024,1.496,0x876145,'wood')
  post(q,0,-.006,0,.466,.081,0x92694a,'mulch')
  gardenFringe(p,[u-.355,z-.198],[u+.336,z-.173],.113,.118,201,[0x808539,0x877933,0x6b6e2d],soil)
  for(let x of [-.164,.164]){
   box(q,x,.768,0,.037,1.559,.038,x<0?0xdcc895:0xb78457,'wood')
   beam(q,[x,1.234,0],[0,1.256,.028],.017,white)
   beam(q,[x,1.234,0],[0,1.268,-.037],.015,white)
  }
  for(let i=0;i<9;i++){
   let a=2.4*i,h=1.096+i*.154,w=range(.206,.549),X=Math.sin(a)*w,Z=Math.cos(a)*w
   const fork=[X*.65,h+.256,Z*.659],tip=[X,h+range(.536,.762),Z]
   beam(q,[0,h-.21,0],fork,.012,0x89684f)
   beam(q,fork,tip,.008,0x977154)
   const r=q.localToWorld(v(...tip))
   spray(r.x,r.y,r.z,.19,.198,.197,pick([0x8c7933,0x9f7739,0x798033]))
  }
  beam(q,[0,1.165,0],[0,2.618,0],.012,0x906345)
  for(let [x,w] of [[139.289,8.16],[139.224,13.079],[139.176,16.714],[138.989,19.961]]){
   const h=soil(x,w)
   onSite(p,x,w,(a,b)=>bush(a,b,.706,.781,0x566125,h))
   clippedShrub(p,x,h-.078,w,1.221,.609,1.143,0x66662a,.767)
   // Branches start on the grade and spread under the skirt. The
   // front edge of the bank is lower than the centre of each plant.
   for(let n=0;n<11;n++){
    const a=2.4*n,u=Math.sin(a),v=Math.cos(a)
    beam(p,[x+u*.08,h-.084,w+v*.08],[x+u*.463,h+.247,w+v*.453],.014,0x4f3b24)
   }
   const prior=seed
   gardenFringe(p,[x-.158,w-.108],[x+.174,w+.097],.371,.171,94,[0x34431d,0x485526,0x59622a],soil)
   seed=prior
   for(let i=0;i<26;i++){
    const a=2.4*i,d=range(.164,.637)
    part(p,new T.IcosahedronGeometry(1,0),x+Math.sin(a)*d,h+range(.39,.69)-d*.182,w+Math.cos(a)*d,.049,.051,.043,pick([0x874a36,0x754832,0x925644]))
   }
  }
  gardenFringe(p,[130.793,3.168],[139.266,3.201],.124,.101,547,[0x8c843d,0x66702d,0xaa9c54],soil)
  seed=state
 }
 // The pavers enter the sidewalk between the second and third shrubs.
 // Their outer edges disappear into a widening strip of grass.
 const walk=[[130.672,10.446],[131.373,10.344],[132.204,10.235],[133.121,10.347],[134.273,10.88],[135.372,11.658],
  [136.872,12.912],[138.13,14.213],[139.264,15.048],[139.982,15.428],[140.981,15.655]]
 for(let i=1;i<walk.length;i++){
  const [x,z]=walk[i-1],[u,t]=walk[i]
  const width=i<4?.824:.759
  const y=(a,b)=>soil(a,b)+.031*softstep(141.017,140.778,a)
  const pt=(a,b,s,j)=>{
   const [m,n]=walk[Math.max(0,j-1)],[k,v]=walk[Math.min(j+1,walk.length-1)]
   const r=Math.atan2(v-n,k-m)
   return [a-s*width*.5*Math.sin(r),b+s*width*.5*Math.cos(r)]
  }
  const ends=(a,b,s,j)=>{const [m,n]=pt(a,b,s,j);return [m,y(m,n),n]}
  for(let j=0;j<5;j++){
   const segment=f=>[-1,1].map(s=>{
    const a=ends(x,z,s,i-1),b=ends(u,t,s,i)
    const p=a[0]+(b[0]-a[0])*f,q=a[2]+(b[2]-a[2])*f
    return [p,y(p,q),q]
   })
   const [a,b]=segment(j/5),[c,d]=segment((j+(j===4?.97:1))/5)
   face(p,[a,b,d,c],i<4?0xbca499:0xcfb9a6,'cement')
  }
  for(let s of [-1,1])gardenFringe(p,pt(x,z,s,i-1),pt(u,t,s,i),.112,.083,147,[0x6f792e,0x727636,0x70662e],soil)
 }
 // Two very different clipped yews. A dense raised block near the
 // pickets screens the lower window in the northbound views.
 for(let [x,z,w,h,d,t] of [[132.273,15.196,2.292,1.974,2.411,.577],[131.933,6.561,3.277,2.292,2.614,.48]]){
  post(p,x,soil(x,z)+.338,z,.106,.791,0x56483b,'wood')
  clippedShrub(p,x,soil(x,z)+.077,z,w,h,d,0x657a36,t)
  for(let j=0;j<57;j++){
   const u=x+range(-.393,.393)*w,v=z+range(-.364,.364)*d,y=soil(x,z)+h+.019
   const top=range(.073,.267),s=range(-.062,.062)
   beam(p,[u,y-.197,v],[u+s,y+top,v],.006,0x556829)
   for(let k=0;k<3;k++){
    const a=2.4*k,b=.391*k
    const r=p.localToWorld(new T.Vector3(u+s*b+Math.cos(a)*.037,y+b*top,v+Math.sin(a)*.037))
    spray(r.x,r.y,r.z,.065,.09,.056,0x7a8739)
   }
  }
 }
 for(let [x,z,h] of [[130.317,12.442,2.171],[130.393,8.831,2.062]]){
  post(p,x,soil(x,z)+h*.465,z,.049,h*.951,0x5c432d,'wood')
  const y=soil(x,z)
  // Taper every whorl against the same curved envelope. Short
  // vertical tips catch the sun above the shaded skirt of the yew.
  const profile=[[.172,.007],[.271,.422],[.438,.596],[.756,.546],[1.372,.342],[1.868,.181],[2.043,.05]]
  const rings=profile.map(([a,r])=>new T.Vector2(r,a*h/2.043))
  part(p,new T.LatheGeometry(rings,17),x,y,z,1,1,.947,0x384b1e)
  for(let j=0;j<366;j++){
   const a=j*2.39997,t=range(.303,2.031)
   let k=1
   while(profile[k][0]<t)k++
   const [y0,r0]=profile[k-1],[y1,r1]=profile[k]
   const r=r0+(r1-r0)*(t-y0)/(y1-y0)+range(-.052,.056)
   const u=r*Math.cos(a),d=r*Math.sin(a)
   const pt=(f,m)=>p.localToWorld(v(x+f*u,y+h*t/2.043+m,z+f*d))
   pushFrond(pt(.821,-.249),pt(1.074,.058),range(.108,.292),pick([0x7a8936,0x768831,0x88993c]),range(.712,1.449),2,range(-1.411,1.424))
  }
 }
 for(let [x,z,w] of [[129.548,6.903,.784],[129.502,7.571,.543],[129.954,13.311,.496],[129.527,14.261,.705],[129.731,16.55,.671],[129.732,18.114,.721],[129.012,19.418,.419]])
  gardenHosta(p,x,z,w,0x536324,soil)
 for(let j=0;j<10;j++){
  const x=129.184+.325*Math.sin(2.389*j),z=6.239+j*1.362
  if(z<8.013||z>12.605)hostaClump(p,x,soil(x,z),z,.494,.543,0x344723,0x7c8b39)
 }
 // Close-board fence and inset half gate looking back from 48 Summer.
 const timber=[0xb79575,0xb99a7c,0xc2a47f,0xac906e,0xb09070]
 function boards(g,from,to,d,base=0,top=1.942){
  const count=Math.ceil((to-from)/.149)
  const width=(to-from)/count
  for(let i=0;i<count;i++){
   const x=from+width*(i+.5),h=top+range(-.018,.019)
   box(g,x,(h+base)*.5,d,width-.008,h-base,.041,pick(timber),'wood')
   for(let y of [base+.182,top-.147])post(g,x,y,d+.021,.009,.01,0x6f645a).rotation.x=pi/2
  }
  for(let y of [base+.163,top-.062])box(g,(from+to)*.5,y,d-.056,to-from,.098,.082,0x98785a,'wood')
  box(g,(from+to)*.5,top,d,to-from+.006,.051,.102,0xcfb092,'wood')
 }
 const fence=group(-134.566,0,-33.081,pi+.004,upperPrince)
 const run=group(0,0,0,pi/2,fence)
 boards(run,0,6.111,.027,.039,2.038)
 recordParcel(run,3.017,.025,6.213,.117,false)
 for(let x of [0,1.968,4.154,6.072])box(run,x,1.117,.027,.099,2.012,.11,0xb59675,'wood')
 for(let [a,b,h] of [[0,5.122,2.033],[5.151,6.265,1.526],[6.32,13.978,2.042]]){
  boards(fence,a,b,.026,.182,h)
  recordParcel(fence,(a+b)*.5,.026,b-a+.038,.107,false)
 }
 for(let x of [0,1.758,3.495,5.111,6.319,8.763,10.556,12.471,13.943]){
  const h=x===5.111||x===6.319?2.37:2.111
  box(fence,x,(h+.121)*.5,.013,.124,h-.121,.117,0xad8f72,'wood')
 }
 box(fence,5.716,2.356,.012,1.483,.151,.166,0xbfa387,'wood')
 for(let x of [5.19,6.248])beam(fence,[x,2.137,.018],[x+(x>6?-.145:.145),2.329,.018],.037,0x9f846e)
 for(let y of [.514,1.278])box(fence,5.249,y,.063,.214,.044,.033,iron)
 post(fence,6.156,1.196,.099,.019,.129,0x706960)
 for(let s of [0,1]){
  let u=114.599+s*5.984
  for(let j=0;j<7;j++)plant(p,u+range(-.329,.353),range(3.918,4.376),.267,range(.227,.547),0x717632)
 }
 // Weathered sliding boards stand partly open behind the two bins.
 // The front ridge and left rake fix its position. The eaves disappear
 // behind a deciduous tree and the return is partly inferred.
 const shed=group(-152.805,0,-27.434,.053,upperPrince)
 box(shed,0,1.411,-2.764,3.541,2.963,5.512,0xb1936a,'cedar')
 gable(shed,3.553,5.518,2.896,.892,0xb4976e,0x736650)
 box(shed,0,1.51,.061,3.031,2.517,.109,0x292a26)
 for(let x of [-1.615,1.612])box(shed,x,1.542,.123,.117,2.612,.098,0xbcb095,'wood')
 for(let i=0;i<21;i++){
  const x=-1.262+.129*i
  box(shed,x,1.473,.15,.124,2.488,.091,pick([0xb9ae99,0xa6947c,0x958877,0xb5a68e]),'wood')
  for(let j=0;j<4;j++)box(shed,x+range(-.042,.042),range(.474,2.46),.2,.017,range(.152,.441),.012,pick([0x88725d,0x786958,0xa39074]))
 }
 box(shed,0,2.801,.163,3.281,.117,.082,0xbda883)
 box(shed,.056,3.293,.079,.631,.191,.073,0x867457,'wood')
 for(let j=0;j<3;j++)box(shed,.05,3.227+j*.057,.126,.546,.025,.021,0x4d4333)
 // The pale stack starts beside the blue bin. The foot is visible
 // from two stations. The shrub covers the upper ends in one view.
 const slats=group(-151.799,.372,-20.555,0,upperPrince)
 for(let j=0;j<9;j++){
  const z=-j*.142
  const lean=group(.472,.49,z,0,slats)
  lean.rotation.z=.716+j*.009
  box(lean,0,0,0,1.329,.081,.119,pick([0xb6b7b9,0xa9aeb0,0xc9c7bf]))
  for(let u of [-.051,.051])box(lean,0,.039,u,1.328,.031,.015,shadow)
  for(let x of [-.595,.508])box(lean,x,.045,0,.025,.013,.032,0x716f65)
  box(slats,.073,.055,z,.217,.113,.136,0x77726d)
 }
 for(let j of [0,1])box(slats,.951,.498,-.251-j*.671,.078,1.013,.061,0x45403d)
 recordParcel(slats,.48,-.567,1.082,1.256,false)
 // Short pipe at the grass edge, its outlet just above the turf.
 beam(upperPrince,[-149.976,.463,-19.904],[-150.559,.476,-19.448],.048,0xbebcbb)
 beam(upperPrince,[-150.559,.476,-19.448],[-150.561,.397,-19.369],.056,0xd6d5cd)
 const border=group(-154.521,0,-22.738,pi/2,upperPrince)
 for(let i=0;i<28;i++){
  const x=(i+.5)*.169
  box(border,x,1.139,0,.159,1.871+range(-.031,.031),.045,pick([0x766b59,0x897966,0x857760]),'wood')
 }
 for(let x of [.068,2.346,4.681])box(border,x,1.184,.024,.106,2.083,.119,0x716454,'wood')
 box(border,2.356,2.079,0,4.748,.044,.11,0x9c8970)
 recordParcel(border,2.356,0,4.749,.113,false)
 const rack=group(-148.59,0,-24.16,-.087,upperPrince)
 for(let j=0;j<18;j++){
  const x=-(j+.5)*.151,h=2.19+range(-.009,.059)
  box(rack,x,h*.5,0,.142,h,.057,pick([0x594d40,0x564434,0x4c4139]),'wood')
 }
 for(let y of [.478,1.968])box(rack,-1.346,y,.051,2.692,.096,.076,0x675847,'wood')
 recordParcel(rack,-1.342,0,2.696,.126,false)
 for(let j=0;j<8;j++){
  const h=.429+j*.093
  const x=-149.17+.264*Math.sin(2.39*j),z=-20.242+.127*j
  hostaClump(upperPrince,x,.387,z,h*.513,h*.62,0x36431d,0x536226)
 }
 recordParcel(upperPrince,-150.108,-24.086,.216,.217,false,2)
 onSite(upperPrince,-150.108,-24.086,(x,z)=>tree(x,z,8.962,2.463,0x74823b))
 for(let k=0;k<7;k++){
  plant(upperPrince,-148.941+range(-.38,.387),-22.067+range(-.285,.285),range(.476,.96),range(1.361,2.72),0x3a5324)
 }
 for(let [x,z,r,h] of [[-149.015,-20.983,.52,1.523],[-148.956,-21.663,.729,2.318],[-149.113,-19.721,.487,1.106]]){
  plant(upperPrince,x,z,r,h,0x394e24)
 }
 // Resume the existing summerDormers planting sequence.
 seed=1253239144
 grove(p,[[112.883,26.955,12.423,4.663,0x42522b],[118.056,27.29,8.445,3.371,0x34471f]])
}
