// Street View source: Glass panel, plaque and number 21 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aQogL9SSS7J5oYJes-ERHw&heading=344&pitch=-1&fov=38.79
// Blue storm door with a gridded lower vent, scalloped glass and a
// leafy transom. The two lanterns line up, but the plaque and the
// mail slot are on opposite sides at different heights.
{
 const p=euston,save=seed
 seed=381326
 const q=group(98.844,0,183.113,0,p)
 const trim=0x86a7c1,ink=0x283237,board=0x91abc3,glass=0x454d4e
 box(q,0,2.237,.053,1.068,2.693,.113,trim)
 box(q,0,3.617,.098,1.129,.063,.157,0x6087a5)
 box(q,0,3.299,.123,.868,.409,.048,0x253035)
 box(q,0,3.275,.156,.763,.286,.025,glass,'glass')
 const leaf=new T.IcosahedronGeometry(1,0)
 for(let j=-5;j<=5;j++){
  const x=j*.061
  part(q,leaf,x,3.285+.032*Math.cos(6*x),.177,.021,.062,.008,0xb2c0ae).rotation.z=j%2?.671:-.671
  part(q,leaf,x,3.201+.019*Math.sin(26*x),.177,.019,.035,.009,0xb1bcaa).rotation.z=j%2?-.741:.741
 }
 box(q,0,1.995,.131,.917,2.145,.078,0x50708a)
 box(q,0,1.992,.182,.853,2.106,.053,board)
 const corners=[[-.164,-.35],[.164,-.35],[.213,-.312],[.252,-.234],[.252,.229],[.219,.302],[.167,.343],[-.167,.343],[-.219,.302],[-.252,.229],[-.252,-.234],[-.213,-.312]]
 const at=(x,y)=>[x,2.481+y,.225]
 face(q,corners.map(([x,y])=>at(x,y)),0x373e42,'glass')
 for(let i=0;i<corners.length;i++)beam(q,at(...corners[i]),at(...corners[(i+1)%corners.length]),.012,ink)
 box(q,0,2.003,.218,.537,.123,.019,ink)
 for(let j=-5;j<=5;j++)for(let y of [1.961,2.002,2.043])box(q,j*.046,y,.23,.023,.021,.008,0x8c9796)
 box(q,0,1.509,.224,.597,.571,.016,trim)
 for(let j=-3;j<=3;j++)box(q,j*.079,1.514,.235,.011,.544,.011,0x7b9cb6)
 post(q,.354,1.809,.257,.036,.092,0xac8455).rotation.x=pi*.5
 box(q,.34,1.802,.309,.106,.021,.031,ink)
 for(let s of [-1,1]){
  const lamp=group(s*.813,2.779,.223,0,q)
  box(lamp,0,-.081,-.131,.106,.191,.124,ink)
  post(lamp,0,-.122,.011,.048,.111,ink)
  part(lamp,new T.CylinderGeometry(.093,.067,.192,6),0,0,0,1,1,1,0xffeac2,'lamp')
  part(lamp,new T.ConeGeometry(.121,.106,6),0,.164,0,1,1,1,ink)
  post(lamp,0,.218,0,.012,.097,ink)
  for(let j=0;j<6;j++){
   let a=j*pi/3
   beam(lamp,[.069*Math.cos(a),-.109,.069*Math.sin(a)],[.099*Math.cos(a),.114,.099*Math.sin(a)],.009,ink)
  }
 }
 const plaque=post(q,-.82,2.286,.108,.148,.057,0x92643d)
 plaque.rotation.x=pi/2
 box(q,.835,2.071,.102,.209,.284,.129,0x465f71)
 box(q,.835,2.209,.103,.227,.043,.135,trim)
 // Address fixed to the siding beneath the lantern on the right.
 sign(q,.831,2.404,.092,.151,.175,'rgba(0,0,0,0)',(g,t)=>t('21',.075,.087,.153,.15,'#354965'))
 const dock=group(0,0,.011,0,q)
 const ivory=0xe1e5df
 box(dock,0,.519,.784,2.171,.669,1.528,0xb1bbbe,'side')
 for(let i=0;i<12;i++)box(dock,0,.878,.086+i*.131,2.225,.061,.124,i%2?0xb8a994:0xbdae9a,'wood')
 for(let s of [-1,1]){
  const x=1.044*s
  for(let [u,z,h] of [[x,.147,1.789],[x,1.492,1.784],[s*.454,1.5,1.763],[s*.46,2.475,1.277]]){
   box(dock,u,(h+.262)*.5,z,.082,h-.262,.081,board)
   box(dock,u,h,z,.102,.063,.108,ivory)
  }
  for(let j=1;j<9;j++){
   box(dock,x,1.348,.162+j*.146,.039,.805,.038,board)
   if(j<4)box(dock,s*(.462+j*.143),1.348,1.491,.041,.805,.042,board)
  }
  box(dock,x,1.789,.806,.112,.069,1.456,ivory)
  box(dock,s*.766,1.782,1.49,.637,.066,.114,ivory)
  box(dock,s*.46,1.539,1.996,.099,.073,1.141,ivory).rotation.x=.461
 }
 for(let i=0;i<4;i++){
  const y=.793-i*.16,z=1.722+i*.282
  box(dock,0,(y+.116)*.5,z,.901,y-.116,.281,ivory)
  box(dock,0,y+.013,z,.933,.041,.284,0xb5a28a,'wood')
 }
 pathSlope(q,0,2.667,0,3.652,.996,(x,z)=>.259-.129*(z-2.667),'cement',0xcdb99d,2)
 seed=save
}
