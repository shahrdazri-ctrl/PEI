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
 box(core,23.855,6.074,-5.904,47.71,12.122,11.522,0x74392f,'redBlock')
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
 // Running bond on the exposed end. Use one strip per bed and
 // short alternating head joints so the colour of the brick shows through.
 const joint=0xa57864
 for(let j=0;j<122;j++){
  const y=2.476+j*.078
  face(west,[[.003,y,0],[11.477,y,0],[11.477,y+.006,0],[.003,y+.006,0]],joint)
  for(let x=.083+j%2*.108;x<11.463;x+=.216)
   face(west,[[x,y,.001],[x+.005,y,.001],[x+.005,y+.078,.001],[x,y+.078,.001]],joint)
 }
 // Return facing the fire lane. Its brick ribs follow the room
 // spacing. The glass at the stair runs unbroken past both landings.
 const rear=group(319.977,0,196.291,pi,p)
 for(let i=0;i<11;i++){
  const x=-(i+.5)*bay,w=bay-.242
  box(rear,x,6.824,-.17,w+.049,10.521,.024,0x273038)
  for(let [j,[a,b]] of [[1.706,3.942],[5.235,6.611],[7.932,9.307],[10.636,11.964]].entries()){
   if(!i&&!j)continue
   const h=b-a
   if(i){
    // The upper panes reflect the sky. The lower sashes face the trees.
    const frame=group(x,0,.018,0,rear)
    lights(frame,0,w,a,h,j,i)
    if(j===3||j===1&&i<5)for(let dx of [-.351,0,.351]){
     const span=dx?w*.302:w*.39
     part(frame,plane,dx*w,(a+b)/2,-.022,span-.061,h-.083,1,j===3?0x536b83:0x32453f,'glass')
    }
   }
   else{
    const m=w/4
    for(let k=0;k<4;k++){
     const u=x+(k-1.5)*m
     part(rear,plane,u,(a+b)/2,.017,m-.047,h-.048,1,0x516678,'glass')
     box(rear,u,a,.032,m,.061,.074,trim)
     if(j<3)part(rear,plane,u,b+.651,.017,m-.047,1.267,1,0x455e72,'glass')
    }
   }
   if(i&&j<3){
    box(rear,x,b+.641,-.014,w,1.291,.096,0xc4c7bd,'sheet')
    box(rear,x,b+.062,.031,w,.074,.107,trim)
    for(let v of [-.7,.7])box(rear,x+v,b+.647,.057,.045,1.242,.036,frame)
   }
  }
  box(rear,x-bay/2,6.731,.012,.234,10.502,.245,brick,'redBlock')
  box(rear,x,12.011,0,w,.12,.147,frame)
 }
 for(let k=0;k<=4;k++)box(rear,-.121-k*(bay-.242)/4,8.553,.051,.071,6.954,.101,trim)
 box(rear,-20.071,1.094,-.007,40.227,1.181,.195,0xd8d3c6)
 seed=save
}
