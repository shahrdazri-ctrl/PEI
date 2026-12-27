// Street View source: Eight-sided casing above the entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=149&pitch=8&fov=33.05
// Four narrow sashes, each with three columns of lights and three
// rows in each half. Pale curtains stop short of the dark lower glass.
// The small octagonal opening has its own mitred, stepped casing.
{
 function sash(parent,x,y,w,h,index){
  const s=group(x,y,.027,0,parent)
  const width=w-.18,height=h-.223
  const centre=index===4?.341:.511
  box(s,0,h*.5,0,w+.026,h+.028,.062,lead)
  box(s,0,h*.5,.049,w-.064,h-.069,.064,shadow)
  for(let a of [-1,1]){
   box(s,a*(w*.5-.039),h*.5,.077,.078,h,.097,white)
   box(s,a*(w*.5-.087),h*.5,.095,.036,h-.151,.06,frost)
   box(s,0,h*.5+a*(h*.5-.043),.073,w-.056,.081,.113,white)
   box(s,0,h*.5+a*(h*.5-.094),.092,w-.168,.039,.064,frost)
   box(s,a*(w*.5-.012),h*.5,.131,.015,h,.014,frost)
  }
  box(s,.002,.028,.102,w+.017,.049,.165,frost)
  box(s,0,h-.008,.108,w+.014,.042,.153,zinc)
  for(let a=0;a<2;a++){
   const bottom=.113+(a?height*centre:0),high=height*(a?1-centre:centre)
   const pane=group(0,bottom+high*.5,.068,0,s)
   const darkGlass=[0x637182,0x3e505a,0x1c2832,0x342d32,0x89857b][index]
   let tone=a? [0x9daab0,0x576570,0x27343a,0x262e32,0x354452][index]:darkGlass
   box(pane,0,0,.016,width,high,.028,tone,index===4&&!a?'plain':'glass')
   if(index===4)continue
   // Curtains are different at each opening. Keep the narrow unlit
   // strip between the folds visible below the upper meeting rail.
   if(a){
    for(let sign of [-1,1]){
     const n=index===1?6:index===2?5:index===3?3:8
     const depth=.979
     for(let k=0;k<n;k++){
      const x=sign*(width*.492-.02-k*.032)
      const h=high*(depth-.018*Math.sin(k*2.31))
      const c=pick(index===0?[0xadb5b2,0xaab4b7,0xb2b8b9]:
       index===3?[0x928782,0x796960,0x827574]:[0xa49d89,0x8a8778,0xafa497,0x98958b])
      box(pane,x,(high-h)*.5,.037,.034,h,.011,c,'glass')
     }
    }
   }
   for(let t of [-1,1]){
    box(pane,t*width/6,0,.064,.013,high,.019,zinc)
    box(pane,0,t*high/6,.063,width,.014,.018,zinc)
   }
  }
  box(s,0,.114+height*centre,.14,width+.018,.049,.054,frost)
  box(s,0,.102+height*centre,.16,width,.016,.018,lead)
  for(let i=0;i<9;i++){
   box(s,range(-w*.397,w*.397),.056,.143,range(.008,.038),range(.002,.011),.016,zinc)
  }
 }
 sash(q,-2.455,4.251,.983,1.583,0)
 sash(q,2.471,4.227,.997,1.603,1)
 sash(q,-2.462,1.469,.998,1.809,2)
 sash(q,2.492,1.461,1.015,1.807,3)
 sash(right,2.846,6.703,1.052,1.344,4)
 const b=group(-.036,5.399,.037,0,q)
 const point=(j,r,z)=>{
  const a=pi*.25*(j+.5)
  return [Math.cos(a)*r/Math.cos(pi/8),Math.sin(a)*r/Math.cos(pi/8),z]
 }
 function band(r1,r2,z1,z2,color){
  for(let j=0;j<8;j++){
   face(b,[point(j,r1,z1),point(j+1,r1,z1),point(j+1,r2,z2),point(j,r2,z2)],color)
  }
 }
 face(b,Array.from({length:8},(_,j)=>point(j,.376,.094)),0x8195a7,'glass')
 band(.451,.451,-.062,.063,lead)
 band(.451,.431,.063,.079,white)
 band(.431,.398,.079,.08,frost)
 band(.398,.381,.08,.058,zinc)
 band(.381,.374,.058,.118,lead)
 band(.374,.364,.118,.12,white)
 for(let a of [-1,1]){
  box(b,.126*a,0,.106,.016,.736,.018,frost)
  box(b,0,.126*a,.105,.736,.016,.019,frost)
 }
}
