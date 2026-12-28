// Street View source: Short wooden flight at the corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aZQWQOpyu_MEU51n5rsyTg&heading=9&pitch=-5&fov=42.67
// The glassed-in Edward porch has a return window facing the lane.
// The landing at the other door is open with a longer stair to the walk.
const blueStoop=group(472.409,0,230.113,-pi/2,edBlue)
function bluePad(q,l,r,a,b,y){
 const [X,Z]=axis(q,0,0),m=q.matrixWorld.elements
 const level=terrain.floor('edwardBlueEntry.js')+2.56+y
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:l,x2:r,z1:a,z2:b,
  sample:(x,z)=>[Math.max(.025,level-terrain.at(...axis(q,x,z)))]})
}
function blueDoor(q,x,base,h,paint,screen=true){
 const a=group(x,base,.037,0,q),trim=0xf5f3e8
 box(a,0,h/2,.026,1.047,h,.112,trim)
 box(a,0,h/2,.091,.906,h-.097,.037,0x635c56)
 box(a,0,h/2,.114,.865,h-.145,.044,paint)
 box(a,0,h-.008,.063,1.111,.072,.176,trim)
 box(a,0,.009,.08,.987,.057,.274,0xada293)
 if(screen){
  box(a,0,h-.784,.143,.792,1.317,.025,trim)
  part(a,plane,0,h-.778,.167,.714,1.208,1,paint===trim?0x424045:0x926e32,'glass')
  for(let j of [-1,0,1])box(a,.18*j,h-.518,.172,.014,.635,.014,0xbbb8a9)
  for(let j of [0,1])box(a,0,h-.411-.22*j,.172,.728,.014,.012,0xb9b6a8)
  box(a,0,h-.793,.184,.803,.038,.032,trim)
 }
 for(let s of [-1,1])box(a,s*.196,.359,.142,.299,.348,.018,paint)
 post(a,.36,.965,.204,.04,.082,0x514631).rotation.x=pi/2
 box(a,.33,.966,.249,.116,.026,.022,0xbcb8a4)
}
{
 const p=edBlue,trim=0xf5f3e8,brown=0x997353
 walkLot(euston,466.6,489.254,216.907,238.82)
 box(p,471.683,-1.632,222.567,1.967,1.693,3.291,0x517497,'cedar')
 box(p,471.687,.057,222.567,1.928,1.741,3.256,0x283033)
 recordParcel(p,471.682,222.567,1.966,3.291)
 function panes(q,width,count){
  box(q,0,-.737,.041,width,.144,.114,trim)
  box(q,0,.834,.041,width,.104,.117,trim)
  const w=(width-.145)/count
  for(let i=0;i<count;i++){
   const x=w*(i-(count-1)/2)
   part(q,plane,x,.044,.059,w,1.464,1,0x4d4643,'glass')
   for(let j=-2;j<=2;j++){
    const u=x+j*w/5
    box(q,u,-.291,.069,w/5-.005,.789,.009,j%2?0x898176:0x796e62)
    box(q,u,.047,.084,.018,1.528,.027,0xe5ded4)
   }
   box(q,x,.226,.078,w,.034,.036,trim)
  }
  for(let i=0;i<=count;i++)box(q,(i-count/2)*w,.046,.069,.085,1.648,.086,trim)
 }
 panes(group(470.702,0,222.564,-pi/2,p),3.291,2)
 panes(group(471.681,0,220.925,pi,p),1.948,1)
 for(let z of [220.935,224.199])box(p,470.677,-.399,z,.112,2.767,.119,trim)
 face(p,[[472.696,1.712,220.811],[470.538,1.012,220.811],[470.538,1.012,224.398],[472.696,1.712,224.398]],0x898b85,'roof')
 for(let z of [220.872,224.311]){
  face(p,[[470.626,.885,z],[472.68,.885,z],[472.68,1.628,z]],0x6186a4,'cedar')
  box(p,471.613,1.277,z,2.279,.148,.142,trim).rotation.z=.313
 }
 box(p,470.537,.933,222.608,.103,.173,3.593,trim)
 box(p,470.465,.996,222.608,.073,.078,3.614,trim)
 box(p,471.63,-.23,224.212,1.994,2.049,.119,0x597c99,'cedar')
 blueDoor(blueStoop,0,-1.155,2.105,0xb18d56)
 blueDoor(group(472.425,0,225.034,-pi/2,p),0,-1.246,2.055,trim,false)
 box(blueStoop,.709,-.107,.059,.371,.234,.113,iron)
 box(blueStoop,.709,.026,.084,.411,.039,.15,0x474744)
 lightFixture(blueStoop,.657,.681,.031)
 box(blueStoop,-.342,1.868,.072,.185,.252,.063,trim)
 for(let j=0;j<5;j++)box(blueStoop,-.342,1.793+.034*j,.102,.155,.019,.037,0xbdbab0)
 // A sliver of another lower sash shows through the maple.
 const hidden=group(472.421,-.201,227.239,-pi/2,p)
 box(hidden,0,0,.054,1.029,1.486,.086,trim)
 part(hidden,plane,0,0,.099,.872,1.311,1,0x322e2c,'glass')
 box(hidden,0,0,.112,.882,.047,.042,trim)
 function flight(q,w,y,land,n,rise,depth,rail){
  const end=land+n*depth
  box(q,0,y-n*rise-.174,end-.039,w*2+.048,.311,.076,0x876447,'wood')
  for(let s of [-1,1])box(q,s*(w-.068),y-.583,land-.092,.104,.947,.129,0x775738,'wood')
  box(q,0,y-.148,land/2,2*w+.126,.261,land,brown,'wood')
  const k=Math.ceil(land/.142)
  for(let j=0;j<k;j++)box(q,0,y-.014,(j+.5)*land/k,2*w+.139,.029,land/k-.006,0xb99976,'wood')
  bluePad(q,-w,w,0,land,y)
  for(let j=0;j<n;j++){
   const a=land+j*depth,t=y-(j+1)*rise
   box(q,0,t-.023,a+depth/2,2*w+.069,.047,depth+.038,0xb39374,'wood')
   box(q,0,t+rise/2,a,2*w,rise,.045,brown,'wood')
   bluePad(q,-w,w,a,a+depth,t)
  }
  for(let s of [-1,1]){
   const x=s*w
   box(q,x,y+rail/2,land,.082,rail+.067,.083,brown,'wood')
   for(let j=0;j<k;j++)box(q,x,y+rail*.485,(j+.5)*land/k,.041,rail,.04,0xc19774,'wood')
   box(q,x,y+rail,land/2,.096,.067,land+.056,0xc99e75,'wood')
   const h=(n-1)*rise
   box(q,x,y-h+(rail-rise)/2,end,.079,rail+rise+.109,.08,brown,'wood')
   for(let j=1;j<2*n;j++)box(q,x,y+(rail-rise)/2-h*j/(2*n),land+j*depth/2,.043,rail+rise,.042,brown,'wood')
   const r=group(x,y,land,0,q)
   r.rotation.x=Math.atan2(h,n*depth)
   const d=Math.hypot(h,n*depth)
   box(r,0,-.206,d/2,.083,.199,d+.034,brown,'wood')
   box(q,x,y+rail-h/2,land+n*depth/2,.088,.071,d+.057,0xc79e77,'wood').rotation.x=r.rotation.x
   recordParcel(q,x,end/2,.079,end,false,2)
  }
 }
 flight(blueStoop,.551,-1.168,1.031,4,.191,.241,.829)
 flight(group(472.424,0,225.026,-pi/2,p),.557,-1.334,1.698,2,.193,.231,.794)
}
