// Street View source: Vent and service loop under the red gable (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9Ga8TDqias9vLdGWU1DJ_Q&heading=50&pitch=14&fov=48.09
// The lower parlour sash has a curtain pulled to the left. At the
// service entry the wires loop back under the rake beside a small vent.
{
 const p=front52,trim=0xefece5,metal=0x91928b
 function sash(q,x,b,w,h,cloth=0){
  const a=group(x,b,.048,0,q)
  box(a,0,h/2,0,w,h,.061,trim)
  box(a,0,h/2,.033,w-.097,h-.099,.017,0xcfc9c2)
  part(a,plane,0,h/2,.044,w-.167,h-.159,1,b>2?0x22344a:0x2e3336,'glass')
  for(let s of [-1,1]){
   box(a,s*(w-.06)/2,h/2,.036,.057,h,.047,trim)
   box(a,0,h/2+s*(h-.051)/2,.048,w+.012,.056,.057,trim)
  }
  box(a,0,h*.5,.054,w-.119,.048,.029,trim)
  box(a,0,.009,.029,w+.045,.023,.114,0xcac5bd)
  if(cloth)for(let j=0;j<6;j++){
   const x=-w/2+.091+j*.048,d=cloth===1?.036*j:.009
   face(a,[[x,h-.089,.046],[x+.046,h-.089,.046],[x+.046-d,.49*h,.046],[x-d,.49*h,.046]],
    cloth===1?(j%2?0x767361:0x5e5e52):(j%2?0xb4b29d:0xa29e89))
   box(a,x-d+.017,h*.277,.046,.029,h*.402,.002,j%2?0x56564a:0x676659)
  }
 }
 sash(p,-.925,.431,1.04,1.45,1)
 sash(p,0,3.173,1.016,1.509)
 const south=group(472.642,0,203.239,0,house52)
 const north=group(472.642,0,196.907,pi,house52)
 sash(south,5.84,.155,1.06,1.384,2)
 sash(south,8.629,3.394,.488,.966)
 sash(north,-4.358,2.468,.742,.714)
 sash(north,-8.896,.266,1.016,1.331)
 box(south,1.916,-.415,.062,.162,.178,.103,trim)
 box(south,1.916,-.415,.122,.137,.085,.022,metal)
 post(south,6.944,1.009,.1,.066,.131,trim).rotation.x=pi/2
 for(let j=0;j<3;j++){
  const a=(j-.5)*tau/3
  beam(south,[6.944,1.009,.159],[6.944+.134*Math.sin(a),1.009+.117*Math.cos(a),.269],.031,0xaba698)
 }
 box(p,0,5.756,.047,.324,.331,.047,trim)
 box(p,0,5.756,.072,.268,.235,.014,0x414447)
 for(let j=0;j<5;j++)box(p,0,5.663+.048*j,.087,.273,.019,.034,0xcfc8bf).rotation.x=.26
 box(p,0,5.756,.107,.018,.242,.022,trim)
 const chase=group(.847,0,.081,0,p)
 box(chase,0,2.39,0,.136,5.909,.109,0xdbd6ce)
 for(let y of [-.381,1.21,2.694,3.91,5.151])box(chase,0,y,.049,.166,.026,.051,metal)
 for(let j of [0,1]){
  const line=t=>[.198-.214*Math.cos(t),5.353-.29*Math.sin(t)+.048*j,.111+.043*j]
  for(let i=0;i<17;i++)beam(chase,line(i*.189),line((i+1)*.189),.009,iron)
  beam(chase,line(3.213),[0,4.958+.041*j,.115],.009,iron)
 }
 box(chase,.014,.656,.092,.329,.448,.176,0x919891)
 box(chase,-.223,.711,.091,.126,.258,.139,0xadb0ae)
 post(chase,.052,.653,.22,.096,.126,0x656460).rotation.x=pi/2
 post(chase,.052,.653,.291,.079,.021,0xc9c5b2).rotation.x=pi/2
}
