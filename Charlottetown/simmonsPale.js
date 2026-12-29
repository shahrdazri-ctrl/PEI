// Street View source: Brown door across the terrace (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fQPtcZ7yew7MRgEF-BBVig&heading=334.86&pitch=5.77&fov=31.02
// Use a common wall plane for the two lower triples and the door.
// The stripe inside each upper pane is behind the glass. Glare wipes
// out part of the upper pair, especially the western jamb.
function courtSash(p,l,r,lo,hi,rail,cols,style){
 const w=r-l,h=hi-lo,s=group((l+r)/2,lo,0,0,p),bar=rail-lo
 const ink=0x443f3c,trim=0xe5e4db,light=0xf0efe8
 const triple=cols===3,bright=style==='pair',shade=style==='west'
 const margin=triple?.073:.054,inner=w-2*margin,spacing=triple?.133:.104
 const width=(inner-(cols-1)*spacing)/cols
 box(s,0,h/2,-.256,w+.004,h+.006,.028,ink)
 box(s,0,-.034,-.047,w+.097,.068,.256,0xc8bdac,'cement')
 box(s,0,-.061,.082,w+.093,.018,.008,0x8c8479)
 for(const d of [-1,1]){
  box(s,d*(w-margin)*.5,h/2,-.072,margin,h,.125,trim)
  box(s,d*(w*.5-.014),h/2,-.017,.027,h,.064,light)
 }
 for(const [y,k] of [[margin*.5,margin],[bar,triple?.139:.063],[h-margin*.5,margin]])
  box(s,0,y,-.071,w-2*margin,k,.109,light)
 for(let i=0;i<cols;i++){
  const u=-inner*.5+width*.5+i*(width+spacing)
  if(i)box(s,u-(width+spacing)*.5,h*.5,-.069,spacing,h-.036,.134,trim)
  for(const upper of [true,false]){
   const a=upper?bar+(triple?.069:.032):margin
   const b=upper?h-margin:bar-(triple?.069:.032)
   const tint=bright?(upper?0xb1b5b6:0x96948c):shade?(upper?0x75878d:0x31383e):
    triple?(upper?0x462f21:0x1a2021):(upper?0x1b2026:0x182337)
   box(s,u,(a+b)*.5,-.222,width+.006,b-a,.013,tint)
   part(s,plane,u,(a+b)*.5,-.117,width-.011,b-a-.009,1,tint,'displayGlass')
   for(const d of [-1,1]){
    box(s,u+d*(width/2-.009),(a+b)*.5,-.095,.017,b-a,.029,0xaaa99e)
    box(s,u,(a+b+d*(b-a-.016))*.5,-.094,width-.019,.016,.026,d>0?ink:0xbcb8ac)
   }
  }
  if(triple){
   const drop=style==='first'?.381:.365
   box(s,u,h-drop,-.151,width-.044,.062,.039,0xffcd8a,'lamp')
   box(s,u,h-drop+.044,-.162,width-.038,.038,.067,0xbc9976)
   if(style==='first'){
    if(i<2){
     box(s,u+.046,.223,-.163,.128,.245,.026,0xe1dbce)
     box(s,u+.046,.305,-.147,.094,.026,.011,0xc4c1b4)
    }
   }else{
    // Distinct rectangles are visible on the left and right. Their
    // lettering is below the resolution of the views from Grafton.
    for(const [j,a,b,c,d,colour] of [[0,-.168,.473,.246,.286,0xe2e1d6],
     [0,-.159,.483,.209,.036,0xa5a898],[0,-.086,.159,.254,.087,0x918c7d],
     [1,.079,.572,.218,.144,0xddba7e],[1,.078,.572,.168,.086,0xf4e5cb],
     [2,-.104,.392,.237,.226,0xeae6d8],[2,.206,.588,.157,.073,0xd3c5ae],
     [2,-.141,.305,.131,.04,0x858777]])
     if(j===i)box(s,u+a,b,-(colour===0xa5a898||colour===0xf4e5cb||colour===0x858777?.159:.181),c,d,.016,colour)
   }
  }
  if(bright||shade){
   const stop=bright?bar+.051:bar+.011
   const length=h-stop-margin
   box(s,u,stop+length/2,-.154,width-.069,length,.017,bright?0xd6d3c6:0xc5c7bb)
   box(s,u,stop,-.141,width-.051,.025,.024,0xa2a5a1)
  }
 }
}
{
 const yaw=Math.atan(.0874),c=Math.cos(yaw),u=x=>(x-239)/c
 const p=group(239,1.2,courtBack(239),yaw,euston)
 const l=u(237.951),r=u(255.331),stone=0xd3c1ae
 const row=(a,b,y,h,tint=0xe8ccb7)=>{
  box(p,(a+b)/2,(y+h)/2,-.165,b-a,h-y,.33,tint,'cement')
 }
 const first=[u(239.307),u(241.607)],second=[u(242.494),u(244.842)]
 const left=u(246.212),right=u(247.256)
 const upper=[u(246.918),u(249.013)],single=[u(253.167),u(254.279)]
 row(l,r,2.188,3.322,0xb8a795)
 row(l,first[0],3.322,6.737)
 row(first[0],second[1],3.322,4.916)
 row(first[1],second[0],4.916,6.737)
 row(second[1],left,3.322,6.737)
 row(right,r,3.322,6.737)
 row(left,right,5.614,6.737)
 row(l,r,6.737,8.879)
 row(l,upper[0],8.879,10.617)
 row(...upper,8.879,8.985)
 row(...upper,10.498,10.617)
 row(upper[1],single[0],8.879,10.617)
 row(single[1],r,8.879,10.617)
 row(l,r,10.617,12.534)
 row(u(235.234),l,10.258,12.534)
 box(p,(u(235.234)+l)/2,12.575,-.168,l-u(235.234),.117,.4,stone)
 courtSash(p,...first,4.916,6.737,5.82,3,'first')
 courtSash(p,...second,4.916,6.737,5.82,3,'second')
 courtSash(p,...upper,8.985,10.498,9.748,2,'pair')
 courtSash(p,...single,8.879,10.617,9.754,1,'end')
 // Take the solid past the overlap on the north edge of the slab.
 recordParcel(p,(l+r)*.5,-1.056,r-l,2.154)
 simmonsBand(p,l,r,7.468,.376,.097)
 // A projecting pier interrupts the belt by the wire enclosure.
 const pier=u(254.841)
 box(p,pier,6.981,.071,.389,7.294,.25,0xc3b4a5,'cement')
 box(p,pier,10.652,.039,.411,.048,.327,0xdecdb9)
 for(let i=0;i<5;i++)box(p,pier,4.187+i*1.355,.198,.389,.009,.009,0x928679)
 box(p,(l+r)/2,12.578,-.153,r-l+.082,.09,.376,stone)
 box(p,(l+r)/2,12.626,-.156,r-l+.123,.047,.398,0xe1d8c6)
 // A shallow coping at the bottom runs up to either side of the
 // threshold. The warm leaf has a narrow, dark vertical light.
 for(const [a,b] of [[l,left],[right,r]]){
  box(p,(a+b)*.5,3.403,.019,b-a,.147,.061,0xb09f8b,'cement')
  box(p,(a+b)*.5,3.476,.019,b-a,.016,.084,0xc8b9a3)
 }
 const w=right-left,d=group((left+right)/2,0,0,0,p)
 const brown=0xc58a72,edge=0x95654e
 box(d,0,4.472,-.205,w,2.284,.063,0x442f24)
 box(d,0,4.467,-.111,w-.109,2.179,.064,brown)
 box(d,0,5.576,-.036,w,.076,.122,edge)
 box(d,0,3.351,.016,w+.074,.034,.251,0x99978e)
 for(const a of [-1,1]){
  box(d,a*(w/2-.028),4.423,-.039,.056,2.23,.121,edge)
  box(d,a*(w/2-.064),4.432,-.071,.011,2.189,.035,0x5b3f31)
  box(d,-.239+a*.068,4.718,-.052,.019,1.296,.044,edge)
  box(d,-.239,4.718+a*.639,-.053,.137,.019,.046,edge)
 }
 box(d,-.239,4.718,-.068,.125,1.275,.026,0x392620)
 part(d,plane,-.239,4.718,-.05,.115,1.261,1,0x241e20,'glass')
 for(const y of [3.583,4.439,5.36])post(d,-w/2+.061,y,-.055,.013,.107,0x755036)
 post(d,.366,4.299,-.059,.036,.074,0x847f72).rotation.x=pi/2
 beam(d,[.359,4.3,-.019],[.224,4.3,-.019],.012,0xc3bcad)
 // Sloping wall light over the left half of the door.
 const lamp=group(u(246.628),6.57,0,0,p)
 box(lamp,0,0,.05,.358,.448,.111,0x958779)
 box(lamp,0,.064,.137,.346,.294,.158,0xafa99a).rotation.x=-.203
 box(lamp,0,-.073,.164,.364,.043,.153,0x6a6154)
 box(lamp,0,-.151,.136,.294,.113,.119,0xffe8bd,'lamp')
 box(lamp,0,-.212,.132,.319,.019,.128,0x98856d)
 luminaire(lamp,0,-.151,.231)
}
