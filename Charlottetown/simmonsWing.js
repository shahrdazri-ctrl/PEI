// Street View source: West Wing windows on Grafton (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HyUyY5bu6oDXZQ94wNQTsQ&heading=333&pitch=15&fov=66.67
// Holland College, west wing. In the old academic block the sash bars
// stop at the meeting rail. Work inward from the face of the brick.
// The sill, inner frame and blind occupy separate planes in each reveal.
const simmonsBrick=0x995841,simmonsTrim=0xe9e5da,simmonsStone=0xc5b7a2
function simmonsBand(p,a,b,y,h=.284,depth=.099){
 const n=Math.ceil((b-a)/1.309)
 for(let i=0;i<n;i++)box(p,a+(i+.5)*(b-a)/n,y,.021,(b-a)/n-.009,h,depth,
  [0xc5b7a2,0xcbbca8,0xbeb09e,0xcfbfaa,0xc6b6a2][i%5],'cement')
}
function simmonsPier(p,x,w,low,top){
 const h=top-low
 box(p,x,(low+top)/2,.066,w,h,.19,simmonsStone,'cement')
 for(let y=low+1.29;y<top-.56;y+=1.34)box(p,x,y,.162,w,.011,.005,0x8a7f72)
 for(let [y,height,depth] of [[low,.125,.183],[top-.742,.159,.186],[top-.643,.053,.237],[top-.587,.059,.202]])
  box(p,x,y,depth/2,w+.048,height,depth,0xd3c4b1,'cement')
}
// Each width in 'panes' gives a separate sash. Very wide centre lights
// have more vertical divisions in the top pane than the narrow flanks.
function simmonsSash(p,x,y,w,h,panes=[1,1],blinds=[],key=false,recess=false){
 const frame=simmonsTrim,rail=h*.395
 const a=group(x,y,0,0,p)
 box(a,0,h*.5,-.175,w+.014,h+.018,.039,recess?0x0c0e10:0x3e2c23)
 box(a,0,-.056,-.041,w+.168,.112,.298,simmonsStone,'cement')
 box(a,0,-.112,.079,w+.108,.021,.045,0x897967)
 const total=panes.reduce((n,k)=>n+k,0)
 let left=-w/2
 for(const [i,ratio] of panes.entries()){
  const width=w*ratio/total,u=left+width/2
  // In the deeper openings at the centre, the dark backing
  // shows through the glass. The blinds can cover just a strip
  // at the foot of the upper light in the north pair.
  if(recess){
   const tint=y>9?0x25343d:0x131b22
   for(const [lo,hi,z] of [[.022,rail,-.138],[rail,h-.015,-.131]])
    part(a,plane,u,(lo+hi)/2,recess==='roller'?-.096:z,width-.036,hi-lo,1,tint,'displayGlass')
  }else part(a,plane,u,h/2,-.131,width-.036,h-.03,1,h<2?0x1f2832:y>9?0x27384b:0x171f2b,'glass')
  const [drop,start]=Array.isArray(blinds[i])?blinds[i]:[blinds[i]||0,0]
  if(drop>0){
   // Paired roller shades on the low wings sit behind the glazing.
   // The reflected light continues across the fabric and the hem.
   const roller=recess==='roller'
   const fabric=roller?(i%2?0x8094a0:0x788e99):(i%2?0x687380:0x707980)
   box(a,u,h-(drop+start)*.5,-.12,width-.054,drop-start,.012,fabric)
   for(let j=1;j<(drop-start)/.088;j++)box(a,u,h-start-j*.088,-.11,width-.074,.006,.007,roller?0x667984:0x505458)
   box(a,u,h-drop,-.106,width-.062,.018,.022,0x949391)
  }
  if(i)box(a,left,h*.5,-.065,recess?.096:.079,h,.098,frame)
  const m=width>1.032?3:2
  for(let j=1;j<m;j++)box(a,left+j*width/m,(rail+h)/2,-.082,.019,h-rail,.023,frame)
  for(let j=1;j<4;j++)box(a,u,rail+(h-rail)*j/4,-.084,width-.049,.019,.024,frame)
  left+=width
 }
 for(let d of [-1,1]){
  box(a,d*(w/2-.027),h*.5,-.074,.059,h,.14,frame)
  box(a,d*(w/2-.051),h*.5,-.022,.022,h,.034,0xd4d0c5)
 }
 for(let v of [.031,rail,h-.033])box(a,0,v,-.059,w-.051,v===rail?.082:.064,.091,frame)
 const n=Math.ceil((w+.097)/.087)
 box(a,0,h+.146,.003,w+.127,.274,.017,0x925340)
 for(let j=1;j<n;j++)box(a,(w+.111)*(j/n-.5),h+.146,.013,.009,.269,.009,0xc49a7c)
 if(key)face(a,[[-.071,h,.021],[.071,h,.021],[.116,h+.326,.021],[-.116,h+.326,.021]],simmonsStone,'cement')
}
// Cut the masonry around the sashes, including the outer jambs.
// Rows are [sill, height, openings, keystones].
function simmonsWall(p,left,right,bottom,top,rows){
 function brick(a,b,y,k){
  if(b-a>.001&&k-y>.001)box(p,(a+b)*.5,(k+y)*.5,-.133,b-a,k-y,.266,simmonsBrick,'faceBrick')
 }
 let base=bottom
 for(let [y,h,openings,key] of rows){
  brick(left,right,base,y)
  let prev=left
  for(let [x,w,panes,blind,recess] of openings){
   brick(prev,x-w/2,y,y+h)
   simmonsSash(p,x,y,w,h,panes,blind,key,recess)
   prev=x+w/2
  }
  brick(prev,right,y,y+h)
  base=y+h
 }
 brick(left,right,base,top)
}
function simmonsArch(p,x,rad,y){
 // A blind arch, a shallow recess with a soldier course on its edge.
 const q=group(x,y,0,0,p)
 const at=(t,r,depth)=>[r*Math.sin(t),r*Math.cos(t),depth]
 for(let j=-17;j<=17;j++){
  const a=(j-.5)*pi/35,b=(j+.5)*pi/35
  face(q,[at(a,rad,.007),at(b,rad,.007),at(b,rad+.247,.009),at(a,rad+.247,.009)],0x793e30)
  face(q,[at(a+.003,rad,.019),at(b-.003,rad,.019),at(b-.003,rad+.247,.02),at(a+.003,rad+.247,.02)],j%3?0x99543f:0x914e3b)
  // The underside casts a thin curved shadow over the inset bricks.
  face(q,[at(a,rad,.02),at(b,rad,.02),at(b,rad-.039,.004),at(a,rad-.039,.004)],0x4b332b)
  face(q,[at(a,rad-.039,.004),at(b,rad-.039,.004),at(b,rad-.086,.003),at(a,rad-.086,.003)],0x733c31)
 }
 // The small raised ornament is indistinct in the tree shade.
 box(q,0,2.849,.047,.53,1.036,.134,simmonsStone,'cement')
 box(q,0,2.598,.099,1.024,.176,.193,simmonsStone,'cement')
 box(q,0,2.302,.054,.177,.427,.148,simmonsStone,'cement')
 post(q,0,2.978,.144,.274,.122,0xbaa994,'cement').rotation.x=pi/2
 for(let s of [-1,1])beam(q,[.5*s,2.676,.143],[.234*s,2.821,.143],.076,simmonsStone)
}
{
 const p=group(0,1.2,346.273,0,euston)
 const start=183.298,end=223.327,x=203.118,clay=simmonsBrick
 // The end projections stand proud of the central bank on Grafton.
 // Leave the actual opening for the recessed lobby and the two doors.
 const low=3.973,top=14.175
 const left=[[193.651,1.361],[195.534,1.391],[197.422,1.411],[199.442,1.424]]
 const right=[[206.848,1.352],[208.771,1.408],[210.726,1.468],[212.721,1.402]]
 for(let [a,b,windows] of [[190.121,x-1.066,left],[x+1.066,216.017,right]]){
  simmonsWall(p,a,b,low,top,[[5.572,2.624,windows],[9.698,2.628,windows,true]])
  recordParcel(p,(a+b)/2,-.228,b-a,.457)
 }
 simmonsWall(p,x-1.066,x+1.066,7.657,top,[[9.054,3.272,[[x,1.935,[.6,1,.6]]],true]])
 simmonsBand(p,190.121,216.017,8.894,.302)
 box(p,203.069,14.197,0,25.918,.17,.352,0xc9c2b5,'cement')
 // The back of the block and roof behind the parapet are obscured.
 // Keep this volume inside the visible end elevations.
 const width=end-start
 box(p,(start+end)/2,8.875,-5.809,width-.526,9.792,9.62,clay,'faceBrick')
 box(p,(start+end)/2,13.802,-5.48,width-.526,.077,10.371,0x756d62)
 // Keep the foundation under the entrance behind the inner door.
 // The collision pass also sees the stonework below this raised lawn.
 for(let [a,b,front] of [[start+.27,x-1.086,-.134],[x-1.086,x+1.086,-.834],[x+1.086,end-.27,-.134]])
  box(p,(a+b)/2,1.417,(front-10.785)/2,b-a,5.121,10.785+front,0xb09f8b,'cement')
 recordParcel(p,(start+end)/2,-5.809,width-.525,9.62)
 for(let [a,b,d] of [[start,190.121,.021],[216.017,end,.185]]){
  const q=group(0,0,d,0,p),mid=(a+b)/2,cap=d<.1?14.201:13.977
  box(q,mid,(4.294+cap)/2,-.556,b-a,cap-4.294,1.112,clay,'faceBrick')
  box(q,mid,1.699,-.531,b-a,5.208,1.07,0xb39379,'cement')
  simmonsBand(q,a,b,8.764,.299)
  simmonsBand(q,a-.042,b+.042,cap+.013,.152,.245)
  for(let i of d<.1?[185.153,190.064]:[216.047,221.093])simmonsPier(q,i,.752,4.339,cap)
  simmonsArch(q,d<.1?187.61:218.563,1.584,9.064)
  recordParcel(q,mid,-.543,b-a,1.179)
 }
 // Dark elbow and smaller service stop below the first pair.
 const pipe=0x272727
 post(p,191.218,4.527,.175,.117,.772,pipe)
 beam(p,[191.218,4.898,.175],[191.272,4.991,.175],.112,pipe)
 beam(p,[191.272,4.991,.175],[191.385,4.991,.08],.102,pipe)
 post(p,191.219,4.783,.175,.134,.053,iron)
 post(p,191.619,4.476,.147,.047,.42,iron)
 post(p,191.619,4.69,.147,.064,.067,0x9d856a)
 for(let u of [189.338,201.395,205.04,214.487,220.207])
  box(p,u,6.35,u>216?.201:.01,.028,4.554,.038,0x592e25)
}
{
 // Low iron guard under the four windows east of the door. The end
 // panels return to the masonry. The ground inside is hidden by grass.
 const p=group(205.921,1.2,347.158,-.0142,euston),w=7.726
 const black=0x292525
 for(let x of [0,w]){
  box(p,x,4.584,0,.059,.957,.059,black)
  box(p,x,5.049,0,.082,.042,.082,iron)
  box(p,x,5.089,0,.048,.062,.048,black)
 }
 function guard(q,width,n){
  for(let y of [4.361,4.91])box(q,width/2,y,0,width,.021,.02,black)
  for(let i=1;i<n;i++){
   const x=width*i/n
   box(q,x,4.594,0,.016,.926,.016,black)
   box(q,x,5.04,0,.024,.042,.024,iron)
  }
  recordParcel(q,width/2,0,width,.046,false,2)
 }
 guard(p,w,32)
 for(let x of [0,w])guard(group(x,0,0,pi/2,p),.879+x*.0142,4)
}
