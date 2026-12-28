// Street View source: Hashem’s Variety (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HzExHrZ_ecJ_LvdqBobLlw&heading=266.5&pitch=6&fov=95.86
// Hashem’s at the corner of Cumberland and Fitzroy. Keep the upper
// storey square over the recessed entrance. Coordinates are in metres
// in the local Fitzroy frame, with the gable facing positive Z.
{
 const initial=seed
 seed=249417
 const q=group(294.359,0,112.401,-.0142,euston)
 const west=-4.294,east=4.311,cut=3.216,depth=9.213,eave=5.172,top=10.205
 const pearl=0xe7e9e6,snow=0xf5f4ed,siding=0xdfe3e6,aluminium=0xbfc6c8
 const slate=0x737c86,white=0xf4f4f1,gutter=0xd8dddb,iron=0x414346,soot=0x232326
 const tile=0x616467,blue=0x425f99,zinc=0x949899,brass=0x907351
 const westWall=group(west,0,0,-pi/2,q),eastWall=group(east,0,0,pi/2,q)
 const entry=group(298,0,112,0,euston)
 const wall=(a,b,u,v,h,H,c=siding,m='side')=>box(q,(a+b)/2,(h+H)/2,(u+v)/2,b-a,H-h,v-u,c,m)
 // The foundation is painted bright blue below the shop windows.
 // Separate the dark returns under the flat door hood from the facade.
 wall(west+.023,east-.015,-depth,-1.743,-.13,1.044,0x646566,'cement')
 wall(west+.021,cut-.021,-1.748,-.009,-.126,1.036,blue,'cement')
 wall(west,east,-depth,-1.746,1.024,3.587)
 wall(west,2.745,-1.746,-.382,1.026,3.586)
 wall(west,-2.949,-.383,-.038,1.025,3.592)
 wall(2.766,cut,-.383,-.038,1.026,3.595)
 wall(-2.95,2.767,-.382,-.039,1.027,1.658)
 wall(-2.95,2.767,-.382,-.039,3.226,3.582)
 wall(west,east,-depth,-.039,3.58,5.519)
 // Continuous courses above and below the windows. Share edge
 // positions across the bay breaks for a continuous lighting gradient.
 const edges=[west,-3.922,-3.409,-2.949,-2.374,-1.603,-.98,-.334,.168,.891,1.397,2.142,2.767,cut,3.86,east]
 const heights=[1.031,1.222,1.448,1.658,2.126,2.658,3.226,3.382,3.582,3.851,4.188,4.685,5.242,5.527]
 for(let i=1;i<edges.length;i++)for(let j=1;j<heights.length;j++){
  const a=edges[i-1],b=edges[i],c=heights[j-1],d=heights[j]
  if(c>=1.658&&d<=3.226&&a>=-2.949&&b<=2.767)continue
  if(c<3.582&&a>=cut)continue
  face(q,[[a,c,0],[b,c,0],[b,d,0],[a,d,0]],siding,'side')
 }
 wall(2.745,east,-1.745,-1.657,1.028,3.579,0x35322e,'wood')
 wall(2.744,2.82,-1.661,-.358,1.028,3.579,0x463835,'wood')
 wall(west+.03,cut,-.038,.014,1.016,1.062,aluminium,'plain')
 // Elevation changes below the cladding. Paint chips on the fascia.
 for(let i=0;i<81;i++){
  const x=range(west+.08,cut-.048),y=range(.671,1.019)
  box(q,x,y,-.007,range(.009,.066),range(.007,.032),.01,pick([0x385890,0x747d83,0x607cae]))
 }
 function triangle(w,x,z,r,y,h,col,layers=5){
  for(let j=0;j<layers;j++)for(let i=-layers;i<layers;i++){
   const pt=(a,b)=>[x+r*a*(layers-b)/(layers*layers),y+h*b/layers,z]
   const pts=[pt(i,j),pt(i+1,j),pt(i+1,j+1)]
   if(j<layers-1)pts.push(pt(i,j+1))
   face(w,pts,col,'side')
  }
 }
 const rearGable=group(0,0,-depth,pi,q)
 for(let wall of [q,rearGable])triangle(wall,0,.001,4.318,5.51,4.621,siding,6)
 // Vertical corner boards and lap joints. The lower east corner ends
 // over the diagonally recessed door, below the upstairs sash.
 for(let [x,s,base] of [[west,1,.978],[east,-1,3.587]]){
  box(q,x+.053*s,(base+5.275)/2,-.041,.142,5.275-base,.161,white)
  box(q,x+.114*s,(base+5.241)/2,.037,.021,5.241-base,.024,aluminium)
  box(q,x-.019*s,(base+5.161)/2,-.135,.02,5.161-base,.043,snow)
 }
 for(let i=9;i<=76;i++){
  const y=(i+.5)*2.05/16,r=Math.min(4.165,(10.011-y)*.943)
  for(let x=-r+range(.739,3.421);x<r;x+=range(2.888,4.271)){
   if(y<3.58&&(x>3.195||x>-3.014&&x<2.842&&y>1.598))continue
   box(q,x,y,.002,.008,.12,.007,pick([0xa2acb0,0xb6bfc5,0xc3c4c6]))
  }
 }
 // INCLUDE hashemRoof
 // INCLUDE hashemRear
 // INCLUDE hashemWindows
 // INCLUDE hashemDormer
 // INCLUDE hashemGlass
 // INCLUDE hashemDisplay
 // INCLUDE hashemSign
 // INCLUDE hashemPump
 // INCLUDE hashemPower
 // INCLUDE hashemService
 // INCLUDE hashemSteps
 // INCLUDE hashemPorch
 // INCLUDE hashemDoor
 // INCLUDE hashemWing
 // INCLUDE hashemGrocery
 // INCLUDE hashemBillboard
 // INCLUDE hashemRamp
 // INCLUDE hashemHose
 // INCLUDE hashemPaving
 // INCLUDE hashemConduit
 // INCLUDE hashemStair
 // INCLUDE hashemLanding
 // INCLUDE hashemGarage
 // INCLUDE hashemGate
 recordParcel(q,(west+cut)/2,-.876,cut-west,1.752,false,1)
 shade(q,0,-6.99,10.653,16.118)
 seed=initial
}
