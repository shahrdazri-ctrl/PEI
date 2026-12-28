// Street View source: Red gable at 52 Edward (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZpA53qO_0wRm2CtN0A0iaw&heading=10&pitch=5&fov=66.09
// Red roof beside 50. The oblique views from the south show the sash
// in front of the side entrance. Continue the wall past that sash.
// Only the end of the rear wing can be seen above the parked cars.
const house52=group(0,2.56,0,0,euston)
const front52=group(472.642,0,200.073,-pi/2,house52)
const side52=group(480.377,0,204.568,-pi/2,house52)
function siding52(p,l,r,b,h,cap=h){
 const ash=0x9d9b98,postColor=0xece8de
 if(cap>h)face(p,[[l,h-.03,0],[0,cap,0],[r,h-.03,0]],ash)
 for(let y=b;y<cap-.001;y+=.112){
  const k=Math.min(cap,y+.111)
  const t=v=>cap>h?Math.min(1,(cap-v)/(cap-h)):1
  face(p,[[l*t(y),y,.027],[r*t(y),y,.027],[r*t(k),k,.007],[l*t(k),k,.007]],
   pick([0xa8a6a3,0xa9a6a3,0xa5a19f,0xaaa8a5,0xaaa7a3]),'side')
  if(y<cap-.064)box(p,(l+r)*t(y)/2,y,.018,(r-l)*t(y),.009,.026,0x75726e)
 }
 for(let x of [l+.069,r-.069])box(p,x,(b+h)/2,.032,.139,h-b,.081,postColor)
}
{
 const p=house52,q=front52,save=seed
 seed=520200
 box(q,0,-1.124,-4.88,6.261,1.067,9.696,0x928a82,'cement')
 box(q,0,1.371,-4.891,6.332,4.064,9.782,0x908d8b)
 recordParcel(q,0,-4.891,6.332,9.782)
 siding52(q,-3.166,3.166,-.656,3.401,6.325)
 siding52(group(0,0,-9.782,pi,q),-3.166,3.166,-.656,3.401,6.325)
 for(const s of [-1,1]){
  const wall=group(s*3.166,0,-4.891,s*pi/2,q)
  siding52(wall,-4.891,4.891,-.656,3.363)
  const end=group(s*3.166,0,-8.754,s*pi/2,q)
  box(end,0,3.997,-.032,2.057,1.682,.047,0x918e89)
  siding52(end,-1.025,1.025,3.368,4.853)
 }
 // Pitched single-storey extension with the octagon and side landing.
 box(p,482.397,-.927,204.548,3.998,1.072,2.582,0x89827c,'cement')
 box(p,482.396,.647,204.548,4.036,2.364,2.644,0x999590)
 recordParcel(p,482.396,204.55,4.036,2.644)
 for(let f of [side52,group(484.414,0,204.568,pi/2,p)]){
  const s=f===side52?1:-1
  siding52(f,-1.333,1.318,-.524,1.747)
  face(f,[[-s*1.333,1.716,.012],[-s*1.333,2.298,.012],[s*1.318,1.822,.012],[s*1.318,1.716,.012]],0xc5c1bb,'side')
  for(let i=0;i<5;i++)box(f,-s*.247*i,1.777+.11*i,.023,2.662-.506*i,.011,.028,0x857f79)
 }
 siding52(group(482.392,0,205.874,0,p),-2.02,2.02,-.526,1.789)
 seed=save
}
