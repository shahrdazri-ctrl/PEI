// Street View source: 43 Pond Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=KT8NR2aRgg2o-wFNNwjdBQ&heading=335&pitch=5&fov=87.27
// Pond runs between two parking areas. Its northern edge tracks three
// rows of storefronts. The grass strip on the south stops at the shared
// entrance. The centreline bends gently between the two observed axes.
const pondLine=[[-247.431,73.251,4.577],[-241.212,72.998,4.532],[-235.727,72.899,4.169],[-215.531,72.681,4.061],[-198.327,72.022,4.109],[-180.26,71.66,4.112],[-168.332,70.959,4.071],[-158.732,70.176,4.039],[-147.821,69.443,4.081],[-138.882,68.797,4.052],[-129.018,68.139,4.018],[-104.728,66.629,3.895],[-69.533,66.154,3.89],[-54.017,65.702,4.041],[-39.772,64.371,4.301],[-19.334,63.483,4.412],[-10.693,62.166,4.627],[-5.883,61.692,5.773],[1.162,61.683,5.056]]
function pondZ(x,s=0){
 let i=1
 while(i<pondLine.length-1&&pondLine[i][0]<x)i++
 let [a,u,w]=pondLine[i-1],[b,v,t]=pondLine[i]
 return u+s*w+((v-u)+s*(t-w))*(x-a)/(b-a)
}
{
 const p=summerW,save=seed
 seed=4921614
 let start=-242.514,end=-5.124
 for(let k=1;k<pondLine.length-1;k++){
  let a=Math.max(start,pondLine[k-1][0]),b=k===pondLine.length-2?end:pondLine[k][0]
  let yy=.0366
  face(p,[[a,yy,pondZ(a,1)],[b,yy,pondZ(b,1)],[b,yy,pondZ(b,-1)],[a,yy,pondZ(a,-1)]],0xd7cdc4,'road')
  for(let j of [-1,1]){
   let y=.029
   face(p,[[a,y,pondZ(a,j)-j*.11],[b,y,pondZ(b,j)-j*.11],[b,y,pondZ(b,j)+j*.566],[a,y,pondZ(a,j)+j*.566]],0x948477,'washed')
  }
 }
 for(let u=-238.653;u< -7.3;u+=1.593){
  let v=Math.min(-6.502,u+1.58)
  let near=pondZ(u,-1),far=pondZ(v,-1),width=1.527
  let y=u<-54.871&&u>-72.165||u<-126.887&&u>-135.933||u<-169.455&&u>-175.239||u<-186.988&&u>-195.598||u<-201.091&&u>-211.921?.059:.119
  face(p,[[u,y,near],[u,y+.01,near-width],[v,y+.01,far-width],[v,y,far]],pick([0xdacab4,0xd6c3af,0xddd0c1]),'cement')
  face(p,[[u,y+.01,near-width],[u,.011,near-width],[v,.011,far-width],[v,y+.01,far-width]],0x938870,'cement')
  face(p,[[u,y,near],[v,y,far],[v,.027,far],[u,.027,near]],0xa1998d,'cement')
  ribbon(p,u,near,v,far,.153,0xd8c8b5,'cement',y+.014)
  if(u>-40.258||u<-66.034&&u>-107.89){
   let a=pondZ(u,1),b=pondZ(v,1),w=u> -40.258?1.147:3.034
   let points=[[u,.096,a],[u,.096,a+w],[v+.013,.096,b+w],[v+.013,.096,b]]
   face(p,points,0xafac7b,'grass')
   for(let j of [0,w]){
    face(p,[[u,.018,a+j],[u,.131,a+j],[v,.131,b+j],[v,.018,b+j]],0xaea69a,'cement')
    ribbon(p,u,a+j,v,b+j,.151,0xc9b9a4,'cement',.131)
   }
  }
 }
 // INCLUDE pondWest
 // The avenue surface changes width at the south return.
 for(let s of [-1,1]){
  const cx=-8.927,cz=s<0?54.437:70.311,r=s<0?2.915:3.615
  const curb=(a,d,y)=>[cx+d*Math.sin(a),y,cz-s*d*Math.cos(a)]
  apronLot(p,cx-.012,-5.125,cz,cz-s*(r+.413),0xd7cfc6,'road',.0371)
  for(let i=0;i<14;i++){
   let a=i*pi/28,b=a+pi/28-.001
   face(p,[curb(a,r,.032),curb(a,r,.105),curb(b,r,.105),curb(b,r,.032)],0xb5a897,'cement')
   face(p,[curb(a,r,.105),curb(b,r,.105),curb(b,r-.163,.115),curb(a,r-.163,.115)],0xc9c0b0,'cement')
   face(p,[curb(a,r-.162,.103),curb(b,r-.162,.103),curb(b,r-1.39,.108),curb(a,r-1.39,.108)],0xd0c6ba,'cement')
  }
 }
 for(let x of [-6.287,-8.192])patch(p,x,61.928,.195,10.852,0xe7e1d3,'plain',.051)
 for(let a=-32.712;a<-7.2;a+=2.511)ribbon(p,a,pondZ(a),a+2.517,pondZ(a+2.517),.117,0xd7a049,'plain',.047)
 patch(p,-8.889,pondZ(-8.889)+2.336,.281,4.362,0xe1dbc5,'plain',.052)
 cornerStop(p,-7.674,67.249,-pi/2)
 signPost(p,-7.584,56.812,0,'UNIVERSITY','POND')
 for(let x of [-14.07,-33.17,-68.635,-75.717,-89.133])grate(p,x,pondZ(x,-1)+.544)
 // Northern parking and the freestanding bilingual sign
 apronLot(p,-62.583,-7.984,42.271,61.667,0xd4c2ad,'washed',.0184)
 apronLot(p,-65.664,-57.016,12.191,55.297,0xc6b9af,'washed',.0213)
 apronLot(p,-15.556,-8.641,51.409,56.498,0x9fa36a,'grass',.097)
 const q=group(-11.678,0,52.584,-.015,p)
 for(let u of [-1.379,1.374]){
  box(q,u,1.723,0,.53,3.519,.776,0x474843,'tin')
  box(q,u,.112,0,.632,.197,.938,0x8b8581,'cement')
 }
 box(q,0,3.283,0,3.273,.447,.771,0x464944)
 box(q,0,2.539,0,2.292,1.051,.633,0x727371)
 for(let s of [0,pi]){
  channelLetters(q,0,2.744,.331*(s? -1:1),1.871,.247,'PEI LIQUOR','#f7f3e4','bold',4,s)
  channelLetters(q,0,2.341,.331*(s?-1:1),2.141,.235,'ALCOOL Î.-P.-É.','#f9efdf','bold',4,s)
 }
 hydrant(p,-12.937,54.081)
 post(p,-13.951,.594,52.331,.303,1.081,0x6a7473)
 post(p,-13.951,1.067,52.331,.332,.243,0x9b9e98)
 for(let [x,z] of [[-25.142,57.006],[-33.118,57.05],[-41.167,57.268],[-51.424,56.494]])rectangularLamp(p,x,z,6.683,x>-32?pi:0)
 stallRow(p,-16.912,54.544,12,2.722,5.401,pi,0xd2aa5e)
 const bed=group(-35.776,0,35.271,0,p)
 box(bed,0,.12,0,13.375,.224,1.078,0xb5a698,'cement')
 box(bed,0,.233,0,13.111,.217,.879,0x655442)
 for(let i=0;i<16;i++)plant(bed,-6.211+i*.812,.118,.508,range(.597,1.183),pick([0x5a7239,0x753831,0x7d844c]))
 for(let x of [-45.071,-48.459,-52.892])plant(bed,x+35.776,.032,.931,2.761,0x405832)
 floweringBorder(bed,[[-6.235,.327],[6.418,.344]],.297,.653,0x4a6e32,[0xcd642e,0xebbe4e,0xeee4cb])
 box(p,-47.056,.582,35.026,16.921,1.112,.287,0xbcac9d,'cement')
 box(p,-55.42,.602,24.565,.242,1.194,20.912,0xaa9786,'cement')
 // The Pond face of the restaurant has two small takeout windows
 // and one sign on the blank light-coloured wall.
 const side=group(-39.76,0,33.411,0,p)
 box(side,0,2.984,-.116,20.611,5.937,.508,0xdfccaa,'redBlock')
 box(side,0,5.98,-.177,20.776,.129,.682,0xb3aaa2)
 channelLetters(side,-2.113,4.461,.221,2.331,.657,'SWISS','#ac2a27','900',7)
 channelLetters(side,-2.113,3.754,.219,3.011,.835,'CHALET','#ac2c29','900',6)
 channelLetters(side,-2.113,3.121,.214,2.948,.169,'ROTISSERIE & GRILL','#4e3028','900',5)
 for(let u of [4.221,7.623]){
  arcade(side,u,.146,1.011,1,[],{base:1.326,high:2.544,head:1.16,trim:0x474034})
  box(side,u,1.29,.207,1.209,.114,.371,0x857561)
 }
 // Utility lines continue down the edge of the approach.
 powerRun(p,[[-57.516,58.388,9.823],[-105.726,61.785,10.98,true,true]],[5.391,8.084,9.229],.567)
 for(let k=0;k<4;k++)serviceLine(p,[-105.726,6.174+k*.296,61.785],[-112.93,4.929+.152*k,53.124],.262+.084*k,.018)
 seed=save
}
