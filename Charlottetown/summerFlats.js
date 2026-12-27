// Street View source: Summer flats (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0EKe2IQisRT2lneO9kmDBQ&heading=104&pitch=4&fov=79.98
// Shuttered flats on the south side of Summer. The long front is broken
// by a projecting gable and a pair of gabled canopies. Timber decks return
// around the three short side bays, above beds on the sloping lawn.
function apartmentRail(p,x,y,z,w,rot=0,col=0xe4e2dc){
 const q=group(x,y,z,rot,p),n=Math.ceil(w/.132)
 for(let h of [.121,1.009])box(q,0,h,0,w+.062,.047,.058,col)
 for(let j=0;j<=n;j++){
  let u=w*(j/n-.5),b=j%n===0?.057:.019
  box(q,u,.561,0,b,.909,b,col)
 }
}
function upperPorch(p,x,z,large=false,canopy=false){
 const q=group(x,0,z,0,p),w=large?3.167:2.991,t=large?1.822:1.557
 for(let side of [-1,1]){
  let xx=side*(w*.5-.046),high=canopy?9.403:6.711
  box(q,xx,(high+.716)*.5,t-.069,.115,high-.716,.112,0x817461,'wood')
  box(q,xx,.639,t-.067,.149,.789,.163,0x938a7e,'cement')
 }
 for(let y of [3.925,6.666]){
  box(q,0,y-.061,t*.5,w,.106,t,0x9e8367,'wood')
  box(q,0,y-.114,t,w+.073,.25,.086,0xac9173,'wood')
  for(let j=-4;j<=4;j++)box(q,j*w*.093,y-.16,t*.5,.059,.205,t-.022,0x7e654b,'wood')
  for(let side of [-1,1]){
   apartmentRail(q,side*(w*.5-.052),y,t*.5,t-.087,pi*.5)
   box(q,side*w*.5,y-.149,t*.5,.066,.228,t,0x8c775c,'wood')
  }
  apartmentRail(q,0,y,t-.047,w-.099)
  if(y<5&&large){
   box(q,.693,y+.209,1.034,.647,.079,.513,0x393332)
   for(let u of [.393,1.007])post(q,u,y+.446,1.181,.044,.887,iron)
   box(q,.714,y+.808,1.194,.748,.284,.064,0x554c42,'wood')
  }
 }
 if(canopy){
  let g=group(0,0,t+.103,0,q)
  gable(g,w+.116,t+.309,9.342,1.146,0xbba58d,0x686568)
  box(g,0,9.258,-t/2,w+.187,.172,t+.341,0xe0d9cb)
 }
}
function splitSash(p,x,y,z,n=1,air=false,shutter=true){
 let q=group(x,y,z,0,p),w=n===2?1.508:.777,h=1.233
 pane(q,0,0,.009,w,h,n)
 for(let k=0;k<n;k++){
  const xx=-w*.5+(k+.5)*w/n
  for(let s of [-1,1])box(q,xx+s*w/(6*n),.304,.146,.018,.573,.018,white)
  box(q,xx,.299,.139,w/n-.056,.02,.02,white)
 }
 if(shutter)shutterPair(q,0,0,.016,w,h,0x31353d)
 if(air){
  box(q,.363,-.478,.264,.532,.332,.357,0xdad7ca)
  box(q,.366,-.471,.463,.453,.271,.023,0x797973)
  for(let k=0;k<7;k++)box(q,.368,-.583+.0363*k,.489,.439,.015,.019,0xc3bcb2)
 }
 return q
}
{
 const p=summerW,save=seed
 seed=15161823
 const a=group(-147.872,0,10.856,pi+.006,p)
 const c=0xc8af96,c2=0x9c7e66,trim=0xe5e3dc,slate=0x626164,depth=17.343,ww=32.667
 function blockFrame(q,w,d){
  box(q,0,.401,-d*.5,w+.035,.784,d+.042,0xc1b198,'cement')
  box(q,0,2.174,-d*.5,w,2.862,d,c2,'side')
  box(q,0,3.639,-d*.5,w+.061,.223,d+.066,trim)
  box(q,0,6.471,-d*.5,w,5.531,d,c,'side')
  box(q,0,9.233,-d*.5,w+.515,.228,d+.441,0xe0dacb)
  for(let x of [-1,1])for(let z of [0,-d])box(q,x*w*.5,5.079,z,.067,8.322,.085,0xb09b84)
 }
 blockFrame(a,ww,depth)
 const cornice=group(ww/2,0,-depth*.5,pi/2,a)
 gable(cornice,depth+.211,ww,9.235,2.817,c,slate)
 const side=group(18.413,0,-8.578,pi/2,a)
 blockFrame(side,12.314,2.082)
 gable(side,12.373,6.185,9.242,2.521,c,slate)
 let far=group(-17.917,0,-8.65,-pi/2,a)
 blockFrame(far,12.033,1.597)
 gable(far,12.096,5.818,9.235,2.47,c,slate)
 function returnWing(front,rear=false){
  let bay=group(-5.466,0,.993,0,front)
  blockFrame(bay,9.025,1.055)
  gable(bay,9.178,7.674,9.287,2.773,c,slate)
  let g=group(5.852,0,.213,0,front)
  gable(g,9.568,7.766,9.31,2.691,c,slate)
  for(let sx of [-9.951,-1.017,16.357]){
   let z=sx>0?.099:1.122
   let run=group(sx,0,z,0,front)
   post(run,0,5.033,0,.058,8.588,0xd6d1c6)
   beam(run,[0,1.054,0],[0,.732,.483],.064,0xe1d8c9)
   beam(run,[0,.73,.477],[0,.608,.901],.07,0xe4ded6)
  }
  for(let x of [-14.627,-11.23,-7.426,-3.69,.538,4.072,7.208,11.266,14.477]){
   const covered=x===11.266,project=x===-7.426||x===-3.69,under=x===-11.23||x===.538
   for(let k=0;k<3;k++){
    let y=2.302+k*2.734,openings=project||covered?2:1
    if(covered||under&&k>0){
     if(under&&k===2&&x<0)splitSash(front,x,y,.044,1,false)
     else{
      let f=group(x,y-.107,.064,0,front)
      pane(f,0,0,0,covered?1.77:1.183,2.041,2,trim,true)
      box(f,0,-1.072,.067,covered?1.844:1.337,.041,.283,trim)
     }
    }else splitSash(front,x,y,project?1.019:.028,openings,project&&x>-5&&k<2&&!rear)
   }
  }
  for(let x of [-11.397,.604,11.253])upperPorch(front,x,.113,x>5,x>5)
  for(let x of [-13.354,-8.233,2.788,8.877,13.061]){
   let f=group(x,0,x< -6&&x> -10?1.087:.115,0,front)
   box(f,0,6.113,0,.163,.173,.084,0xf0eee1)
   box(f,.332,6.117,-.011,.094,.126,.099,0xd4c8ba)
   if(x===-13.354||x===8.877)lightFixture(f,-.748,6.051,.072)
  }
 }
 returnWing(a)
 let rev=group(0,0,-depth,pi,a)
 returnWing(rev,true)
 for(let sideWall of [side,far]){
  for(let x of [-3.689,0,3.609])splitSash(sideWall,x,7.834,.082,1)
  for(let x of [-6.206,6.201])drain(sideWall,x,9.272)
 }
 for(let x of [-3.41,2.934])for(let y of [2.39,5.126])splitSash(far,x,y,.01,1)
 // The entry wing has a lower dark roof, a small louvred cupola,
 // a stone skirt, three white-framed windows and an open porch.
 const doorBay=group(.791,0,3.818,0,side)
 gable(doorBay,9.786,3.882,3.769,1.544,c,0x47454a)
 box(doorBay,0,3.673,-1.959,9.793,.175,4.259,white)
 box(doorBay,1.562,.961,-1.909,6.426,1.918,3.82,0xb4a391,'block')
 box(doorBay,1.562,2.738,-1.909,6.428,1.662,3.82,c2,'side')
 box(doorBay,1.559,1.922,.006,6.519,.088,.183,0xdeceb5)
 for(let x of [-1.011,1.303,3.599])splitSash(doorBay,x,2.627,.054,1,false,false)
 for(let z of [-.258,-3.396])box(doorBay,-4.511,2.131,z,.232,3.022,.232,white)
 box(doorBay,-3.321,.406,-1.965,3.441,.754,3.934,0xc2b69d,'cement')
 box(doorBay,-2.987,1.237,.011,2.794,.841,.174,0xb4a391,'block')
 let doorFace=group(-1.674,0,-1.819,-pi/2,doorBay)
 arcade(doorFace,0,0,2.577,3,[1],{base:.821,high:3.331,head:2.2,trim:0x43392e})
 apartmentRail(doorBay,-4.877,.733,-.861,1.649,pi/2)
 apartmentRail(doorBay,-4.903,.723,-3.446,.679,pi/2)
 rampCanopy()
 function rampCanopy(){
  const vent=group(-2.783,4.633,-1.693,0,doorBay)
  box(vent,0,.27,0,1.073,.692,1.083,c)
  for(let k=0;k<4;k++){
   let slats=group(0,0,0,k*pi*.5,vent)
   box(slats,0,.289,.543,.793,.427,.035,0x58534d)
   for(let j=0;j<5;j++)box(slats,0,.134+.076*j,.565,.801,.035,.036,0xb9afa3)
   face(slats,[[-.683,.613,.683],[0,1.057,0],[.683,.613,.683]],0x494747,'roof')
   box(slats,0,.597,.612,1.294,.068,.073,white)
  }
  box(vent,0,.006,0,1.217,.119,1.189,0xf2ebe2)
 }
 // INCLUDE summerCourt
 seed=save
}
