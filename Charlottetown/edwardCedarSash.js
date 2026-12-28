// Street View source: Edward window spacing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=228&pitch=11&fov=82.71
// The two halves differ in blind position and colour. The narrow
// windows on the returns have a short lace curtain instead of a rail.
{
 const white=0xf2ecdb,cream=0xede7da,p=cedarFront
 function sash(q,x,y,w,h,n,mode){
  const b=group(x,y,.038,0,q),width=(w-.158)/n
  box(b,0,0,.026,w,h,.062,white)
  box(b,0,0,.063,w-.135,h-.137,.037,0x61574b)
  box(b,0,-h/2,.048,w+.025,.069,.152,cream)
  box(b,0,h/2,.052,w+.012,.053,.127,white)
  for(let k=0;k<n;k++){
   const l=(k-(n-1)/2)*width,g=width-.05,t=h-.217
   const tint=mode==='dark'?0x211916:mode==='blind'?0x495360:mode==='cellar'?0x252820:0x635f56
   part(b,plane,l,0,.086,g,t,1,tint,'glass')
   for(let side of [-1,1]){
    box(b,l+side*(width-.03)/2,0,.097,.029,t+.038,.036,cream)
    box(b,l,side*t/2,.099,width,.031,.032,mode==='dark'||mode==='blind'?0x685e52:cream)
   }
   if(mode==='cellar')continue
   if(mode==='lace'||mode==='curtain'){
    for(let j=0;j<18;j++){
     const u=l+(j-8.5)*g/18,base=-t*.5+.016*Math.sin(j*3.1)
     face(b,[[u-g/36,base,.093],[u+g/36,base,.093],[u+g/36,t*.46,.092],[u-g/36,t*.46,.092]],
      [0xe0d8cd,0xbebabb,0xccc9c9][j%3])
    }
    if(mode==='lace')continue
   }else{
    const count=Math.floor(t/.033)
    for(let j=0;j<count;j++){
     const y=t*(.5-(j+.5)/count)
     const c=mode==='dark'?0x494344:mode==='blind'?0x868892:0x939088
     if(y>-.5*t+.081||mode!=='dark')
      face(b,[[l-g/2,y-.013,.095],[l+g/2,y-.013,.095],[l+g/2,y+.011,.089],[l-g/2,y+.011,.089]],c)
    }
   }
   box(b,l,.003,.108,width,.043,.052,mode==='dark'||mode==='blind'?0x5c4f43:cream)
  }
 }
 for(let s of [-1,1]){
  const shade=s<0?'dark':'blind'
  sash(p,s*2.117,.978,1.828,1.611,2,shade)
  sash(p,s*2.107,3.683,1.067,1.402,1,'blind')
  sash(p,s*5.03,3.695,1.012,1.373,1,'blind')
  sash(p,s*2.085,-1.091,.835,.322,1,'cellar')
  const q=s<0?cedarSouth:cedarNorth
  sash(q,s*1.753,1.017,2.016,1.684,2,'stone')
  sash(q,-s*2.112,1.511,1.112,.674,1,'lace')
  sash(q,-s*.536,3.19,1.025,1.443,1,s<0?'curtain':'stone')
 }
 sash(cedarNorth,0,6.125,1.386,.893,2,'curtain')
 sash(cedarSouth,-1.624,-1.069,1.153,.326,1,'cellar')
 const v=group(.04,6.24,.063,0,cedarSouth)
 box(v,0,-.077,0,.526,.416,.078,cream)
 post(v,0,.113,0,.257,.075,cream).rotation.x=pi/2
 for(let i=0;i<12;i++){
  const y=-.233+i*.045,w=Math.sqrt(.217**2-Math.max(0,y-.102)**2)
  box(v,0,y,.043,w*2,.024,.028,0xa69882)
 }
}
