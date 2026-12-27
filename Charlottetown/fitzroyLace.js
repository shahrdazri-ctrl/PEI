// Street View source: Fitzroy • pearl upper wall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=3jTjlNe33Udc-9xZCuKo1Q&heading=139&pitch=8&fov=79.18
// No 206. The wide, glazed porch stands proud of the green-trimmed gable.
// The upper sash pairs are not centred over the door and the porch roof
// returns a short distance down each side.
{
 const p=euston,save=seed
 seed=92061
 const q=group(121.959,0,134.537,pi,p),pine=0x21413b,green=0x152c2a,ivory=0xe1e6c1
 const milk=0xe7e5df,window=0x313738,light=0xbcbdb3,roofing=0x424245
 const width=6.866,d=11.571,y=6.404
 house(q,width,d,y,2.368,ivory,false,roofing,.451)
 for(let x of [-3.442,3.442]){
  box(q,x,3.45,.094,.059,5.98,.079,pine)
  box(q,x*1.037,6.385,-d*.5,.144,.18,d+.592,pine)
  beam(q,[x*1.066,6.367,.362],[0,8.891,.362],.082,pine)
 }
 box(q,.015,7.736,.066,.738,.885,.109,pine)
 box(q,.015,7.736,.122,.638,.808,.041,0x2b2b2b)
 for(let i=-5;i<=5;i++)box(q,.015,7.736+i*.063,.152,.623,.033,.043,0x373a35)
 chimneypot(q,-2.981,7.567,-5.761,.407,1.714,0x965d47)
 chimneypot(q,3.114,7.473,-7.873,.462,1.667,0x896658)
 const east=group(-width*.5,0,0,-pi*.5,q)
 pane(east,-.973,2.361,.081,.962,.947,1,pine)
 pane(east,-4.131,4.486,.081,.671,.851,1,pine)
 box(east,-1.053,1.126,.083,.124,.229,.157,iron)
 beam(east,[-1.046,.207,.14],[-1.046,1.114,.14],.019,iron)
 function upper(a,x,y,closed){
  box(a,x,y,.054,1.676,1.621,.119,pine)
  for(let s of [-1,1]){
   let u=x+.386*s
   box(a,u,y,.125,.686,1.423,.062,green)
   box(a,u,y,.173,.637,1.376,.042,closed?0x8f999c:window,'glass')
   box(a,u,y+.412,.201,.609,.523,.024,closed?0xbebcb7:0x6f7779,'glass')
   for(let i=-1;i<=1;i++)box(a,u+.153*i,y+.462,.221,.012,.425,.019,0x999da0)
   box(a,u,y+.202,.243,.66,.038,.031,closed?milk:pine)
   if(!closed)drape(a,u,y-.206,.614,.841,.146,0x645653,.211)
  }
  box(a,x,y-.796,.13,1.746,.086,.23,0x395047)
 }
 upper(q,-1.429,5.404,false);upper(q,1.536,5.417,true)
 const f=group(0,0,1.768,0,q)
 box(f,0,.286,-.848,6.788,.544,1.673,green)
 box(f,0,1.197,-.826,6.811,1.546,1.708,ivory,'side')
 box(f,0,2.823,-.835,6.807,1.693,1.735,green)
 // Broader siding courses under the sill.
 for(let j=0;j<5;j++){
  box(f,0,.692+j*.281,.067,6.857,.27,.09,j%2?0xe0e4be:0xdde0ba)
 }
 for(let h of [2.043,3.547,3.683])box(f,0,h,.108,6.988,.118,.174,pine)
 porchRoof(group(0,0,-1.747,0,f),0,3.771,7.428,2.192,.985,0x383637)
 box(f,0,3.721,.477,7.497,.106,.094,pine)
 box(f,0,3.819,.473,7.539,.067,.087,0x495853)
 for(let s of [-1,1]){
  box(f,s*3.447,2.115,.109,.117,3.172,.164,pine)
  beam(f,[s*3.454,.196,.279],[s*3.454,3.71,.279],.056,pine)
  beam(f,[s*3.454,.168,.279],[s*3.441,.102,.551],.053,pine)
 }
 function glazed(a,x,span,count){
  const step=span/count
  for(let i=0;i<count;i++){
   const t=group(x+step*(i+.5),2.809,.147,0,a),w=step-.077
   box(t,0,0,-.039,step+.019,1.467,.103,pine)
   box(t,0,0,.013,w,1.324,.053,window,'glass')
   box(t,0,.347,.063,w,.634,.022,0x38433e,'glass')
   box(t,0,.032,.092,w+.023,.049,.048,pine)
   box(t,0,-.571,.074,w,.076,.027,0x665345)
   // The cut of the lace is a scalloped arch. Each fold has its own
   // depth so the highlights move independently of the dark glass.
   for(let j=-5;j<=5;j++){
    const height=.271+.248*(j/5)**2+.031*(j%2)
    const b=w*.087*j
    box(t,b,.641-height*.5,.086+(j%2)*.006,w*.089,height,.013,j%2?0xabaeaa:0xc6c4ba)
    post(t,b,.641-height,.092,w*.045,.019,0xbebdb6).rotation.x=pi*.5
   }
   let hue=pick([0x9d6a48,0x677485,0x938046,0x84534f,0x787b6d])
   beam(t,[0,.548,.101],[0,-.096,.101],.006,0x4e4844)
   post(t,0,-.137,.107,.067,.019,hue).rotation.x=pi*.5
   post(t,0,-.137,.125,.036,.016,0xe3d7a9).rotation.x=pi*.5
   for(let s of [-1,1])post(t,s*.14,-.51,.112,.054,.077,s>0?0x997d59:0x675042)
  }
 }
 glazed(f,-3.322,.958,1);glazed(f,-1.268,4.581,6)
 for(let s of [-1,1])glazed(group(s*3.359,0,0,s*pi*.5,f),s<0?-1.67:.084,1.58,3)
 const enter=group(-1.814,1.127,.163,0,f)
 box(enter,0,1.081,.037,1.063,2.252,.081,green)
 box(enter,0,1.117,.092,.884,2.126,.062,milk)
 box(enter,0,1.293,.157,.68,1.613,.032,0x12191c,'glass')
 for(let y of [.955,1.291,1.724])box(enter,0,y,.182,.743,.038,.043,0xd6ded9)
 box(enter,0,.729,.196,.25,.062,.037,0xaf9268)
 beam(enter,[.389,1.031,.251],[.389,1.206,.251],.013,0x9b8151)
 for(let i=0;i<3;i++)decal(enter,.495,1.364-i*.081,.109,.084,.087,'206'[i],'#213832','#ab9066')
 box(enter,.774,.751,.212,.402,.187,.149,0x977d45,'sheet')
 box(enter,.774,.876,.239,.419,.064,.184,0xd0ae72)
 for(let dx of [.665,.858])beam(enter,[dx,.556,.226],[dx,.685,.266],.012,0x65573f)
 lightFixture(enter,-1.228,2.279,.083)
 // Short curved handrail and the box resting at the threshold.
 const landing=group(-1.818,0,.314,0,f)
 box(landing,0,.551,.293,1.057,1.083,.582,0x98928b,'cement')
 steps(landing,0,.535,1.058,1.02,4,.344,0)
 beam(landing,[.487,1.648,.061],[.496,1.475,.364],.026,pine)
 beam(landing,[.496,1.475,.364],[.517,1.418,.413],.026,pine)
 beam(landing,[.517,1.424,.414],[.539,.286,.495],.029,pine)
 const parcel=group(.131,1.249,.19,-.141,landing)
 box(parcel,0,0,0,.386,.298,.321,0x9c7c54,'wood')
 box(parcel,0,.041,.166,.051,.211,.015,0xb29069)
 box(parcel,0,.153,0,.052,.012,.321,0xc8a575)
 box(parcel,.082,0,.173,.128,.176,.012,0xe8e6da)
 for(let j=0;j<5;j++)box(parcel,.083,.042-j*.026,.184,.092,.005,.009,iron)
 for(let j=0;j<4;j++)box(landing,.008,.093-j*.016,2.296+j*.476,1.051,.098,.466,0xb6aaa2,'cement')
 // The two-storey neighbour is visible across the narrow side drive.
 patch(p,127.061,137.914,3.053,18.026,0xa39b89,'lot',.027)
 patch(p,126.801,139.243,.614,9.545,0x918765,'grass',.03)
 const rear=group(127.234,0,146.778,pi,p)
 house(rear,3.718,5.519,4.568,1.65,0x355744,false,0x41403b,.351)
 pane(rear,.446,3.869,.043,1.008,.95,1,0xdbd9c9)
 box(rear,.579,1.103,.071,1.085,2.079,.143,0x1c3026)
 for(let [x,z] of [[126.886,145.597],[127.651,145.461],[127.956,144.633]])container(p,x,z,x>127?0x26432d:0x24272a)
 for(let x of [116.622,117.393,118.226,118.972,119.882])plant(p,x,132.062,.845,x===118.226?2.126:1.197,x<118.95?0x2d4826:0x3c5526)
 for(let x of [120.61,121.733,122.779,124.732])plant(p,x,132.251,.271,.384,0x7d8a3f)
 gardenFringe(p,[116.744,131.832],[123.073,132.26],.229,.392,199,[0x65733a,0x454b2e,0x738148])
 for(let i=0;i<17;i++){
  let x=124.392+i*.056,z=132.403-.213*Math.sin(i*.157),y=.315+i*.102
  beam(p,[x-.173,y-.264,z],[x,y,z],.015,0x544328)
  onSite(p,x,z,(u,t)=>spray(u,y,-t,.159,.145,.114,pick([0x35502b,0x4b622e,0x52542c])))
 }
 seed=save
}
