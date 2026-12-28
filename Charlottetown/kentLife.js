// Street View source: College Life at 295 Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0aK0Ir1yn50yAQcqXTFU_w&heading=315&pitch=5&fov=92.6
// Trim and divided lights on the north side of Kent. Window dimensions
// refer to the outside of the casing, including the stepped lintel.
function kentLight(p,x,a,b,w,cols=3,rows=4,colour=0x252836,shutters=false){
 const h=b-a,q=group(x,(a+b)/2,0,0,p)
 box(q,0,0,.037,w,h,.102,0xe5e0d6)
 box(q,0,0,.091,w-.102,h-.084,.012,0x302d2e)
 part(q,plane,0,0,.101,w-.143,h-.144,1,colour,'glass')
 for(let j=1;j<cols;j++)box(q,(w-.128)*(j/cols-.5),0,.114,.019,h-.101,.021,white)
 for(let j=1;j<rows;j++)box(q,0,(h-.12)*(j/rows-.5),.115,w-.114,j*2===rows?.046:.018,.03,white)
 box(q,0,-h/2,.079,w+.083,.065,.161,0xf6f1e3)
 box(q,0,h/2,.069,w+.087,.08,.132,white)
 box(q,0,h/2+.046,.073,w+.143,.031,.164,white)
 if(shutters)shutterPair(q,0,0,.06,w,h-.054,0x262125)
}
function kentStoop(p,x,z,w,top,bottom,n,tread,rail,landing=.54){
 const q=group(x,top,z,0,p),dh=(top-bottom)/n,depth=landing+tread*(n-1)
 for(let i=0;i<n;i++){
  const d=i?tread:landing,b=i?landing+(i-1)*tread:0
  box(q,0,-dh*i-.093,b+d/2,w,.181,d+.008,0x947963,'wood')
  box(q,0,-dh*i-.021,b+d/2,w+.056,.049,d+.044,0xbb9e83,'wood')
 }
 for(let k of [-1,1]){
  const a=(w*.5-.064)*k
  for(let j of [0,1]){
   const y=-j*dh*(n-1),s=j?depth-.115:.085
   box(q,a,y+.379,s,.103,1.231,.103,rail,'wood')
   box(q,a,y+1.008,s,.149,.053,.149,rail)
  }
  for(let h of [-.164,.119,.913]){
   box(q,a,h,landing/2,.076,.065,landing,rail)
   beam(q,[a,h,landing],[a,h-dh*(n-1),depth-.081],.041,rail)
  }
  for(let j=.2;j<depth-.14;j+=.112){
   const y=.506-Math.max(0,(j-landing)/(depth-.081-landing))*dh*(n-1)
   box(q,a,y,j,.039,.789,.036,rail)
  }
  recordParcel(q,a,depth*.5,.102,depth,false,2)
 }
}
{
 const p=group(290.1,1.2,231.94,.014,euston),ochre=0xf2c566,trim=0xf7f2e3
 const w=11.758,d=11.18,r=4.57,h=8.809
 recordParcel(p,0,-d/2,w,d)
 box(p,0,.981,-d/2,w-.044,4.405,d-.034,0x92817b,'cement')
 box(p,0,5.948,-d/2,w,5.718,d,ochre,'side')
 for(let [y,a,b] of [[3.147,.175,.061],[8.514,.141,.086],[8.678,.096,.169],[8.788,.099,.243]]){
  box(p,0,y,b*.5,w+2*b,a,b+.011,trim)
 }
 const line=[[.234,h],[-r,12.934],[-8.81,9.3],[-11.414,8.644]]
 for(let i=1;i<line.length;i++){
  const [z,y]=line[i-1],[u,t]=line[i]
  box(p,0,(y+t)*.5+.061,(z+u)*.5,w+.616,.151,Math.hypot(u-z,t-y)+.064,0x827e75,'roof').rotation.x=Math.atan((t-y)/(z-u))
 }
 for(let k of [-1,1]){
  const q=group(w*k/2,0,0,k*pi/2,p)
  for(let i=1;i<line.length;i++){
   const [z,y]=line[i-1],[u,t]=line[i]
   face(q,[[-z*k,8.61,0],[-u*k,8.61,0],[-u*k,t,0],[-z*k,y,0]],ochre,'side')
   box(q,-(z+u)*k*.5,(y+t)*.5,.163,Math.hypot(z-u,y-t)+.052,.213,.314,trim).rotation.z=Math.atan((y-t)/(u-z))*k
  }
  box(q,d*k/2,3.152,.026,d,.181,.081,trim)
  for(let z of [0,d]){
   box(q,z*k,5.911,.019,.14,5.599,.111,trim)
   box(q,z*k,5.918,-.027,.109,5.591,.186,trim)
   post(q,z*k,5.892,.104,.046,5.726,trim)
   beam(q,[z*k,3.031,.101],[z*k,2.661,.598],.052,trim)
  }
 }
 const e=group(w/2,0,0,pi/2,p)
 kentLight(e,6.978,4.279,5.749,1.09)
 kentLight(e,6.978,6.863,8.453,1.09)
 kentLight(e,10.039,6.872,8.413,1.018)
 kentLight(e,5.898,9.608,10.846,.796)
 kentLight(group(-w/2,0,0,-pi/2,p),-8.731,3.976,5.544,.807)
 for(let a of [8.512,8.927]){
  post(e,a,5.696,.096,.044,5.121,0xaaa7a3)
  beam(e,[a,3.148,.092],[a,3.148,.241],.047,0xa8a8a8)
 }
 box(e,8.931,4.738,.149,.36,.43,.225,0x827e77)
 post(e,8.931,4.738,.321,.106,.169,0xc8c7bc).rotation.x=pi/2
 for(let a of [1.14,1.69])post(e,a,3.473,.082,.038,.812,iron)
 chimneypot(p,-.844,13.495,-4.377,.423,1.626,0xcaac91)
 for(let x of [-2.551,-1.272,.908,2.896,4.428])kentLight(p,x,6.991,8.104,.846,3,4,0x34323c,true)
 for(let x of [-2.551,-1.272,2.993,4.282])kentLight(p,x,3.964,5.494,.871,3,4,0x20202b,true)
 const door=group(.921,3.438,0,0,p)
 box(door,0,1.124,.089,1.812,2.349,.212,trim)
 box(door,0,1.016,.209,.946,2.046,.067,0xa3293a)
 for(let k of [-1,1]){
  for(let [y,t] of [[.431,.655],[1.211,.662],[1.788,.263]]){
   box(door,.21*k,y,.248,.361,t,.025,0x781c2a)
   box(door,.21*k,y,.27,.297,t-.062,.031,0xb03546)
  }
  box(door,k*.967,1.168,.132,.097,2.371,.243,trim)
  const s=group(k*.898,1.697,.311,0,door)
  box(s,0,0,0,.083,.329,.123,iron)
  post(s,0,.089,.129,.08,.181,0xeee2bd,'lamp')
  for(let y of [-.032,.201])post(s,0,y,.129,.098,.061,iron)
  post(s,0,.254,.129,.021,.086,iron)
  box(door,k*.538,2.624,.169,1.192,.089,.361,trim).rotation.z=-k*.411
 }
 box(door,-.362,.904,.278,.076,.307,.038,iron)
 post(door,-.36,.876,.342,.043,.095,stone).rotation.x=pi/2
 face(door,[[-1.071,2.361,.198],[1.071,2.361,.198],[0,2.831,.198]],trim)
 box(door,0,2.346,.183,2.217,.108,.372,trim)
 decal(door,0,2.174,.206,.462,.194,'295','#eae6da','#27211d')
 kentStoop(p,.924,.094,1.967,3.416,2.513,5,.268,0x695541)
 kentStoop(p,-4.639,.028,1.308,3.514,2.91,3,.296,0x7e664d,.82)
 // Cumberland gives a clear side view of the staggered stair flights.
 const stair=0x725543
 const rear=group(0,0,-d,pi,p)
 box(rear,.315,9.279,-1.22,3.413,3.534,2.492,ochre,'side')
 const dormer=group(.315,0,.031,0,rear)
 gable(dormer,3.413,2.656,10.986,.489,ochre,0x756e67)
 box(dormer,0,10.084,.042,1.109,2.113,.141,trim)
 box(dormer,0,10.083,.118,.924,2.019,.062,0xd8d3bb)
 part(dormer,plane,0,10.373,.153,.538,.812,1,0x353743,'glass')
 kentLight(rear,4.369,6.856,8.18,.927)
 kentLight(rear,4.349,3.841,5.368,.96)
 for(let j=0;j<2;j++){
  const x=-3.71+j*.994
  box(rear,x,4.914,.292,.911,.796,.552,0x504643)
  for(let y of [4.811,4.921,5.031,5.141])box(rear,x,y,.577,.771,.039,.037,iron)
  post(rear,x,5.718,.141,.034,.817,trim)
 }
 box(rear,-3.211,6.124,.129,2.318,.072,.097,trim)
 const flight=(x,y,z,rot,t,n,depth)=>kentStoop(group(x,0,z,rot,rear),0,0,1.044,y,t,n,depth,stair,1.036)
 flight(-.856,5.792,1.824,-pi/2,3.408,13,.219)
 flight(.546,7.496,1.824,-pi/2,5.792,10,.159)
 flight(.321,9.026,.047,0,7.496,9,.177)
 for(let [x,y,z] of [[-1.02,5.792,2.28],[-1.02,5.792,1.36],[.875,7.492,2.28],[.875,7.492,1.362],[-.156,9.019,.825]]){
  box(rear,x,(y+3)/2,z,.122,y-3,.121,stair,'wood')
 }
 recordParcel(rear,-1.94,1.817,5.663,1.119,false,2)
}
