// Street View source: Montgomery Hall from Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Dmf2MQJ0b4Xf9oVRw0kJOg&heading=36&pitch=7&fov=83.88
// Heights in this file and the connector share a level datum 2.56 m
// below the original end of the Fitzroy grade. See measurements/montgomery.
{
 const save=seed,p=euston
 seed=319789
 const brick=0x984b39,frame=0xf9f6e8,trim=0xdddeda,seal=0x494d49
 const left=319.82,right=367.53,bay=(right-left)/13
 const core=group(left,0,208.045,-.0012,p)
 box(core,23.855,6.074,-5.904,47.71,12.122,11.522,brick,'redBlock')
 box(core,23.85,12.145,-5.867,47.92,.222,11.877,0xd8d8d1,'sheet')
 box(core,23.85,12.05,.043,47.93,.033,.09,seal)
 box(core,23.85,12.252,-5.86,47.98,.052,11.94,0xf5f4ef)
 // Three unequal lights. Side sashes are divided. Some curtains cover
 // the centre pane only, others span a whole room or stop above a vent.
 function lights(q,x,w,y,h,row,b){
  const end=y+h
  box(q,x,y+h/2,-.128,w,h,.049,0x283033)
  const widths=[.302,.392,.306]
  let edge=x-w/2
  for(let i=0;i<3;i++){
   const span=w*widths[i],u=edge+span/2
   const pattern=['6645000661540','1020021011010','4302555224450','0004220000000'][row][b]
   let n=Number(pattern)
   if((b===1||b===2)&&!row)n=i===1?6:4
   if(row===3&&b===3&&i===1)n=6
   if(row===2&&b===5&&i===1)n=3
   if(row===1&&b===7&&i===1)n=6
   const curtain=n===6
   if(n){
    const length=h*Math.min(.988,.164*n+range(-.071,.09))
    const tint=curtain?0xd3d0bc:b===5&&row===2&&i===1?0x985d3b:pick([0xc1bfb1,0xe7e5d7,0xc6cbbe,0xabaea6])
    box(q,u,end-length/2,-.079,span-.05,length,.023,tint)
    if(curtain)for(let j=0;j<9;j++){
     box(q,edge+.069+j*(span-.139)/8,end-length/2,-.054,.033,length,.019,0xf2ede0)
    }
    else box(q,u,end-length,-.051,span-.08,.021,.025,trim)
   }
   part(q,plane,u,y+h/2,-.029,span-.048,h-.059,1,row<2?0x697673:0x4e6576,'displayGlass')
   box(q,edge,y+h/2,.011,.064,h,.096,frame)
   if(i!==1){
    for(let t of row===0?[.337,.687]:[.317,.69]){
     box(q,u,y+t*h,.012,span-.05,.049,.073,trim)
     box(q,u,y+t*h+.019,.047,span-.05,.016,.026,frame)
    }
   }else if(!row)box(q,u,end-.746,.011,span,.068,.091,frame)
   edge+=span
  }
  box(q,edge,y+h/2,.011,.065,h,.093,frame)
  box(q,x,end-.026,.001,w,.055,.099,frame)
  box(q,x,y+.012,.026,w+.048,.076,.156,trim)
  box(q,x,y-.029,.036,w+.06,.019,.127,0x9e9b8f)
 }
 for(let i=0;i<13;i++){
  const x=(i+.5)*bay,w=bay-.276
  for(let [a,b] of [[.51,1.686],[3.94,5.241],[6.603,7.947],[9.318,10.665],[11.982,12.074]]){
   box(core,x,(a+b)/2,-.061,w+.044,b-a,.195,0xf1f0eb,'sheet')
   box(core,x,b-.021,.043,w,.022,.028,trim)
  }
  for(let [j,[a,b]] of [[1.686,3.94],[5.241,6.603],[7.947,9.318],[10.665,11.982]].entries()){
   if(j||i<8)lights(core,x,w,a,b-a,j,i)
  }
 }
 for(let i=0;i<=13;i++){
  const w=i===0||i===13?.33:.254
  const x=i===0?w/2:i===13?47.71-w/2:bay*i
  box(core,x,6.052,-.039,w,11.97,.263,brick,'redBlock')
 }
 // The west end is exposed red brick with a large circular vent, a
 // small rectangular light and two tilted white covers near the grass.
 const west=group(319.801,0,196.41,-pi/2,p)
 for(let [r,z,c] of [[.306,.037,0x48433c],[.254,.099,0xc6c1b2],[.218,.154,0x82837f],[.177,.201,0xb0b2ae]])
  post(west,8.778,11.287,z,r,.128,c).rotation.x=pi/2
 box(west,5.74,9.15,.034,.369,.245,.141,iron)
 box(west,5.74,9.128,.129,.271,.108,.089,white,'lamp')
 for(let x of [7.222,9.544]){
  box(west,x,3.52,.069,.352,.195,.135,0x524a42)
  box(west,x,3.562,.157,.339,.201,.078,white).rotation.x=-.54
 }
 for(let i=0;i<5;i++)box(west,1.31+i*2.33,2.89,.052,.265,.087,.047,0x544438)
 // Narrow stair light and the return visible up the side drive.
 const rear=group(320.024,0,196.37,pi,p)
 for(let i=0;i<11;i++){
  const x=-(i+.5)*2.284
  box(rear,x,7.21,.044,2.267,9.53,.139,0x41515a)
  for(let y of [3.68,6.21,8.937,11.414]){
   part(rear,plane,x,y,.134,2.147,1.206,1,0x70818a,'displayGlass')
   box(rear,x,y-.622,.139,2.18,.065,.127,frame)
   for(let dx of [-1.098,0,1.098])box(rear,x+dx,y,.172,.069,1.24,.138,trim)
   if(y<11)box(rear,x,y+1.238,.116,2.18,1.152,.09,0xc9ccc5,'sheet')
  }
  box(rear,x-1.101,7.258,.182,.094,9.79,.197,0x879197)
 }
 box(rear,-2.264,3.77,.654,4.553,2.39,.971,brick,'redBlock')
 box(rear,-2.272,5.002,.644,4.749,.188,1.444,trim)
 for(let x of [-.562,-1.425]){
  box(rear,x,3.731,1.184,.855,2.28,.09,0xb6b4a6)
  part(rear,plane,x,3.899,1.237,.736,1.797,1,0x34434b,'glass')
  box(rear,x,3.741,1.267,.817,.054,.067,trim)
 }
 box(west,.746,4.416,.049,.563,.411,.028,white)
 decal(west,.746,4.463,.073,.42,.114,'NO PARKING','#f1ede4','#953627')
 decal(west,.746,4.335,.073,.43,.091,'FIRE LANE','#f1ede4','#953627')
 box(rear,-3.793,2.841,1.756,1.395,.693,.989,brick,'redBlock')
 seed=save
}
