// Street View source: White brick and red fitting (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mtQiKptAGa2ezlKZN68r3g&heading=320&pitch=4.5&fov=93.83
// The last bank has a small air conditioner in the third transom.
// The long painted wall ends at the yard camera.
{
 bank(p,9.721,14.495,rails,[[3,3,0],[3,3,0],[2.961,3.562,0x92877d],[2.975,3.53,0x273340]],false)
 const insert=group(12.715,3.086,.087,0,p)
 box(insert,0,0,0,.597,.342,.317,0xb8b8b1)
 box(insert,0,0,.156,.552,.306,.031,edge)
 box(insert,-.057,0,.179,.382,.246,.015,0x454e58)
 for(let j=-5;j<=5;j++)box(insert,-.057,j*.021,.19,.379,.006,.013,shadow)
 for(let j=0;j<5;j++)box(insert,.171+.016*j,0,.178,.009,.227,.016,shadow)
 for(let s of [-1,1])for(let j=0;j<6;j++)box(insert,s*.302,0,.027+j*.021,.009,.246,.009,seal)
 box(p,11.994,2.358,-.231,.218,1.126,.123,0x36607e)
 for(let j=0;j<3;j++)box(p,11.598,1.836+j*.279,-.242,.544,.025,.154,0x435568)
 brick(14.504,end,.682,5.599)
 cap(p,14.516,end,5.764)
 cameraMount(p,28.522,5.261)
 // Radial slots on the cast cover, with two outlets and a rust trail
 // below. The smallest raised letters cannot be resolved in Y05.
 const bell=group(15.636,2.001,.046,0,p)
 const disc=(s,y,z,r,h,c)=>part(s,new T.CylinderGeometry(r,r,h,40),0,y,z,1,1,1,c).rotation.x=pi/2
 disc(bell,0,0,.237,.093,0x5b302e)
 disc(bell,0,.058,.221,.056,0x954e48)
 disc(bell,0,.088,.21,.018,0x8d4540)
 for(let i=-7;i<=7;i++){
  const ray=group(0,0,.099,0,bell)
  ray.rotation.z=i*.203
  box(ray,0,.128,0,.012,.122,.005,0x3a2325)
  post(ray,0,.189,0,.006,.008,0x3a2325).rotation.x=pi/2
 }
 sign(bell,0,-.072,.104,.366,.086,'rgba(0,0,0,0)',(g,t)=>t('LOCKWOOD',.183,.043,.079,.355,'#422124'))
 for(let k=-4;k<=4;k++)box(bell,k*.028,-.151,.101,.01,.042,.007,0x492522).rotation.z=k*.16
 const old=seed
 seed=215827
 for(let i=0;i<65;i++){
  const x=range(-.043,.043),y=range(-1.268,-.621)
  box(bell,x,y,-.041+range(-.002,.002),range(.003,.019),range(.008,.086),.004,pick([0xc79364,0xc39473,0xd6b691,0xe3cdb3]))
 }
 seed=old
 for(let [y,r,c] of [[-.578,.052,0x74302c],[-1.047,.065,0x9d4422]]){
  disc(bell,y,0,r+.009,.102,0x653e37)
  disc(bell,y,.063,r,.039,c)
 }
}
