// Street View source: Three openings on the brick return (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mmNFoqGwdv8XZFS6rl-cAw&heading=351.16&pitch=5.26&fov=25.5
// The long west face turns south at the hood on the roof.
// The centre of the large windows is wider than either pair of
// flanking lights. The apricot and ivory shades stop independently.
function courtLights(p,x,w,y,top,rail,shades,depths,divisions=false){
 const h=top-y,s=group(x,y,0,0,p),frame=0xe0dfd5,edge=0xc2c3b9
 const bar=rail-y,inside=w-.131
 const scale=inside/(w>2?6:2),k=w>2?[1,1,2,1,1]:[1,1]
 box(s,0,h/2,-.224,w+.001,h,.028,0x242220)
 box(s,0,-.054,.001,w+.148,.108,.274,0xc0b29f,'cement')
 box(s,0,-.109,.085,w+.093,.017,.041,0x887f73)
 for(const t of [-1,1]){
  box(s,t*(w/2-.032),h/2,-.055,.066,h,.122,frame)
  box(s,t*(w/2-.011),h/2,-.004,.022,h,.033,edge)
  box(s,0,(h+t*(h-.063))*.5,-.058,inside,.064,.112,frame)
 }
 box(s,0,bar,-.044,inside,.079,.109,frame)
 box(s,0,bar-.045,-.083,inside,.012,.041,0x898b88)
 let l=-inside/2
 for(const [i,count] of k.entries()){
  const a=scale*count,c=l+a/2
  const drop=depths[i],shade=shades[i],trim=(i===2||i===3)&&w>2
  const tint=divisions?0x254038:(i%3===1?0x211b24:0x1a1c27)
  box(s,c,h*.5,-.195,a-.025,h-.084,.017,tint)
  if(drop){
   const b=h-.056,low=Math.max(.067,h-drop)
   box(s,c,(b+low)/2,-.148,a-.042,b-low,.012,shade)
   box(s,c,low,-.134,a-.042,.026,.023,0xb6a895)
   for(let n=1;n<7*count;n++){
    const u=l+.025+n*(a-.05)/(7*count)
    box(s,u,(low+b)/2,-.139,.006,b-low,.004,n%3?0xc4b7a4:0xf2e0bf)
   }
  }
  for(const [lo,hi,t] of [[.064,bar-.039,tint],[bar+.039,h-.064,0x49525a]]){
   part(s,plane,c,(lo+hi)/2,-.101,a-.016,hi-lo,1,t,'displayGlass')
   for(const d of [-1,1])box(s,c+d*(a/2-.029),(lo+hi)/2,-.091,.01,hi-lo,.018,0x96a09b)
  }
  if(divisions){
   for(let j=1;j<2*count;j++)box(s,l+a*j/(2*count),(h+bar)/2,-.087,.015,h-bar,.015,0xb1b7ad)
   for(let j=1;j<=3;j++)box(s,c,bar+(h-bar)*j/4,-.087,a-.037,.016,.015,0xa4a79f)
  }
  if(i){
   box(s,l,h*.5,-.051,trim?.087:.059,h-.064,trim?.126:.099,frame)
   box(s,l+.021,h*.5,-.011,.01,h-.091,.04,edge)
  }
  l+=a
 }
 // The brick heads are lighter on the first and last groups.
 const pitch=(w+.088)/Math.ceil((w+.088)/.082)
 for(let j=0;j<Math.ceil((w+.088)/.082);j++){
  box(s,-(w+.088)/2+pitch*(j+.5),h+.126,.003,pitch-.006,.251,.016,
   j%5===2?0xab6951:j%3?0x9d5b44:0xad6e54)
 }
}
{
 const p=group(255.131,1.2,297.758,-pi/2-.0216,euston),length=19.344
 const warm=0xe6be95,pale=0xe7d2b8,ivory=0xe7dfcc,peach=0xd5ad86
 const w=[4.188,1.441,4.08],u=[3.615,9.724,15.73]
 const shades=[
  [[0xa29b83,0x968f73,ivory,ivory,pale],[1.551,1.571,2.548,1.549,1.547]],
  [[pale,ivory],[1.584,.831]],
  [[warm,warm,peach,warm,pale],[1.46,1.477,2.645,1.528,1.522]],
  [[ivory,pale,0xe8d2ad,pale,0xd1b591],[1.545,1.58,2.639,1.211,1.239]],
  [[0xd2ba9f,pale],[1.653,1.683]],
  [[0xcfad91,warm,warm,peach,pale],[1.613,1.622,2.636,1.597,1.581]]
 ]
 function brick(a,b,y,t){
  if(b-a>.001&&t-y>.001)box(p,(a+b)/2,(y+t)/2,-.156,b-a,t-y,.312,0x945140,'faceBrick')
 }
 box(p,length/2,2.296,-.154,length,2.692,.308,0xada08c,'cement')
 brick(0,length,3.642,4.018)
 brick(0,length,6.715,8.212)
 brick(0,length,10.932,12.658)
 for(let j=0;j<2;j++){
  const [low,high,bar]=j?[8.212,10.932,9.269]:[4.018,6.715,5.119]
  let prev=0
  for(let i=0;i<3;i++){
   brick(prev,u[i]-w[i]/2,low,high)
   courtLights(p,u[i],w[i],low,high,bar,...shades[j*3+i])
   prev=u[i]+w[i]/2
  }
  brick(prev,length,low,high)
 }
 simmonsBand(p,0,length,7.231,.262,.088)
 recordParcel(p,length/2,-.165,length,.334)
 // Grilles behind the centre pair and under two of the last
 // shades. Dark slots alternate with the edges of the blades.
 function grille(x,y,w,h){
  box(p,x,y,-.113,w,h,.031,0x443e37)
  for(let i=1;i<6;i++)box(p,x,y+h*(i/6-.5),-.092,w-.016,.013,.024,0x8f8d84)
  for(const s of [-1,1])box(p,x+w*.482*s,y,-.089,.022,h+.02,.02,0xc7bda8)
 }
 grille(10.031,5.713,.512,.583)
 grille(5.167,9.554,.48,.253)
 grille(4.509,9.554,.489,.244)
 grille(14.112,5.593,.499,.549)
 grille(14.791,5.593,.534,.549)
 // Stem and sloping metal housing above the upper central pair.
 box(p,9.712,11.163,.032,.09,.354,.069,0x75584c)
 box(p,9.71,11.365,.182,.143,.119,.35,0x605f61)
 const cap=box(p,9.714,11.41,.235,.183,.053,.416,0xb9bfbe,'paint')
 cap.rotation.x=.243
 beam(p,[9.7,11.195,.071],[9.7,11.333,.27],.019,0x918076)
 box(p,9.715,11.325,.357,.126,.071,.044,0x2d3844)
 box(p,9.72,11.28,.456,.146,.048,.078,0xb1babc)
 // The roof edge has a short raised section and a rectangular
 // metal hood with a round, very bright feature at the end.
 box(p,length/2,12.681,-.141,length+.064,.061,.339,0xa6a39c)
 box(p,16.516,12.764,-.147,5.687,.162,.384,0xcbcac2)
 box(p,.035,12.603,.043,.312,.414,.167,0xbdbdb5)
 box(p,.069,12.838,.048,.429,.068,.181,0xded8cc)
 const hood=group(18.072,12.811,-.371,0,p)
 box(hood,0,.224,0,2.116,.434,.812,0x787f87,'paint')
 box(hood,0,.462,0,2.169,.049,.879,0x9da7ab,'paint')
 box(hood,-.631,.134,.425,.855,.195,.052,0x323b41)
 for(let j=0;j<4;j++)box(hood,-.642,.068+j*.047,.457,.786,.013,.044,0x586269)
 const rim=new T.CylinderGeometry(1,1,1,22)
 for(const [z,r,d,c] of [[.438,.205,.072,0x555e64],[.495,.184,.101,0xd6dbda],[.556,.16,.031,0xeeeae1]]){
  part(hood,rim,-.088,.211,z,r,d,r,c).rotation.x=pi/2
 }
 // Screen of fine mesh in the narrow recess behind the first
 // opening. Its foot and the fasteners are below the parapet.
 const q=group(254.738,1.2,293.753,-pi/2+.0963,euston)
 const l=4.189,low=3.339,top=6.111
 const iron=0x433f3d
 for(let i=0;i<=4;i++){
  const x=i*l/4
  post(q,x,(low+top)/2,0,.027,top-low+.037,i%2?0x837f76:iron)
  box(q,x,low+.017,0,.131,.035,.129,iron)
 }
 for(const y of [low+.058,top])beam(q,[0,y,0],[l,y,0],.022,0x918e81)
 for(const d of [-1,1]){
  for(let k=-2.8;k<l+2.8;k+=.087){
   const a=Math.max(0,Math.min(k,k+d*(top-low)))
   const b=Math.min(l,Math.max(k,k+d*(top-low)))
   if(a+.02>=b)continue
   const rise=x=>low+(x-k)*d
   face(q,[[a,rise(a),0],[b,rise(b),0],[b,rise(b)+.006,0],[a,rise(a)+.006,0]],0x686760)
  }
 }
 recordParcel(q,l*.5,.01,l+.073,.086,false,2)
 // Close the recess behind the wire. The short stretch at the
 // front faces the terrace, with the tall wall turning behind it.
 const r=group(255.264,1.2,293.225,-pi/2-.026,euston)
 box(r,2.271,7.486,-.135,4.579,10.351,.27,0xbca28f,'cement')
 recordParcel(r,2.271,-.136,4.579,.272)
 box(r,2.248,12.667,-.117,4.543,.086,.339,0xd0cabc)
}
