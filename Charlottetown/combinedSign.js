// Street View source: Harveys pylon (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=KIS6MQeMqxD1B9_VXjlgng&heading=245&pitch=0&fov=100
{
 // Double-faced pylons. Shape and colours come from the side-on
 // view from Summer and the diagonal view approaching from Eden.
 const ink=0x303239,brass=0x605b50
 const unit=group(-77.938,0,-10.779,pi/2,p)
 for(let s of [-1,1]){
  let u=s*1.513
  box(unit,u,3.801,0,.384,7.416,.416,ink)
  box(unit,u,.137,0,.541,.156,.597,brass)
  box(unit,u,.259,0,.461,.077,.481,0x39383a)
 }
 box(unit,0,5.104,0,2.901,4.896,.356,ink)
 let cap=part(unit,new T.CylinderGeometry(1,1,.366,35),0,7.231,0,1.705,1,1.291,ink)
 cap.rotation.x=pi*.5
 for(let s of [0,pi]){
  const q=group(0,0,0,s,unit)
  for(let [size,d,c] of [[1.473,.187,0xb7643d],[1.398,.195,0x273d59]]){
   part(q,new T.CylinderGeometry(1,1,.018,35),0,7.187,d,size,1,size*.752,c).rotation.x=pi*.5
  }
  sign(q,0,7.145,.218,2.693,1.057,'#d66835',(g,t)=>{
   g.fillStyle='#17395a';g.fillRect(.025,.09,2.648,.846)
   t('HARVEY’S',1.352,.528,.562,2.49,'#f5e6ca','900')
  })
  sign(q,0,5.635,.217,2.701,1.642,'#a7383e',(g,t)=>{
   t('SWISS',1.347,.513,.526,1.763,'#fff1dd','900')
   t('CHALET',1.36,1.109,.671,2.375,'#faeddf','900')
  })
  decal(q,0,4.542,.201,2.703,.429,'D R I V E   T H R U','#203653')
  sign(q,0,3.498,.197,2.708,1.414,'#e6dfce',(g,t)=>{
   g.fillStyle='rgba(50,50,50,.112)'
   for(let j=1;j<8;j++)g.fillRect(0,j*.176,2.719,.018)
   for(let [i,text] of ['BACK BY POPULAR','DEMAND','OUR THANKSGIVING','SPECIAL'].entries())t(text,1.351,.321+.268*i,.251,2.416,'#262829','900')
  })
 }
 // Low rounded island beside the feather flag.
 let f=group(-76.826,0,-12.093,0,p)
 apronLot(f,-1.03,1.03,-3.747,3.365,0x8da056,'grass',.114)
 for(let s of [-1,1]){
  let z=s<0?-3.72:3.359
  box(f,s*1.073,.078,-.228,.147,.146,7.093,0xd4c7b5,'cement')
  post(f,0,.067,z,1.03,.086,0x8da056,'grass')
  for(let k=0;k<14;k++){
   let a=k*pi/14,b=a+pi/14
   let v=q=>[1.071*Math.cos(q),.123,z+s*1.071*Math.sin(q)]
   beam(f,v(a),v(b),.076,0xd2c5ae)
  }
 }
 const flag=group(-77.057,.104,-14.719,-.39,p)
 let pts=[[0,0],[.051,1.104],[.164,2.142],[.369,3.017],[.747,3.738],[1.114,4.093]]
 for(let i=1;i<pts.length;i++){
  let [a,b]=pts[i-1],[c,d]=pts[i]
  beam(flag,[a,b,0],[c,d,0],.029,ink)
  if(i===1)continue
  face(flag,[[a,b,0],[c,d,0],[1.121,d-.011,-.065],[1.07,b-.158,-.044]],i===2?0x5f8e30:0x8aba46)
 }
 let label=group(.752,2.594,.021,0,flag)
 label.rotation.z=1.348
 channelLetters(label,0,0,.013,1.772,.349,'GOODNESS','#e7eccd','900')
 for(let [y,d,h,c] of [[1.268,.283,.117,0xd99639],[1.391,.312,.062,0x573124],[1.463,.293,.043,0x9fb147],[1.578,.283,.091,0xe2ba63]])box(flag,.667,y,.02,2*d,h,.087,c)
}
