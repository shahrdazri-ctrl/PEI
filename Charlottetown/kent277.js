// Street View source: 277 Kent Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gIVxgpOemsdIIPV7cPIPjQ&heading=308&pitch=7&fov=68.88
// North side of Kent. The vertical datum is shared with the offices.
// The red slopes rise behind the dormer. Their far intersection is
// hidden from the road and follows the chimney and the short east wall.
function kentArchLight(p,x,y,z,r,h,colour){
 const q=group(x,y,z,0,p),sill=0xebeae1
 kentLight(q,0,0,h,r*2,1,2,colour)
 const at=(i,t)=>[t*Math.cos(i*pi/20),h+t*Math.sin(i*pi/20),.128]
 for(let i=0;i<20;i++){
  face(q,[[0,h,.128],at(i,r),at(i+1,r)],colour,'glass')
  beam(q,at(i,r),at(i+1,r),.048,sill)
 }
 for(let s of [-1,1]){
  kentLight(q,s*(r+.139),.001,h,.255,1,2,colour)
  box(q,s*(r+.255),h/2,.142,.057,h,.051,sill)
 }
 box(q,0,.003,.131,2*r+.673,.069,.124,sill)
}
{
 const q=group(213.862,1.2,230.937,-.013,euston)
 const width=11.561,depth=8.747,shale=0x958d84,paint=0xf0ebe3,tile=0xa4523f
 box(q,0,1.765,-depth/2,width-.031,5.919,depth-.04,0x938375,'cement')
 box(q,0,7.622,-depth/2,width,6.064,depth,shale,'cedar')
 box(q,0,4.601,.042,width,.134,.105,0xc8baaa)
 gable(group(-width/2,0,-depth/2,-pi/2,q),depth,width,10.601,3.983,shale,tile)
 for(let s of [-1,1]){
  box(q,0,10.58,s===1?.264:-depth-.26,width+.71,.162,.164,paint)
  box(q,s*5.73,7.592,.062,.137,6.02,.103,paint)
  post(q,s*5.684,7.595,.177,.053,6.24,paint)
  beam(q,[s*5.684,10.665,.322],[s*5.684,10.285,.177],.055,paint)
  beam(q,[s*5.684,4.514,.177],[s*5.684,4.354,.521],.051,paint)
 }
 const dormer=group(.011,0,.093,0,q)
 box(dormer,0,11.765,-.989,2.505,1.596,2.024,shale,'cedar')
 gable(dormer,2.616,2.313,12.528,.822,shale,tile)
 kentArchLight(dormer,0,11.186,.04,.388,1.214,0x5b5951)
 chimneypot(q,-2.924,15.004,-4.794,.662,2.463,0x9c5b47)
 // White divided sashes. The left pair has blinds nearly all the way
 // down. The lower right shades are uneven across the two lights.
 for(let s of [-1,1])for(let j of [-1,1]){
  const x=s*3.392+j*.469
  for(let upper of [false,true]){
   const y=upper?8.861:5.642,h=upper?1.406:1.736
   kentLight(q,x,y,y+h,.921,1,2,0x484948)
   const drop=upper?(s<0?1.259:.944):(s<0?1.511:j<0?.397:.18)
   box(q,x,y+h-.061-drop/2,.111,.773,drop,.014,upper?0xd5cfbd:0xede7d8)
   for(let i=.064;i<drop;i+=.067)box(q,x,y+h-.061-i,.123,.766,.012,.015,0xbeb8ab)
   box(q,x,y+h/2,.137,.857,.049,.024,paint)
  }
 }
 kentLight(q,0,8.841,10.227,.711,2,5)
 const door=group(0,5.015,.032,0,q),dark=0x393332
 box(door,0,1.333,.05,1.805,2.711,.121,paint)
 box(door,0,1.116,.128,.929,2.224,.055,dark,'wood')
 for(let s of [-1,1]){
  for(let j=0;j<3;j++)box(door,.206*s,.392+.718*j,.17,.338,.598,.019,0x453e3c)
  kentLight(door,s*.638,.035,2.197,.268,1,4)
  lightFixture(q,s*1.344,7.117,.168)
 }
 box(door,0,2.396,.129,1.531,.393,.033,0x4f4946)
 for(let i=-2;i<=2;i++)beam(door,[0,2.218,.154],[i*.352,2.574,.154],.012,0xc5b496)
 post(door,-.365,.999,.217,.041,.065,0xc6a775).rotation.x=pi/2
 post(door,.015,1.612,.21,.068,.077,0xb79861).rotation.x=pi/2
 for(let j=0;j<3;j++)box(door,0,1.333-j*.138,.195,.119,.037,.04,0xb19364)
 const east=group(width/2,0,0,pi/2,q)
 kentLight(east,6.694,5.541,7.082,.619,1,2)
 box(east,.913,5.493,.097,.328,.412,.252,0x7e7368)
 post(east,.91,5.542,.263,.131,.144,0xa8a29c).rotation.x=pi/2
 for(let i=0;i<=1;i++){
  post(east,.834+i*.123,7.308,.094,.028,3.582,0x574f47)
  serviceLine(east,[.834+i*.123,9.044,.104],[.04,9.456,.101],.229)
 }
 post(east,4.117,5.178,.103,.061,1.166,0x514941)
 beam(east,[4.117,5.679,.105],[4.117,5.741,.291],.072,iron)
 box(east,4.11,4.742,.141,.145,.217,.192,0x443a33)
 box(q,5.147,5.608,.146,.281,.484,.19,0xc5c1b6)
 post(q,5.145,7.431,.143,.027,3.907,0x68645a)
 for(let j=0;j<2;j++)serviceLine(q,[5.147,9.326+j*.108,.154],[5.817,9.739,.182],.336)
}
