// Street View source: Kent three-way stop (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w6boS6XZhi4bjk7k9bBu8A&heading=174&pitch=-6&fov=93.0
// Eastbound traffic sees paired stops on Kent. The red discs are on the
// reverse of the same panels. The arrows and street blades are offset.
{
 const p=euston,black=0x343031
 function arrow(q,y,dir){
  box(q,0,y,0,.987,.308,.038,black)
  sign(q,0,y,.026,.948,.267,'#232329',(g,t)=>{
   g.fillStyle='#ebe9e0'
   g.beginPath()
   for(let [x,h] of [[.039,.043],[.656,.043],[.656,.009],[.918,.134],[.656,.26],[.656,.224],[.039,.224]])
    g.lineTo(dir?x:.948-x,h)
   g.fill()
   t('ONE WAY',dir?.37:.582,.134,.109,.554,'#232329')
  })
 }
 function blade(q,x,y,a,s){
  const b=group(0,y,0,a,q)
  box(b,x,0,0,1.096,.206,.043,black)
  for(let r of [0,pi])decal(b,x,0,.027*Math.cos(r),1.061,.181,s,'#342d2e','#f3ede0',r)
 }
 for(let [x,z,h,rot,disc] of [[149.44,237.02,2.617,pi,false],[144.412,240.261,2.238,-pi/2,true],
 [144.87,252.046,2.575,-pi/2,true],[160.827,259.877,2.354,0,false]]){
  const q=group(x,0,z,rot,p)
  const tall=z>257
  const top=h+(tall?1.001:.255)
  post(q,0,top*.5,0,.033,top,black)
  cornerStop(group(0,h-2.03,.06,0,q),0,0,0,true)
  box(q,0,h-.573,.04,.342,.386,.024,0x827e75)
  sign(q,0,h-.573,.059,.326,.37,'#eee8df',(g,t)=>{
   for(let [i,s] of ['3','WAY','STOP'].entries())t(s,.163,.074+i*.114,.098,.291,'#9d2724')
  })
  if(disc){
   box(q,0,h,-.043,.786,.788,.038,iron)
   box(q,0,h,-.067,.756,.761,.022,white)
   post(q,0,h,-.09,.359,.026,0xb82726).rotation.x=pi/2
   box(q,0,h,-.112,.644,.103,.018,white)
  }
  if(tall){
   arrow(group(0,0,-.061,pi,q),3.017,false)
   blade(q,-.501,3.538,-pi*.5,'WEYMOUTH')
  }
  recordParcel(q,0,0,.075,.075,false,2)
 }
 const blades=group(144.604,0,239.698,0,p)
 post(blades,0,1.68,0,.029,3.357,black)
 arrow(blades,2.673,true)
 arrow(group(0,0,-.044,pi,blades),2.673,false)
 blade(blades,-.486,3.242,0,'KENT')
 blade(blades,-.498,3.444,pi/2,'WEYMOUTH')
 recordParcel(blades,0,0,.074,.074,false,2)
 const save=seed
 seed=156271
 // Low wooden pole on the corner leans out of the grass towards the road.
 beam(p,[161.206,0,258.755],[160.897,6.654,258.109],.136,0x706054)
 for(let i=0;i<8;i++)beam(p,[161.17+i*.023,.144,258.69],[160.922+i*.023,5.31,258.225],.013,0x897c69)
 box(p,161.162,1.122,258.514,.213,.547,.051,0xe2d9c7)
 recordParcel(p,161.206,258.755,.274,.274,false,2)
 for(let [x,z,h] of [[161.187,231.674,9.284],[180.48,241.173,9.911],[135.142,238.556,9.464]]){
  utility(p,x,z,h)
  if(x<140)continue
  const q=group(x,0,z,x<170?-pi/2:0,p)
  post(q,0,.504,0,.227,1.008,0xb5aaa0,'cement')
  box(q,0,2.118,.161,.287,.494,.047,0xbeb9b0)
  decal(q,0,2.118,.191,.275,.471,'Ⓟ','#ebe6dd','#a32926')
  beam(q,[-.071,2.186,.2],[.071,2.046,.2],.013,0xb32b28)
  post(q,-.45,.063,.152,.181,.099,black)
  for(let j=0;j<6;j++)post(q,-.45,.152+j*.113,.152,.097-.01*j,.114,j%2?0xeee4db:0xe5451c)
 }
 for(let h of [5.392,5.69,6.141,6.419]){
  serviceLine(p,[161.02,h,258.245],[161.187,h+.371,231.674],.353)
  serviceLine(p,[161.02,h,258.245],[183.67,h+.18,253.73],.261)
  serviceLine(p,[161.187,h+.371,231.674],[135.142,h+.192,238.556],.432)
  serviceLine(p,[161.187,h+.371,231.674],[180.48,h+.321,241.173],.252)
  serviceLine(p,[180.48,h+.321,241.173],[192.83,h+.626,238.7],.172)
 }
 for(let [x,z,h,r,c,g] of [[164.476,237.132,13.11,5.889,0x5e6a35,1.82],[178.148,237.732,6.742,2.14,0x586729,.741],
  [175.606,258.813,14.119,6.091,0x84762b,1.87],[147.331,230.365,8.323,2.117,0x88702f,.742]]){
  onSite(p,x,z,(a,b)=>tree(a,b,h,r,c,25,g,.419))
  recordParcel(p,x,z,h*.037*g,h*.037*g,false,2)
 }
 post(p,183.67,.434,253.73,.31,.866,0xa59d8d,'cement')
 post(p,183.57,2.132,253.569,.089,3.191,0xbbbeb6)
 post(p,183.19,.077,253.45,.242,.113,black)
 post(p,183.19,.604,253.45,.064,1.041,0xea5424)
 for(let y of [.827,.99])post(p,183.19,y,253.45,.068,.064,0xe1e2d6)
 hydrant(p,172.29,253.301)
 recordParcel(p,172.29,253.301,.381,.332,false,2)
 for(let [x,z] of [[171.214,252.35],[172.204,252.831]]){
  post(p,x,.382,z,.071,.763,0xae3428)
  post(p,x,.772,z,.075,.147,0x3c5740)
  recordParcel(p,x,z,.145,.145,false,2)
 }
 seed=save
}
