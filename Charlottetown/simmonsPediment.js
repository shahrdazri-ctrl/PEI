// Street View source: Coat of arms over Performance Hall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=QfhxxFUvm0Rl4i1jdS0IFg&heading=34.8&pitch=8.1&fov=25.58
// Limestone band, roundels, triangular pediment and the large stone
// relief over the middle light. The outer profiles are visible. The
// smaller marks in the shield and on the ribbon cannot be read.
{
 const p=simmonsCentre()
 const ochre=0xb9ac99,rim=0xcaba9e,shadow=0x8d8073,clay=0x955241
 const base=14.153,P=15.587
 for(let s of [-1,1]){
  for(let j=0;j<7;j++){
   const l=2.011+1.158*j
   box(p,s*(l+.579),14.082,.064,1.149,.38,.185,j%2?ochre:0xbfb19d,'cement')
  }
  for(let [y,h,d,c] of [[13.828,.105,.223,ochre],[13.903,.036,.252,shadow],
   [13.967,.101,.273,rim],[14.063,.08,.308,0x8f8376],
   [14.172,.145,.319,ochre],[14.253,.035,.366,rim],[14.331,.122,.371,0x968978]]){
   const r=10.168,l=1.961
   box(p,s*(l+r)*.5,y,d/2-.024,r-l,h,d,c,'cement')
  }
  // The lower cornice continues behind the pediment but steps
  // forward above each of the two inner piers.
  for(let [y,h,d] of [[13.82,.107,.313],[13.917,.077,.343],[13.992,.078,.391],[14.056,.051,.425]])
   box(p,s*2.495,y,d/2,.995,h,d,0xc6b69e,'cement')
 }
 for(const [i,u] of [-9.579,-5.986,-2.443,2.486,6.041,9.65].entries()){
  const q=group(u,13.393,.137,0,p)
  const disc=(z,r,d,c)=>part(q,new T.CylinderGeometry(r,r,d,26),0,0,z,1,1,1,c,'cement').rotation.x=pi/2
  disc(.025,.334,.041,shadow)
  disc(.05,.318,.047,0xcbbb9e)
  disc(.079,.273,.024,i%2?ochre:0xc0b39f)
  part(q,new T.TorusGeometry(.289,.018,6,28),0,0,.076,1,1,1,0xd2c4af,'cement')
 }
 const corners=[[-3.024,base,.082],[3.024,base,.082],[0,P,.082]]
 face(p,corners,clay,'faceBrick')
 // Splayed courses, with a mitre at the top and a clipped foot.
 for(let side of [-1,1]){
  const at=(t,l,d)=>{
   const x=(3.045-.197*l)*t
   return [side*x,P-.484*x-.371*l,d]
  }
  for(let [l,h,d,c] of [[0,.19,.41,ochre],[.19,.315,.384,0xd3c8b8],
   [.315,.427,.361,shadow],[.427,.702,.323,rim],[.702,.784,.362,0xc7b496],
   [.784,.942,.227,0xc5b6a7],[.942,1.12,.153,shadow]]){
   for(let j=0;j<4;j++){
    const a=j*.25+.001,b=(j+1)*.25-.001
    const A=at(a,l,d),B=at(b,l,d),C=at(b,h,d),D=at(a,h,d)
    face(p,side<0?[A,B,C,D]:[D,C,B,A],c,'cement')
    face(p,[A,at(a,l,.079),at(b,l,.079),B],c,'cement')
    face(p,[D,at(a,h,.072),at(b,h,.072),C],c,'cement')
    if(j===3)face(p,[B,C,at(b,h,.052),at(b,l,.052)],ochre,'cement')
   }
  }
 }
 // Relief made in layers with a curved front on the shield, sloping
 // crown hoops, scrolls at the bottom and the two flanking figures.
 const q=group(-.025,13.922,.101,0,p)
 const pale=0xc7b9a6,leaded=0x998d80,baseTone=0xb4a796
 function relief(poly,d,depth,tone){
  const outline=new T.Shape(poly.map(([x,y])=>new T.Vector2(x,y)))
  const geo=new T.ExtrudeGeometry(outline,{steps:1,depth,bevelSize:.01,bevelThickness:.012,bevelSegments:1})
  part(q,geo,0,0,d,1,1,1,tone,'cement')
 }
 function stroke(seq,d,r,c){
  for(let j=1;j<seq.length;j++)beam(q,[...seq[j-1],d],[...seq[j],d],r,c)
 }
 function bead(x,y,z,w,h,d,tone){
  part(q,new T.SphereGeometry(1,9,6),x,y,z,w,h,d,tone,'cement')
 }
 relief([[-.443,.33],[.439,.33],[.422,-.196],[.276,-.455],[0,-.57],[-.29,-.457],[-.423,-.187]],.019,.118,leaded)
 const shield=(u,v)=>[u*(.384-.023*v-.067*v*v),.294-v*(.8-.144*u*u),.177+.046*(1-u*u)]
 for(let i=-4;i<4;i++)for(let j=0;j<4;j++){
  const a=i/4,b=(i+1)/4,s=j/4,t=(j+1)/4
  face(q,[shield(a,t),shield(b,t),shield(b,s),shield(a,s)],(j<2)===(i<0)?pale:ochre,'cement')
 }
 for(let j=0;j<8;j++)beam(q,shield(j/4-1,.46),shield((j+1)/4-1,.46),.02,rim)
 beam(q,shield(0,0),shield(0,.98),.022,rim)
 stroke([[-.32,.381],[-.26,.478],[0,.503],[.26,.478],[.32,.381]],.182,.058,pale)
 relief([[-.186,.533],[.186,.533],[.24,.735],[.18,.693],[.118,.743],[.026,.681],[-.077,.752],[-.143,.697],[-.235,.737]],.062,.109,ochre)
 for(let i=-2;i<=2;i++)bead(.084*i,.579,.188,.039,.037,.033,pale)
 for(let side of [-1,1]){
  const flip=pts=>pts.map(([x,y])=>[side*x,y])
  stroke(flip([[0,.849],[.138,.821],[.211,.771],[.226,.724]]),.135,.025,pale)
  const sideShape=[[.296,-.411],[.441,-.169],[.456,.037],[.36,.208],[.425,.291],[.538,.216],
   [.561,.405],[.461,.516],[.542,.61],[.614,.604],[.685,.707],[.693,.559],[.794,.479],[.719,.345],
   [.805,.123],[.759,-.029],[.9,-.173],[.833,-.242],[.77,-.176],[.807,-.351],[.918,-.495],
   [.724,-.586],[.638,-.452],[.577,-.329],[.513,-.465],[.434,-.541]]
  relief(flip(sideShape),-.014,.127,baseTone)
  for(let [x,y,w,h] of [[.619,.484,.126,.103],[.639,.257,.113,.213],[.67,.009,.103,.191],[.697,-.256,.133,.156]])
   bead(side*x,y,.127,w,h,.089,ochre)
  stroke(flip([[.367,.239],[.536,.134],[.669,.241],[.581,.427],[.493,.484]]),.169,.037,pale)
  stroke(flip([[.413,-.285],[.593,-.124],[.724,-.22],[.708,-.438],[.817,-.549]]),.15,.042,pale)
  stroke(flip([[.571,-.331],[.879,-.037],[.889,.125],[.822,.179],[.805,.097]]),.086,.038,baseTone)
  // Turned-back ends of the ribbon seen below the central shield.
  relief(flip([[0,-.626],[.359,-.523],[.594,-.493],[.882,-.585],[.811,-.722],[.604,-.643],[.633,-.785],[.231,-.777],[0,-.867]]),.045,.074,baseTone)
  stroke(flip([[0,-.724],[.319,-.622],[.513,-.617],[.767,-.646]]),.141,.053,pale)
  stroke(flip([[0,-.861],[.295,-.763],[.566,-.774]]),.109,.027,rim)
 }
 bead(0,.857,.14,.042,.067,.047,pale)
}
