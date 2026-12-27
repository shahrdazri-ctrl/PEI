// Street View source: Euston • slate blue (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aWh1F2ykP7HmHXi02ydjIg&heading=317&pitch=0&fov=100
// The peak sits to the left of centre. The cap over the narrow lights
// on the right changes pitch where it meets the principal slope.
{
 const p=euston,q=group(-27.876,0,-8.843,0,p)
 const w=8.467,d=12.745,h=6.942
 const blue=0x97b4c7,edge=0xefe7d7,oak=0x81624f,steel=0x968778
 const save=seed
 seed=417860
 box(q,0,.286,-d*.5,w,.604,d,0x7f6b63,'cement')
 box(q,0,3.731,-d*.5,w,6.408,d,blue,'cedar')
 const west=group(-w*.5,0,-d*.5,-pi*.5,q),east=group(w*.5,0,-d*.5,pi*.5,q)
 const shape=[[-w*.5,.078],[-1.018,3.219],[2.689,.338],[w*.5,-.019]]
 gable(q,w,d,h,3.19,blue,steel,shape,'tin')
 for(let j=1;j<shape.length;j++){
  const [x,a]=shape[j-1],[u,b]=shape[j]
  const s=group((x+u)*.5,h+(a+b)*.5,.271,0,q)
  s.rotation.z=Math.atan2(b-a,u-x)
  box(s,0,-.157,-.084,Math.hypot(u-x,b-a)+.13,.119,.232,edge)
  box(s,0,.099,.108,Math.hypot(u-x,b-a)+.173,.067,.095,steel)
 }
 for(let k of [-1,1])box(q,k*4.204,3.719,.035,.147,6.477,.13,edge)
 for(let [x,y,b,l] of [[-1.047,8.377,.724,1.106],[-3.014,5.936,.877,1.384]]){
  pane(q,x,y,.061,b,l,1,edge)
  box(q,x,y+l*.5+.098,.134,b+.179,.118,.141,edge)
 }
 // Four lights under the lean-to roof, the second narrower sash opens.
 for(let j=0;j<4;j++){
  const x=2.129+j*.473
  box(q,x,6.098,.066,.499,1.067,.098,edge)
  box(q,x,6.105,.144,.377,.869,.086,0x566570,'glass')
  if(j===1)box(q,x,6.077,.203,.381,.056,.038,edge)
 }
 for(let y of [5.559,6.643])box(q,2.831,y,.171,2.148,.092,.214,edge)
 const bay=group(.044,0,.014,0,q)
 const ring=[[-1.317,-.053],[-.763,.849],[.752,.849],[1.234,-.053]]
 for(let j=1;j<=3;j++){
  const [x,z]=ring[j-1],[u,b]=ring[j],span=Math.hypot(x-u,z-b)
  const f=group((x+u)*.5,0,(z+b)*.5,Math.atan2(z-b,u-x),bay)
  box(f,0,3.82,-.042,span,6.538,.112,blue,'cedar')
  for(let [y,l] of [[2.716,2.069],[5.973,1.84]]){
   const wide=span-.265
   pane(f,0,y,.067,wide,l,1,edge)
   if(j===2)box(f,0,y,.213,wide-.105,l-.11,.009,y<4?0xd7cbb1:0xa09896,'wood')
   else drape(f,0,y,wide,l,.112,0xa8957b,.167)
   for(let k of [-1,1])box(f,0,y+k*(l*.5+.093),.142,wide+.241,.104,.209,edge)
  }
  box(f,0,4.271,.097,span+.076,.059,.088,0x7293a7)
  box(f,0,7.084,.121,span+.157,.237,.227,edge)
  box(f,0,7.222,.184,span+.274,.104,.244,0x4b4235)
  face(bay,[[x*1.117,7.235,z+.257],[u*1.117,7.235,b+.257],[0,7.781,-.493]],0x63584c,'roof')
 }
 for(let [x,z] of ring)box(bay,x,3.76,z,.085,6.702,.091,0x9fbccc)
 // Stepped gable porch with a recessed transom and thin side rails.
 const por=group(-2.932,0,.069,0,q)
 door(por,0,.932,.027,edge,true)
 box(por,0,3.169,.105,1.201,.376,.135,edge)
 box(por,0,3.157,.192,.903,.198,.042,0x343b32,'glass')
 box(por,.959,2.301,.146,.416,.257,.198,0x403430)
 decal(por,.961,2.377,.257,.413,.123,'205','#443122','#d4ba8b')
 box(por,0,.451,.774,2.313,.939,1.552,oak,'wood')
 for(let k=0;k<9;k++)box(por,0,.942,.118+k*.163,2.383,.046,.154,0x978169,'wood')
 steps(por,0,1.527,.911,1.817,4,.266,null,oak)
 for(let k of [-1,1]){
  const x=1.113*k
  for(let z of [1.395,.071]){
   box(por,x,2.539,z,.146,3.233,.178,edge)
   for(let y of [1.037,3.941,4.027])box(por,x,y,z,.219,.103,.254,edge)
  }
  for(let i=0;i<8;i++)box(por,x,1.378,.152+.162*i,.041,.916,.052,edge)
  box(por,x,1.841,.739,.089,.102,1.388,edge)
  box(por,x,4.062,.733,.239,.171,1.704,edge)
 }
 box(por,0,4.027,1.401,2.759,.196,.288,edge)
 pediment(por,0,4.107,1.496,2.878,.951,1.518,blue,edge,steel,'cedar',.151,'tin')
 for(let [x,y,b,l,n] of [[-3.331,3.076,.982,.818,2],[.296,3.251,.988,1.646,1],[3.016,5.751,1.52,1.607,2],[3.184,2.591,.866,1.442,1],[4.361,2.591,.793,1.438,1]])pane(east,x,y,.09,b,l,n,edge)
 for(let [x,y,b,l] of [[-3.264,3.133,1.391,.91],[-.412,5.367,1.342,1.121],[4.086,3.23,.899,1.47]])pane(west,x,y,.091,b,l)
 for(let i=0;i<3;i++)powerMeter(west,-3.647+i*.471,1.977,6.321)
 drain(q,4.109,6.894)
 drain(west,-6.196,6.943)
 const shed=group(-23.123,0,-22.093,0,p)
 walls(shed,5.67,4.43,3.212,0x8aa3ac,.269)
 box(shed,0,3.439,-2.1,6.126,.181,4.93,0x635746,'tin').rotation.x=.107
 pane(shed,1.629,2.068,.089,1.177,1.23,1)
 door(shed,-.61,.167,.093,0x746c66)
 gardenPickets(p,-29.733,-6.104,-22.919,-6.136,1.261,0xf4edda,.131)
 gardenPickets(p,-22.917,-6.123,-23.019,-8.709,1.243,0xf3e9d7,.142)
 for(let i=0;i<5;i++)plant(p,-28.472+i*1.399,-7.185,.679,range(.62,1.417),0x617630)
 for(let [x,z,w,y] of [[-32.724,-6.941,1.434,4.121],[-28.631,-6.963,.914,3.182],[-26.177,-7.269,.875,1.736],[-24.161,-7.621,1.43,2.11]])stackCones(p,x,z,w,y,0x355815)
 borderPath(p,-30.756,-6.631,-30.893,-5.012,1.117,0xb4a391,.0229)
 gardenFringe(p,[-29.486,-5.744],[-22.783,-5.699],.681,.414,194,[0x769330,0x4c602d,0x768943])
 apronLot(p,-23.581,-19.456,-22.253,-4.747,0x9a8169,'lot',.0197)
 for(let j=0;j<9;j++)patch(p,-21.633,-5.737-j*1.26,range(.329,.837),1.407,0x7f803b,'grass',.0221)
 park(p,-21.382,-15.34,pi-.007,0x79777b,1)
 serviceLine(p,[-31.344,6.946,-8.922],[-37.467,6.307,-3.203],.231)
 shade(q,.011,-6.304,13.864,16.608)
 shade(p,-28.493,-7.524,8.659,4.118)
 seed=save
}
