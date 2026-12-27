// Street View source: Twin gables on Pond (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=S0RhIJioYutq0XDVAIZDUg&heading=136&pitch=9&fov=85.07
// The cream apartment block is seen over the fence from the end of
// Maloney. The closer Pond views separate the two bays, the side steps
// and the single-storey addition. Keep everything in that fitted frame.
const pondFlats=group(35.76,0,-155.6,1.795)
{
 const save=seed
 seed=763012
 const p=pondFlats,wall=0xe1ccb2,bright=0xf2eee4,trim=0xe9d7b7,shingle=0x585764
 const left=-7.503,right=13.192,depth=12.337,front=-.414
 const mid=(left+right)*.5,width=right-left,y=6.324
 const main=group(mid,0,front,0,p)
 walls(main,width,depth,y,wall,.216)
 // The long gable is crossed by two short gables. Cut both slopes
 // at the valleys so neither roof projects through the other.
 const lateral=group(right,0,front-depth*.5,pi*.5,p)
 const reverse=group(left,0,front-depth*.5,-pi*.5,p)
 gable(lateral,depth,width,y,3.521,wall,shingle)
 for(const x of [.041,9.438]){
  const q=group(x,0,-.219,0,p),w=4.284,h=3.245
  face(q,[[-w,y,0],[w,y,0],[0,y+h,0]],wall,'side')
  for(let s of [-1,1]){
   const a=[w*s,y,.258],b=[0,y+h,.258],c=[0,y+h,-5.938],d=[w*s,y,-.404]
   face(q,[a,b,c,d],shingle,'roof')
   const r=group(w*s*.5,y+h*.5,.261,0,q)
   r.rotation.z=Math.atan2(h,-w*s)
   box(r,0,0,0,Math.hypot(w,h)+.248,.149,.128,trim)
   box(r,0,-.101*s,.071,Math.hypot(w,h)+.165,.037,.042,bright)
  }
  box(q,0,y+h,.245,.119,.227,.129,trim)
  box(q,0,7.854,.053,1.433,.689,.115,bright)
  for(let side of [-1,1])box(q,side*.33,7.863,.116,.614,.512,.061,0x263035,'glass')
  box(q,0,7.507,.108,1.501,.06,.143,trim)
 }
 // INCLUDE hankRoof
 const hatch=group(4.387,8.067,-2.804,0,p)
 hatch.rotation.x=-1.051
 box(hatch,0,0,0,.763,1.391,.117,iron)
 box(hatch,0,0,.079,.644,1.254,.077,0x9dafb3,'glass')
 // Window trim, upper and lower double hung sashes and insect screens.
 // Several of the windows have pale blinds or curtains behind the glass.
 function sash(q,x,cy,w,h,cover=0,split=1){
  const f=group(x,cy,.029,0,q)
  box(f,0,0,.011,w+.117,h+.108,.081,bright)
  box(f,0,0,.064,w,h,.044,0x292928)
  for(let j=0;j<split;j++){
   const xx=(j+.5)*w/split-w*.5,b=w/split-.055
   box(f,xx,0,.107,b,h-.066,.024,cover?0x676967:pick([0x262e34,0x262631,0x303736,0x19252b]),'glass')
   if(cover===1)for(let i=0;i<12;i++)box(f,xx+b*((i+.5)/12-.5),0,.125,b/12,h-.074,.011,pick([0x8b8980,0x787673,0x858184]),'glass')
   if(cover===2)for(let i=0;i<18;i++)box(f,xx,.46*h-i*.048*h,.121,b,.034*h,.014,0x8c918c)
   if(h>1.034)box(f,xx,.025,.141,b+.039,.052,.032,bright)
   if(j)box(f,xx-w/(2*split),0,.141,.061,h,.052,bright)
  }
  box(f,0,-h*.5-.056,.078,w+.176,.051,.176,bright)
 }
 for(let [q,x,w] of [[p,-2.239,.809],[p,11.702,.775]]){
  const frame=group(x,0,front,0,q)
  sash(frame,0,1.875,w,1.718)
  sash(frame,0,5.009,w,1.422,x>0?2:0)
 }
 // Faceted pair of stacked bays with a single shared hip cap. Each
 // return has its own narrow window facing diagonally to the street.
 for(let [cx,idx] of [[1.43,0],[7.907,1]]){
  const faceX=1.269,outer=2.176,project=.682
  const z=front+project
  box(p,cx,3.189,(z+front)*.5,faceX*2,6.073,project,wall,'side')
  box(p,cx,.12,(z+front)*.5,faceX*2,.24,project,0xb9ac97,'cement')
  const glass=group(cx,0,z,0,p)
  sash(glass,0,1.862,.951,1.791,idx?0:1)
  sash(glass,0,5.047,.846,1.393)
  for(let s of [-1,1]){
   const x1=cx+faceX*s,x2=cx+outer*s,L=Math.hypot(outer-faceX,project)
   const turn=group((x1+x2)*.5,0,(z+front)*.5,Math.atan2(project*s,outer-faceX),p)
   box(turn,0,3.162,-.045,L,6.159,.093,wall,'side')
   box(turn,0,.117,-.039,L,.224,.078,0xb9ac97,'cement')
   for(let v of [-1,1])box(turn,v*(L*.5-.016),3.19,.015,.075,6.121,.082,trim)
   sash(turn,0,1.858,.535,1.772,!idx&&s>0?1:0)
   sash(turn,0,5.027,.446,1.376,s<0&&idx?2:0)
  }
  for(let [xx,h] of [[-1.271,6.234],[1.272,6.246]])box(p,cx+xx,h*.5,z+.033,.083,h,.091,trim)
 }
 const pair=group(4.648,0,front+.008,0,p)
 porchRoof(pair,0,6.422,11.435,1.042,.602,shingle)
 sash(pair,0,5.013,.663,1.392,2)
 // The second entrance has a narrow sidelight and a triangular hood.
 function whiteEntry(q,x,base,reverse=false){
  const a=group(x,base,0,0,q)
  const s=reverse?1:-1
  box(a,0,1.052,.055,1.419,2.213,.123,bright)
  box(a,.479*s,1.102,.126,.273,1.971,.049,0x293034,'glass')
  box(a,-.178*s,1.073,.134,.917,2.047,.082,0xe4e6e5)
  for(let i of [-1,1])for(let [k,h] of [[.412,.432],[1.073,.662],[1.802,.349]]){
   const u=-.178*s+.211*i
   box(a,u,k,.186,.366,h,.019,0xdbdeda)
   box(a,u,k,.193,.344,h-.031,.018,0xe6e5e2)
  }
  post(a,-.543*s,1.039,.229,.037,.06,0x797164).rotation.x=pi*.5
  const hood=group(0,0,.872,0,a)
  gable(hood,1.843,.848,2.271,.784,wall,shingle)
  box(hood,0,2.252,-.468,1.795,.062,.939,trim)
  box(hood,0,2.217,-.415,.234,.073,.193,0xffedc1,'lamp')
 }
 whiteEntry(pair,.008,.494)
 for(let j=0;j<3;j++){
  const h=.178*(3-j)
  box(pair,0,h*.5+.011,.871+j*.313,2.574,h,.924,0x9c8c7f,'wood')
  for(let k=0;k<2;k++)box(pair,0,h+.024,1.101+j*.313+.149*k,2.603,.041,.144,0xafa090,'wood')
 }
 box(pair,0,.518,.44,2.613,.066,.744,0xafa090,'wood')
 // INCLUDE pondFlatsWing
 // INCLUDE pondFlatsStair
 seed=save
}
