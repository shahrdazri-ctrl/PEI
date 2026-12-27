// Street View source: Dark shutters and white walls (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=f-4HlPb45lC4fOjxPJuT0g&heading=305&pitch=6&fov=82.46
// The intermediate white house has four different windows. The outside
// sash switches sides below, while upstairs a fixed light fits between two
// narrow sashes. Each shutter has an open centre with individual louvers.
{
 const p=euston,save=seed
 seed=381982
 const o=group(111.647,0,183.042,0,p),chalk=0xf3f1eb,soffit=0xd8d7d1
 house(o,10.187,11.146,6.593,3.565,chalk,true,0x69686b,.702)
 box(o,0,.544,.009,10.158,.326,.069,0xc6a696,'redBlock')
 box(o,0,.735,.017,10.202,.107,.094,0xe8e5dc)
 box(o,0,6.491,.137,10.446,.087,.376,soffit)
 box(o,0,6.565,.306,10.512,.131,.085,chalk)
 for(let k=-26;k<27;k++)box(o,k*.193,6.451,.152,.015,.012,.312,0xb5b7b3)
 for(let k=-2;k<=2;k++)box(o,k*2.31,6.57,.334,.057,.169,.064,0xd8d7cd)
 const side=group(-5.091,0,-5.573,-pi*.5,o)
 pane(side,.304,8.037,.058,.763,1.227,1,chalk)
 pane(side,-3.28,4.66,.058,.758,1.227,1,chalk)
 // The relief of the slats is strongly visible in the morning shadow.
 function shutter(x,y,h){
  box(o,x,y,.082,.379,h,.082,0x303033)
  for(let s of [-1,1]){
   box(o,x+s*.175,y,.126,.036,h+.007,.033,0x443f3c)
   box(o,x,y+s*(h/2-.022),.126,.339,.039,.033,0x544d43)
  }
  for(let k=0;k<22;k++){
   const v=y+(k-10.5)*(h-.073)/22
   box(o,x,v,.137,.309,.041,.019,0x5c534c).rotation.x=-.562
  }
 }
 function windowBay(x,y,w,h,s){
  const upper=y>4
  for(let sign of [-1,1])shutter(x+sign*(w*.5+.224),y,h+.063)
  box(o,x,y,.062,w+.089,h+.079,.097,chalk)
  box(o,x,y,.114,w-.022,h-.022,.023,0x545557)
  box(o,x,y,.139,w-.063,h-.06,.028,upper?0x63686c:0x474c50,'glass')
  box(o,x,y-h*.5-.014,.101,w+.087,.049,.164,chalk)
  const sections=upper?[.245,.51,.245]:s<0?[.347,.653]:[.643,.357]
  let left=x-w*.5
  sections.forEach((ratio,j)=>{
   const span=ratio*w,u=left+span*.5,fixed=ratio>.41
   if(j)box(o,left,y,.171,.067,h,.071,chalk)
   if(!fixed){
    box(o,u,y+.012,.177,span-.053,.054,.058,chalk)
    if(upper||s<0){
     box(o,u,y+.28*h,.158,span-.069,h*.389,.011,upper?0x859197:0xafb9b8,'glass')
     box(o,u,y-.375*h,.157,span-.071,h*.132,.01,0x746e66,'glass')
    }else{
     for(let dir of [-1,1]){
      let a=u+dir*(span*.5-.046),b=u+dir*.082
      face(o,[[a,y+h*.46,.161],[b,y+h*.46,.161],[a-dir*.027,y-.182,.161]],0xece7dc)
     }
    }
   }else if(upper&&s<0){
    box(o,u,y+.33*h,.162,span-.042,h*.287,.015,0xded6c3)
    box(o,u,y+.192*h,.177,span-.032,.031,.022,0xe7dece)
   }else{
    const bottom=upper?-.461:s<0?-.452:-.155
    for(let k=0;k<19;k++){
     const px=u+(k-9)*(span-.061)/19
     let top=.464*h,b=(bottom+.027*Math.cos(.5*k))*h
     box(o,px,y+(top+b)*.5,.163,(span-.055)/19,top-b,.011,upper?
      [0xbeb8a9,0xc6c2b4,0xcfccc2][k%3]:[0xe5e0d4,0xdbd4c4,0xd0cfc0][k%3])
    }
    if(!upper&&s>0)box(o,u,y-.158,.168,span-.046,.054,.012,0xe9e2d7)
   }
   left+=span
  })
  if(s>0){
   for(let j=-1;j<2;j++){
    const q=group(x-.219+j*.271,y-h*.5+.037,.181,0,o)
    box(q,0,.071,0,.148,.141,.032,j===1?0x8c775a:0xbcb7ab)
    for(let k=-1;k<2;k++)box(q,k*.039,.19+j*.074,.001,.033,.168+j*.092,.021,0x667143).rotation.z=-k*.391
   }
  }
 }
 windowBay(-3.066,5.461,2.149,1.312,-1)
 windowBay(3.104,5.463,2.176,1.313,1)
 windowBay(-3.029,2.444,2.178,1.234,-1)
 windowBay(3.037,2.45,2.194,1.239,1)
 const east=group(5.093,0,-5.557,pi*.5,o)
 // A narrow enclosure projects from the side above the foundation.
 box(east,-.13,1.723,.147,2.786,1.031,.323,0xb5ac9d,'wood')
 box(east,-.13,2.266,.192,2.841,.102,.444,0x797063)
 for(let k=0;k<15;k++)box(east,(k-7)*.18-.13,1.729,.319,.036,1.088,.043,0x978d82)
 seed=save
}
