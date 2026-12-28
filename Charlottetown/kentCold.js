// Street View source: White cab-over at 317 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=353&pitch=0&fov=53.31
// Two refrigeration units in front of the east wall. Local +Z is the
// bumper. The International's cab is longer and has a separate bonnet.
{
 const trim=0xeae8df,steel=0x9d9b98,black=0x29282a,rubber=0x262329,chrome=0xbfbebc,rust=0x8e6646
 for(let small of [true,false]){
  const x=small?423.904:427.899,z=small?237.206:235.924,len=small?6.834:7.696
  const q=group(x,.049,z,small?-.017:-.059,euston),c=small?0xf1f1ea:0xe7e6df
  const a=group(0,0,len/2,0,q),body=small?4.837:4.528,top=small?3.353:2.901
  const nose=body-len,centre=body/2-len,axle=small?-1.306:-.91
  parkCustom(q,small?'Isuzu cab-over':'International box truck',2.403,len,top,c)
  builtVehicles.at(-1).subject=small?'White cab-over at 317':'International at the side lane'
  box(a,0,.633,-len*.516,1.615,.273,len-.516,black)
  box(a,0,.883,centre,2.391,.18,body,steel)
  box(a,0,top-.041,centre,2.371,.089,body,chrome)
  for(let y of [.943,(top+.943)*.5]){
   box(a,0,y+(top-.943)*.25,centre,2.364,(top-.943)/2,body-.032,trim,'sheet')
  }
  for(let s of [-1,1]){
   for(let edge of [-len,nose])box(a,s*1.161,(top+.897)/2,edge,.104,top-.847,.098,chrome)
   for(let k=0;k<12;k++)box(a,s*1.187,.907,nose-.27-k*body/12,.031,.049,.164,small&&k%2===0?0xae4032:0xc6b19a)
   box(a,s*1.18,top-.082,nose+.049,.084,.057,.042,0xc78239)
   for(let Z of [axle,small?-5.198:-5.994]){
    const r=small?.373:.403
    const h=group(s*(small?.971:1.005),r,Z,0,a)
    for(let [u,R,w,col] of [[0,r,.289,rubber],[.146,r*.711,.039,steel],[.167,.207,.038,rust],[.19,.159,.026,chrome],[.219,.085,.065,black]])
     part(h,tireGeo,u*s,0,0,R,w,R,col).rotation.z=pi/2
    if(Z<-4)part(h,tireGeo,-.298*s,0,0,r,.274,r,black).rotation.z=pi/2
    for(let i=0;i<8;i++)post(h,s*.217,.122*Math.cos(i*pi/4),.122*Math.sin(i*pi/4),.022,.035,rust).rotation.z=pi/2
   }
   box(a,s*.944,.492,-len+.694,.369,.628,.036,rubber)
   box(a,s*.973,.578,-len+.078,.378,.114,.056,0x9c392a)
   box(a,s*.536,.538,-len,.085,.748,.091,iron)
  }
  box(a,0,.24,-len,2.161,.111,.132,small?steel:rust)
  // White evaporator casing, slot vents and the return cable.
  box(a,0,top-.371,nose+.226,1.336,.49,.451,white)
  box(a,0,top-.333,nose+.449,1.298,.327,.027,0x373436)
  for(let i=-10;i<=10;i++){
   const bar=box(a,i*.061,top-.338,nose+.473,small?1.189:.028,small?.007:.347,.035,trim)
   if(small){bar.position.x=0;bar.position.y=top-.333+i*.014}
   else bar.rotation.z=i>0?.266:-.266
  }
  box(a,0,top-.347,nose+.494,small?.347:.091,.328,.022,trim)
  box(a,0,top-.412,nose+.511,1.302,.034,.059,trim)
  if(!small){
   beam(a,[.631,top-.521,nose+.303],[.952,1.949,nose+.356],.022,iron)
   beam(a,[.952,1.949,nose+.356],[1.029,1.338,nose+.312],.022,iron)
   for(let y of [1.116,1.405,1.724])post(a,1.152,y,nose+.064,.069,.047,rust).rotation.x=pi/2
  }
  const roofY=small?2.378:2.136,bow=small?-.159:-1.29,back=nose+.201
  const wind=small?.856:.677
  box(a,0,.986,(back+bow)/2,1.947,.897,bow-back,c)
  box(a,0,roofY-.041,(back+bow-.219)/2,1.937,.124,bow-back-.221,c)
  box(a,0,roofY-.51,back,1.966,.913,.123,c)
  box(a,0,roofY-wind/2-.054,bow-.147,1.786,wind,.072,0x273944,'glass').rotation.x=small?-.141:-.468
  for(let s of [-1,1]){
   const width=bow-back
   box(a,s*.954,roofY-wind*.5-.081,(back+bow-.191)/2,.046,wind,width-.259,0x334349,'glass')
   box(a,s*.938,roofY-.454,back+.121,.114,.906,.178,c)
   box(a,s*.918,roofY-wind*.5-.061,bow-.143,.091,wind+.062,.108,c).rotation.x=small?-.145:-.463
   box(a,s*.991,1.203,back+.279,.044,small?.232:.061,small?.098:.226,black)
   box(a,s*1.062,.418,small?-.516:-2.197,.211,.086,small?.493:1.049,steel)
   const t=bow-.367
   beam(a,[s*.974,1.339,t],[s*1.198,1.393,t],.024,black)
   beam(a,[s*1.198,1.393,t],[s*1.207,1.829,t],.024,iron)
   box(a,s*1.213,1.721,t,.229,small?.473:.29,.122,black)
   box(a,s*1.213,1.721,t-.066,.194,small?.435:.233,.029,0x68757d,'glass')
   for(let k=0;k<7;k++){
    const pt=j=>[s*1.048,.373+.441*Math.sin(j*pi/7),axle+.469*Math.cos(j*pi/7)]
    beam(a,pt(k),pt(k+1),.043,c)
   }
   beam(a,[s*.915,roofY-wind-.068,bow-.024],[s*.233,roofY-wind+.069,bow-.051],.013,black)
  }
  for(let j=-2;j<=2;j++)box(a,j*.341,roofY+.047,bow-.394,.069,.051,.119,0xe39853)
  // Slightly swept bumper ends and a recessed licence plate.
  for(let s of [-1,1]){
   const corner=group(s*1.016,.455,-.095,s*.573,a)
   box(corner,0,0,0,.156,.252,.306,small?trim:steel)
   box(corner,0,.11,.035,.161,.021,.216,chrome)
   box(a,s*.816,.835,.048,.348,.041,.051,chrome)
   const side=group(s*.997,0,0,s*pi/2,a)
   const edge=-s*(back+.129)
   box(side,edge,.981,.008,.013,.828,.012,0x8c8881)
   box(side,-s*(back+.279),1.204,.019,small?.089:.204,small?.185:.045,.037,0x373337)
   box(side,-s*(bow-.487),1.387,.006,.804,.026,.025,0x4f514f)
   if(small){
    box(side,s*.429,.657,.008,.518,.044,.019,0x514f50)
    box(a,s*.593,.452,.077,.176,.078,.012,0x9e632e)
   }else{
    // The front wings extend down to the wheel arch.
    for(let i=0;i<8;i++){
     const pt=j=>[s*1.081,.398+.461*Math.sin(j*pi/8),axle+.492*Math.cos(j*pi/8)]
     const high=j=>[s*.974,1.169,pt(j)[2]]
     face(a,[pt(i),pt(i+1),high(i+1),high(i)],c)
    }
    box(a,s*.913,.797,-.221,.297,.585,.298,c)
    box(a,s*.962,.747,-1.493,.115,.527,.249,c)
    box(a,s*.996,1.124,-1.744,.039,.142,.023,iron)
   }
  }
  box(a,0,.444,.005,2.099,.251,.126,small?white:steel)
  box(a,0,small?.773:1.011,-.09,1.31,small?.284:.697,.127,chrome)
  box(a,0,small?.773:1.011,-.016,1.193,small?.243:.622,.046,black)
  if(small){
   box(a,0,1.085,-.173,1.863,.698,.225,trim)
   for(let j=-1;j<=1;j++)box(a,0,.765+j*.081,.016,1.23,.031,.034,steel)
   decal(a,0,1.116,-.051,.476,.145,'ISUZU','#f0f0ed','#696864')
   box(a,0,1.747,bow-.023,.35,.236,.039,white)
   decal(a,0,1.76,bow+.004,.249,.129,'SALE','#a42828','#f7e3cb')
  }else{
   box(a,0,1.178,-.754,1.96,.409,1.265,c)
   for(let j=-5;j<=5;j++)box(a,j*.106,1.018,.018,.031,.633,.027,steel)
   box(a,0,1.296,.054,.126,.126,.036,chrome).rotation.z=pi/4
   box(a,0,1.296,.076,.083,.083,.017,0xae3929).rotation.z=pi/4
   box(a,0,.455,.079,.899,.153,.029,rust)
   box(a,0,1.629,bow-.009,.399,.169,.071,white)
  }
  for(let s of [-1,1]){
   box(a,s*.816,.833,-.096,.348,.491,.223,chrome)
   for(let y of [.743,.936])box(a,s*.816,y,.025,.319,.133,.041,0xfaf4d9,'glass')
   box(a,s*.916,.834,.051,.123,.052,.04,0xc88a48)
  }
 }
}
