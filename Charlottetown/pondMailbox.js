// Street View source: Community mailboxes on Pond (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=EO9FPIKRcbS69q-NSmPE-g&heading=158&pitch=-8&fov=63.11
// Three numbered postal cabinets, the red hydrant and a low wire
// boundary. The shed behind the fence is seen over both shoulders.
{
 const save=seed,p=pondFlats
 seed=42323
 const mail=group(-36.511,0,13.522,.011,p)
 for(let k=-1;k<=1;k++){
  const q=group(k*.936,0,.017*k,k*.009,mail)
  box(q,0,.012,0,.812,.123,.958,0xc4bbaf,'cement')
  box(q,0,.255,-.073,.305,.445,.292,0xa3a49d)
  box(q,0,.079,-.073,.37,.099,.373,0x898985)
  shade(q,0,0,1.861,1.889)
  box(q,0,1.102,0,.882,1.412,.513,0x8c8b89)
  box(q,0,1.819,0,.918,.053,.54,0x78797a)
  for(let [v,y,w,h] of [[0,1.641,.922,.038],[0,.439,.916,.072]])box(q,v,y,.257,w,h,.026,0x858782)
  for(let s of [-1,1]){
   const col=s*.214
   for(let i=0;i<9;i++){
    const y=1.597-i*.11
    box(q,col,y,.275,.403,.102,.044,0xc4c5c3)
    box(q,col+.123*s,y+.021,.306,.054,.014,.008,0x7e848a)
    post(q,col+.152*s,y-.014,.309,.014,.014,iron).rotation.x=pi*.5
   }
   box(q,col,.589,.282,.405,.251,.048,0xc7c9c7)
   box(q,col,.683,.31,.246,.051,.019,0x394563)
   box(q,col,.609,.309,.188,.024,.016,0xd4d5d1)
   box(q,col,.513,.312,.133,.024,.015,0xadb1b1)
   sign(q,s*.447,1.073,.003,.519,1.344,'#b2b2af',(g,t)=>{
    g.fillStyle='#b53135';g.beginPath();g.arc(.261,.382,.173,0,tau);g.fill()
    t('➤',.263,.387,.214,.244)
   },s*pi*.5)
  }
  if(k===-1){
   box(q,.216,1.185,.324,.392,.144,.043,0xb33231)
   box(q,.214,1.232,.352,.324,.026,.039,0x581d21)
  }
  sign(q,0,1.744,.286,.883,.118,'#b22f34',(g,t)=>{
   t(String(k+2),.075,.063,.091,.107)
   t('CANADA',.492,.059,.053,.203)
   g.fillStyle='#283d71';g.fillRect(.641,.012,.234,.101)
   t('POSTES',.758,.064,.047,.224)
  })
 }
 const hydr=group(-26.131,0,14.071,0,p)
 hydrant(hydr,0,0)
 post(hydr,0,.935,0,.143,.044,0x7c9d68)
 for(let s of [-1,1])post(hydr,.254*s,.534,0,.089,.092,0x50713a).rotation.z=pi/2
 function lowFence(a,b){
  const count=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2.783)
  let last
  for(let j=0;j<=count;j++){
   const u=j/count,x=a[0]*(1-u)+b[0]*u,z=a[1]*(1-u)+b[1]*u
   const h=1.026+range(-.101,.039),tilt=range(-.139,.034)
   beam(p,[x,.034,z],[x+tilt,h+.044,z],.043,0x838376)
   if(last){
    const [v,t,y,w]=last
    beam(p,[v+w,y,t],[x+tilt,h,z],.023,0x7e807a)
    face(p,[[v,.028,t],[v+w,y,t],[x+tilt,h,z],[x,.028,z]],0x80827e,'chain')
   }
   last=[x,z,h,tilt]
  }
 }
 lowFence([-32.294,5.583],[-18.041,5.883])
 lowFence([-18.041,5.883],[-17.577,12.975])
 lowFence([-18.041,5.883],[-17.628,-12.545])
 for(let x of [-35.473,-32.966]){
  box(p,x,.414,5.377,.119,.852,.124,0xe0dfca,'wood')
  box(p,x,.834,5.377,.136,.076,.143,0xd3d3bd)
 }
 box(p,-34.217,.213,5.364,2.577,.097,.097,0xcecdb7,'wood')
 post(p,-31.911,.907,5.386,.068,1.939,0x796e54,'barkpole').rotation.z=-.122
 const shed=group(-24.657,0,-8.149,.059,p)
 house(shed,3.942,2.769,1.984,.594,0xb7ac98,true,0x565355,.093)
 for(let j=0;j<18;j++)box(shed,-1.884+j*.219,1.053,.069,.216,1.841,.04,pick([0xb4a58f,0xb6aa9a,0xbdb5a5,0xc5b9a6]),'wood')
 for(let x of [-.877,.755])box(shed,x,1.073,.121,.089,1.937,.079,0xe1d9c9)
 box(shed,0,.111,.092,4.07,.151,.149,0x81715e)
 box(shed,0,1.986,.123,4.239,.122,.154,0x554d42)
 for(let [x,z,w,h,c] of [[-42.56,9.434,3.512,7.323,0x415929],[-44.462,6.219,3.61,7.724,0x676833],[-39.212,8.343,2.734,5.629,0x4f5d2a],[-37.656,4.322,2.392,5.383,0x324927],[-35.928,-.462,1.756,5.231,0x506627],[-18.745,-6.987,1.172,3.408,0x546125]]){
  plant(p,x,z,w,h,c)
 }
 for(let j=0;j<13;j++)plant(p,-39.774-.328*j,11.569+range(-.548,.733),range(.8,1.637),range(1.321,2.707),pick([0x58612d,0x374a23,0x766835]))
 gardenFringe(p,[-31.631,5.509],[-17.874,5.788],.452,.414,777,[0x606134,0x68703e,0x746239,0x716a29])
 gardenFringe(p,[-39.173,11.834],[-43.737,14.184],.627,.298,394,[0x84753b,0x767237,0x73623b])
 seed=save
}
