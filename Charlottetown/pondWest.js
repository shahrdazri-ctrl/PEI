// Street View source: Loading lane (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=wj0XOYumWz0npnn3gLZ3hg&heading=155&pitch=0&fov=98.48
{
 // Queen approach. The Pond sightline swings north by several metres
 // between the drive-through and the last pair of young maples.
 for(let s of [-1,1]){
  let r=s<0?3.703:3.184,cx=s<0?-238.724:-238.165,cz=pondZ(cx,s)+s*r
  let arc=(a,w,y)=>[cx-Math.sin(a)*w,y,cz-s*Math.cos(a)*w]
  for(let j=0;j<17;j++){
   let a=j*pi/34,b=a+pi/34-.002
   // Pave only the outside of the arc. The centre is turf, running
   // right up to the inner edge of the sidewalk at the signal.
   face(p,[[cx-r-.337,.0373,cz-s*(r+.34)],arc(a,r-.061,.0373),arc(b+.002,r-.061,.0373)],0xd4c9c1,'road')
   face(p,[arc(a,r-1.629,.098),arc(b+.002,r-1.629,.098),[cx,.012,cz]],0xa6a475,'grass')
   face(p,[arc(a,r,.026),arc(b,r,.026),arc(b,r,.127),arc(a,r,.127)],0xaca28d,'cement')
   face(p,[arc(a,r,.127),arc(a,r-.148,.136),arc(b,r-.148,.136),arc(b,r,.127)],0xc4b8a2,'cement')
   face(p,[arc(a,r-.146,.123),arc(b,r-.146,.123),arc(b,r-1.634,.126),arc(a,r-1.634,.126)],0xcfbea7,'cement')
  }
  if(s===1)patch(p,-240.168,cz+1.635,1.671,3.359,0xd9cbb6,'cement',.121)
 }
 for(let x of [-240.279,-238.231])patch(p,x,72.941,.213,9.974,0xe7e2d7,'plain',.052)
 patch(p,-235.989,70.864,.373,4.049,0xe7dece,'plain',.049)
 ribbon(p,-236.02,72.911,-224.956,72.749,.129,0xe6ac50,'plain',.047)
 grate(p,-238.103,69.596)
 signPost(p,-235.979,66.731,0,'POND','QUEEN')
 cornerStop(p,-235.979,66.731,pi/2,true)
 for(let [l,m,t] of [[-238.287,-218.084,4.348],[-209.656,-193.707,1.223],[-187.658,-163.093,1.316],[-152.251,-115.178,5.68]]){
  const count=Math.ceil((m-l)/1.87)
  for(let k=0;k<count;k++){
   let a=l+(m-l)*k/count,b=l+(m-l)*(k+1)/count,n=pondZ(a,1),f=pondZ(b,1)
   let shore=(u,v,x)=>[u,.112,v+x]
   face(p,[shore(a,n,0),shore(b,f,0),shore(b,f,t),shore(a,n,t)],k%2?0x969255:0x979257,'grass')
   for(let v of t>5?[0]:[0,t]){
    face(p,[[a,.026,n+v],[a,.14,n+v],[b,.14,f+v],[b,.026,f+v]],0xa19989,'cement')
    ribbon(p,a,n+v,b-.009,f+v,.157,0xccc0a9,'cement',.139)
   }
  }
  for(let x of [l,m]){
   const u=x===l?1:-1
   for(let i=0;i<12;i++){
    let pt=a=>[x-u*Math.sin(a)*Math.min(t*.5,1.431),.117,pondZ(x,1)+t*.5*(1+Math.cos(a))]
    let a=pt(i*pi/12),b=pt((i+1)*pi/12)
    if(t>4&&x===-115.178||t>4&&x===-152.251)continue
    face(p,[a,b,[x,.117,pondZ(x,1)+t*.5]],0x999859,'grass')
    beam(p,a,b,.066,0xc4b8a2)
   }
  }
 }
 // Side drive at FASTSIGNS
 apronLot(p,-209.894,-207.418,76.641,84.854,0x9c9a55,'grass',.107)
 for(let x of [-209.918,-207.367])box(p,x,.073,81.208,.149,.143,6.882,0xcab8a6,'cement')
 apronLot(p,-220.41,-203.062,75.594,89.368,0xb8afa1,'washed',.0179)
 apronLot(p,-239.253,-214.673,79.033,105.961,0xcbbdb7,'washed',.0222)
 for(let [x,z] of [[-231.228,79.74],[-221.304,78.629]]){
  plant(p,x,z,.827,3.273,0xc49237)
  for(let k of [-1,1])post(p,x+.691*k,.728,z,.023,1.362,0x484b38)
 }
 for(let x of [-192.346,-164.242,-138.368,-117.951])grate(p,x,pondZ(x,-1)+.474)
 // On this side the lights arch out over the road.
 const line=group(0,0,0,pi,p)
 powerRun(line,[[105.726,-61.785,10.98,null],[123.228,-61.741,10.162],[176.599,-64.922,10.646,false,true],[184.116,-64.818,10.47,true,true],[216.842,-66.201,10.531,false,true],[241.779,-60.671,9.943]],[5.39,6.026,8.083,9.224],.667)
 // Paired yellow guy guards by the pedestrian beacon.
 for(let j=0;j<2;j++){
  const foot=[-239.875+1.046*j,.024,60.022+.524*j]
  const anchor=[-241.779,7.264+j*.677,60.671]
  beam(p,foot,anchor,.014,0x56554e)
  beam(p,foot,foot.map((v,i)=>v+(anchor[i]-v)*.304),.039,0xf0c744)
 }
 for(let [x,z] of [[-123.224,61.755],[-177.356,64.351],[-182.715,64.286],[-216.842,66.201]]){
  beam(p,[x,.101,z-2.267],[x,8.667,z],.019,0x605b53)
  beam(p,[x,.148,z-2.267],[x,1.744,z-1.848],.043,0xe2ba47)
 }
 for(let [x,z,h] of [[-177.346,64.871,5.33],[-182.744,64.453,8.728],[-217.713,66.157,6.007]]){
  post(p,x,h/2,z,.135,h,0x8a8573,'barkpole')
  box(p,x,.955,z,.371,1.846,.34,0x656d6d)
  for(let k of [-1,1])post(p,x+.152*k,2.76,z,.035,5.422,0xa29f91)
 }
 box(p,-182.371,1.642,64.53,.847,1.162,.517,0xb6af98)
 for(let x of [-222.271,-201.128,-172.652,-132.029]){
  let points=[[x,pondZ(x)-3.43]]
  for(let j=0;j<23;j++){
   let [a,b]=points.at(-1)
   points.push([a+range(-.247,.25),b+range(.141,.432)])
  }
  pavedPath(p,points,.017,0x6c6153,'plain',.044)
 }
}
