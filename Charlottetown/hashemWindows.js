// Street View source: The white gable on Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=352.5&pitch=8.5&fov=100
// Three double-hung units face Fitzroy. The west curtain is darker
// and the lower east sill has a worn patch. Keep the frames fine,
// including the shadows in the channels behind the meeting rails.
function hashemSash(owner,x,y,w,h,scheme){
 const s=group(x,y,.011,0,owner)
 const mid=h*.478,sky=[0x6e808a,0x8794a0,0x909fa8,0x5c7588,0x3b4b58,0x576874]
 const low=[0x646e77,0x76818a,0x89959b,0x2f3d45,0x2d343d,0x505657]
 const frame=scheme===0||scheme===5?0xd5d4cc:pearl
 box(s,0,h*.5,.014,w+.04,h+.037,.041,aluminium)
 box(s,0,h*.5,.032,w-.018,h-.042,.049,iron)
 for(let dir of [-1,1]){
  box(s,dir*(w*.5-.018),h*.5,.059,.045,h,.093,white)
  box(s,dir*(w*.5-.042),h*.5,.043,.02,h-.045,.038,slate)
  box(s,dir*(w*.5-.064),h*.5,.079,.045,h-.066,.061,frame)
  box(s,dir*(w*.5-.091),h*.5,.088,.015,h-.133,.026,gutter)
  box(s,0,h*.5+dir*(h*.5-.019),.038,w-.056,.047,.117,frame)
  box(s,0,h*.5+dir*(h*.5-.052),.074,w-.122,.032,.062,gutter)
 }
 const width=w-.188
 for(let j=0;j<2;j++){
  const start=j?mid+.019:.074,end=j?h-.087:mid-.026,z=j?.069:.078
  const H=end-start,Y=(end+start)*.5
  box(s,0,Y,z,width,H,.019,j?sky[scheme]:low[scheme],'glass')
  if(scheme<=2){
   // Fine folds stand just behind the reflected sky.
   for(let i=0;i<13;i++){
    const X=width*((i+.5)/13-.5)
    const tint=scheme===0?[0x81847f,0x747973,0x636e70]:
     scheme===1?[0xb6bdc1,0x949fa7,0xaab3b6]:[0xc2c6c6,0xaab1b5,0xb6bdba]
    const L=H*range(.87,.999)
    box(s,X,end-L/2,z+.011,width/14.5,L,.006,pick(tint),'glass')
   }
   if(j===0)box(s,0,.212,.096,width,.027,.013,0x586369,'glass')
  }
  if(scheme===4){
   for(let i=0;i<(j?11:8);i++){
    box(s,0,end-.035-i*.049,z+.011,width-.008,.019,.009,j?0x414e5c:0x394450,'glass')
   }
  }
  box(s,0,start+.006,z+.02,width,.032,.038,frame)
  box(s,0,end-.008,z+.019,width,.031,.051,frame)
 }
 box(s,0,mid,.096,width+.047,.044,.066,frame)
 box(s,0,mid-.025,.115,width+.014,.013,.023,zinc)
 box(s,-.031,mid+.021,.112,.083,.019,.033,aluminium)
 box(s,0,h,.095,w+.063,.021,.121,white)
 box(s,0,h-.017,.114,w-.021,.018,.042,zinc)
 box(s,0,.009,.099,w+.048,.036,.123,pearl)
 box(s,0,.053,.123,w-.109,.028,.055,frame)
 if(scheme===2){
  for(let [x,y,w,h] of [[-.032,.044,.673,.047],[.244,.068,.216,.038],[-.29,.077,.091,.041]]){
   box(s,x,y,.155,w,h,.024,0x66594e,'wood')
  }
  for(let i=0;i<16;i++)box(s,range(-.342,.338),range(.032,.061),.17,range(.013,.046),.013,.008,slate)
 }
}
hashemSash(q,-2.517,4.558,.873,1.634,0)
hashemSash(q,-.153,4.561,.864,1.643,1)
hashemSash(q,2.394,4.55,.866,1.654,2)
hashemSash(q,-.049,7.493,.881,1.296,3)
hashemSash(dormer,-.004,4.746,.762,1.393,4)
hashemSash(rear,-2.449,4.576,.806,1.431,5)
hashemSash(upperRear,1.126,4.902,.946,1.241,3)
