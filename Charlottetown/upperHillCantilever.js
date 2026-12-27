// Street View source: Upper Hill • projecting box (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=A5ztpJw7zkHgdzLBx2WwtA&heading=65&pitch=0&fov=100
// Charcoal projecting upper storey beside the bungalow. Vertical seams
// divide the field of horizontal boards. A white garden wall turns toward
// the walk in front of the recessed entrance.
{
 const q=group(-141.079,0,13.653,pi,p)
 const ink=0x343337,rib=0x242529,trim=0x353637,eggshell=0xebeae4
 box(q,0,.258,-6.723,5.918,.493,11.568,0x998c80,'cement')
 box(q,0,1.785,-6.723,5.886,2.989,11.558,eggshell,'side')
 box(q,0,5.283,-6.296,6.149,4.196,12.578,ink,'side')
 box(q,0,7.471,-6.298,6.322,.141,12.751,rib,'tin')
 box(q,0,3.2,-6.294,6.31,.154,12.711,trim)
 for(let [z,h] of [[.03,7.473],[-12.567,7.469]])box(q,0,h,z,6.243,.156,.226,rib)
 for(let i=0;i<=5;i++)box(q,i*1.218-3.038,5.341,.029,.061,4.198,.087,rib)
 const window=(p,x,y,z,w,h,col=0x3a3b3e)=>{
  box(p,x,y,z,w+.209,h+.212,.113,col)
  box(p,x,y,z+.075,w+.026,h+.048,.058,0x232325)
  box(p,x,y,z+.112,w-.031,h-.022,.028,0x667b8b,'glass')
  box(p,x,y-h*.5-.037,z+.081,w+.141,.082,.258,col)
 }
 for(let [x,y,w] of [[-1.135,5.322,1.044],[-.044,5.322,.81],[1.227,5.309,.749]])window(q,x,y,.071,w,.916,rib)
 for(let x of [-2.082,-1.224,-.368])window(q,x,2.49,-.893,.756,.738,white)
 entryGlass(q,.989,.375,-.877,white)
 steps(q,.978,-.731,.402,1.073,3,.263,null)
 lightFixture(q,1.856,2.423,-.878)
 for(let s of [-1,1]){
  const side=group(3.075*s,0,0,pi*.5*s,q)
  for(let i=0;i<=8;i++)box(side,1.563*i*s,5.321,.037,.066,4.178,.108,0x222327)
  if(s<0){
   for(let x of [-2.568,-5.56,-7.146,-10.69])window(side,x,4.96,.081,1.279,2.414)
   box(side,-6.141,1.711,-.013,.086,3.054,.176,rib)
   pane(side,-4.579,1.978,-.082,1.91,1.317,2)
   meterRail(side,-1.234,1.637,2,3.037)
   continue
  }
  for(let [x,w,h] of [[2.284,1.049,1.106],[4.096,1.132,1.106],[7.892,1.185,2.167],[9.178,1.141,2.166],[10.615,1.078,2.166]])window(side,x,5.446,.076,w,h)
  const wing=group(6.808,0,1.774,0,side)
  box(wing,0,1.864,-1.09,6.681,3.517,2.179,ink,'side')
  box(wing,0,3.735,-1.071,6.878,.242,2.303,0x555357)
  window(wing,.78,2.052,.062,2.324,2.363)
  window(group(-3.329,0,-.921,-pi*.5,wing),0,1.882,.057,1.577,2.251)
  for(let i=0;i<=6;i++)box(wing,-3.214+i*1.079,2.044,.021,.035,3.323,.074,rib)
 }
 shade(q,0,-5.443,9.883,18.26)
 shade(q,0,-.445,10.482,5.824)
 function wall(x,z,angle,w,col){
  let a=group(x,0,z,angle,q),n=Math.ceil(w/1.83)
  for(let j=0;j<=n;j++){
   let u=w*j/n
   box(a,u,.914,0,.163,1.828,.148,col)
   box(a,u,1.849,0,.192,.082,.184,col)
   if(j===n)continue
   for(let i=0;i<10;i++)box(a,u+w/(2*n),.167+i*.164,.024,w/n-.06,.157,.066,col,'wood')
   box(a,u+w/(2*n),1.794,.011,w/n,.093,.147,col)
  }
 }
 wall(-2.124,.537,0,2.638,eggshell)
 wall(1.395,.299,-pi*.5,4.836,eggshell)
 wall(1.465,3.557,0,6.473,0xaeac97)
 wall(7.92,4.761,pi*.5,16.91,0xb8b6b4)
 apronLot(q,-6.264,1.387,-1.642,6.443,0xc7b7a3,'lot')
 apronLot(q,-6.309,-3.145,-11.396,-1.217,0x9f8f7a,'lot')
 apronLot(q,1.451,8.702,4.651,5.729,0x513e34,'lot')
 park(p,-136.751,12.587,-.063,0x54535a,7)
 container(p,-136.286,9.171,0x647247)
 for(let [x,z] of [[-134.586,9.814],[-134.557,10.663],[-134.872,11.574]])plant(p,x,z,.711,1.438,0x687337)
 for(let [x,z,w,h] of [[-144.417,9.645,1.383,2.851],[-146.808,9.591,1.492,3.145],[-149.022,9.637,1.178,3.211]]){
  onSite(p,x,z,(u,s)=>tree(u,s,h,w,0x69712d,10,.65,.34))
  plant(p,x,z,w*.813,h*.815,0x526625)
  floweringBorder(p,[[x-.644,z],[x-.011,z-.566],[x+.691,z-.136]],2.268,.681,0x607524,[0xa36944,0x814128])
 }
 grove(p,[[-146.61,23.421,8.364,3.441,0x966531],[-138.291,28.296,14.472,5.321,0x486926]])
}
