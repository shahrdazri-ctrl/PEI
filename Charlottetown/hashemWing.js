// Street View source: Grocery wing along Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=249&pitch=-3&fov=66.96
// Two shallow roof planes along Cumberland. The gutter breaks over
// the joint between the front section and the slightly taller back.
// The base of the lean-to disappears into the timber garden.
const service=group(300,0,108,0,euston)
const shopEnd=group(0,0,.267,.044,service)
{
 const p=service
 const gray=0xbcc4d0,under=0x6c6762,edge=1.84
 function section(a,b,u,v,y,Y,d){
  const W=b-a,D=v-u
  box(p,(a+b)/2,.359,(u+v)/2,W-.019,1.004,D-.008,under,'cement')
  box(p,(a+b)/2,(Y+.8)/2,(u+v)/2,W,Y-.8,D,gray,'side')
  for(let t of [u-.003,v+.003]){
   for(let i=0;i<5;i++){
    const A=a+i*W/5,B=A+W/5
    const top=x=>y+(Y-y)*(x-a)/W-.055
    face(p,[[A,Y-.103,t],[B,Y-.103,t],[B,top(B),t],[A,top(A),t]],gray,'side')
   }
  }
  box(p,b-.012,.816,(u+v)/2,.053,.072,D,aluminium)
  box(p,b-.12,Y-.031,(u+v)/2,.253,.108,D+.002,gutter)
  const left=a-.032,right=2.001
  const e=Y+(Y-y)*(right-b)/W
  const F=v+(d===1?.233:.074),R=u-(d===1?.031:.217)
  shopSlope(p,left,right,y,e,F,R,d,d===1?0x706e69:0x605f60)
  shopGutter(p,right-.028,e,F-.007,R+.019,1)
  // Narrow nail strip along the upper edge of the shed roof.
  box(p,a+.057,y+.006,(u+v)*.5,.111,.137,D+.098,iron)
  box(p,a+.086,y+.063,(u+v)*.5,.119,.022,D+.098,zinc)
  // Short vertical joints in alternate runs of siding.
  for(let j=0;j<17;j++){
   const z=range(u+.17,v-.18)
   box(p,b+.001,1.09+j*.128,z,.006,.12,.008,pick([0x9ea5aa,0xb4bbc2]))
  }
 }
 section(-1.354,edge,-4.564,.154,3.955,3.177,1)
 section(-1.173,edge+.014,-9.31,-4.562,4.012,3.216,2)
 for(let z of [.162,-4.562,-9.311]){
  box(p,edge+.016,1.965,z,.089,2.302,.114,pearl)
  box(p,edge+.058,1.973,z-.059,.028,2.312,.029,aluminium)
 }
 // Fill the slightly skewed south wall and the thin shadow at the
 // upper edge of the doorway, where the door sits behind the siding.
 const a=shopEnd
 function strip(x,X,h,H,tone=gray){
  box(a,(x+X)/2,(h+H)*.5,-.107,X-x,H-h,.213,tone,'side')
 }
 strip(-1.299,.289,.682,3.391)
 strip(.28,1.285,.689,1.003)
 strip(.302,1.268,3.115,3.14)
 strip(1.265,1.818,.681,3.042)
 box(a,1.764,1.857,.026,.129,2.357,.1,pearl)
 box(a,-1.256,2.304,.016,.061,2.937,.042,pearl)
 for(let j=0;j<6;j++){
  const x=-1.289+j*.516,X=x+.516
  const h=t=>3.874-(t+1.289)*.242
  face(a,[[x,3.01,.002],[X,3.01,.002],[X,h(X),.002],[x,h(x),.002]],gray,'side')
 }
 // Return above the north window meets the older corner board.
 box(p,-.997,2.336,-9.323,.234,3.154,.236,gray,'side')
 box(p,-.938,2.381,-9.471,.093,3.116,.143,white)
 box(p,1.813,1.954,-9.357,.1,2.401,.094,pearl)
 const rearFrame=group(.206,0,-9.316,pi,p)
 hashemSash(rearFrame,0,1.951,.815,1.087,5)
 // A damaged patch at the junction with the gable wall.
 box(a,-1.307,.742,.003,.152,.422,.058,0x755136,'wood')
 for(let i=0;i<15;i++)box(a,range(-1.35,-1.245),range(.647,.877),.039,
   range(.016,.065),range(.009,.067),.017,pick([gutter,0x926746,gray])).rotation.z=range(-.41,.55)
 recordParcel(p,.286,-4.548,3.141,9.646,false,1)
}
