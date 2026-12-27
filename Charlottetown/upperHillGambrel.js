// Street View source: Gambrel and enclosed porch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=-F_rdGgy3Ls36NonCXs2fg&heading=60&pitch=6&fov=100
// Double-hung windows with upper muntins on the white gambrel.
{
 const a=group(-112.654,0,9.656,pi,p)
 const linen=0xece9e2,band=0xe5ddca
 gambrel(a,7.169,11.929,3.514,4.267,linen,0x575453,.366,.618,.238)
 function sash(wall,x,y){
  pane(wall,x,y,.057,.77,1.503,1,band)
  box(wall,x,y,.174,.043,1.48,.026,band)
  box(wall,x,y+.358,.173,.735,.034,.03,band)
  box(wall,x,y+.831,.123,1.049,.09,.13,band)
  box(wall,x,y-.822,.145,.973,.116,.147,band)
  for(let k of [-1,1])box(wall,x+k*.423,y,.125,.081,1.567,.096,band)
 }
 for(let x of [-1.655,1.784])for(let y of [2.407,5.157])sash(a,x,y)
 pane(a,.061,6.738,.032,.482,.588,1,band,true)
 box(a,1.759,4.636,.213,.623,.302,.436,0x676661)
 for(let j=0;j<5;j++)box(a,1.758,4.555+.039*j,.439,.559,.015,.018,0xa8a4a0)
 meterRail(a,.752,2.098,2,6.23)
 beam(a,[.635,6.237,.136],[.41,6.211,.36],.048,0x716b5c)
 for(let j=0;j<4;j++)post(a,.525+.069*j,6.134,.334,.047,.087,graphite)
 for(let k of [-1,1]){
  const d=group(k*3.247,0,-7.854,k*pi*.5,a)
  box(d,0,4.928,-1.131,3.339,2.898,2.254,linen,'side')
  box(d,0,6.415,-1.031,3.615,.179,2.788,0x828483,'roof').rotation.x=.165
  box(d,0,6.121,.301,3.632,.217,.164,white)
  sash(d,.286,4.835)
  let st=group(4.075*k,0,-.028,0,a)
  let span=k<0?1.577:1.105
  box(st,0,.498,-3.016,span,.953,6.051,linen,'side')
  box(st,0,1.856,-3.016,span,1.982,6.051,0xd7d1c1,'side')
  let top=group(0,3.065,-3.157,0,st)
  top.rotation.z=-.386*k
  box(top,0,0,0,span+.698,.13,6.783,0x545251,'roof')
  box(top,0,0,3.402,span+.755,.155,.114,white)
  box(top,(span*.5+.309)*k,-.02,0,.12,.115,6.905,white)
  const line=group(k*span*.5,0,-3.026,k*pi*.5,st)
  for(let j=-2;j<=2;j++){
   let u=j*1.097
   pane(line,u,1.891,.044,.945,1.382,2,white,true)
   box(line,u,1.896,.168,.054,1.444,.035,white)
  }
  for(let s of [-1,1])box(st,s*(span*.5-.04),1.733,.034,.129,2.122,.111,white)
  if(k>0){pane(st,0,1.894,.037,.856,1.291,2,white,true);continue}
  // White fretwork inside the storm door. The stair runs along the drive.
  let doorS=group(-.073,0,.096,0,st)
  box(doorS,0,1.764,0,1.033,2.174,.142,white)
  box(doorS,0,1.971,.089,.857,1.612,.078,0x67655e,'glass')
  for(let s of [-1,1])for(let t of [-1,1]){
   let u=s*.413,y=1.974+t*.797
   for(let j=0;j<7;j++){
    let pt=i=>[u-s*.26*(1-Math.cos(.5*pi*i/7)),y-t*.26*(1-Math.sin(.5*pi*i/7)),.148]
    beam(doorS,pt(j),pt(j+1),.021,white)
   }
   beam(doorS,[u-.049*s,y-.128*t,.156],[u-.138*s,y-.048*t,.156],.029,white)
  }
  lightFixture(doorS,-.647,2.301)
  decal(doorS,-.677,1.893,.169,.162,.141,'72','#efe9dc','#373735')
  for(let j=0;j<4;j++){
   let h=.744-j*.188,z=j===0?.323:.517+.283*j
   box(doorS,0,h*.5,z,1.329,h,j===0?.827:.317,0xa95745,'redBlock')
   box(doorS,0,h,z,1.408,.06,j===0?.842:.341,0xb46a54,'cement')
  }
  shade(doorS,0,.77,3.116,3.571)
 }
 for(let x of [-3.362,-2.642]){
  for(let j=0;j<7;j++)box(a,x,.108+.067*j,.726,.623,.042,.036,0x95795d,'wood')
  for(let k of [-1,1])box(a,x+k*.268,.269,.689,.053,.521,.061,ash)
  box(a,x,.279,.464,.536,.438,.423,0x644137,'wood')
  floweringBorder(a,[[x-.146,.407],[x+.199,.582]],.824,.314,0x5c692c,[0xb5789a,0xc399bc,0xeca9db])
 }
 for(let s of [-2.119,-.312,.406,2.74])gardenFringe(a,[s-.109,.381],[s+.186,.532],.297,.721,153,[0x4a5628,0x6a7823])
 floweringBorder(a,[[-3.722,.85],[-2.132,.968],[-1.96,.518]],.416,.537,0x4f662e,[0xc65454,0xda6776,0x8f3948])
 apronLot(p,-107.736,-104.283,6.483,19.527,0xf1e7d9,'lot')
 privacyPanels(p,-109.379,24.411,0,5.458,1.936,0xa1846a)
 container(p,-106.844,18.354,0x4d7047)
 container(p,-106.012,18.356,0x252731)
 for(let s of [0,.63])apronLot(p,-119.111+s,-118.764+s,7.957,18.522,0xd6b8a1,'cement')
 grove(p,[[-106.913,23.307,15.753,3.167,0x456527],[-103.218,26.716,13.086,2.713,0x4a601d],[-121.419,22.041,11.75,3.945,0x446126]])
}
