// Street View source: Number 165 on Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=V37RFBgLScsTbujTYYhsyA&heading=206&pitch=4&fov=72.25
// Double-hung openings seen from Cumberland, with one high
// opening on the gable toward 161. Upper glass catches more sky.
function cornerSash(wall,x,sill,w,h,lo,hi,curtains=0){
 const sash=group(x,sill,.015,0,wall)
 const g=w-.206,b=h-.197,mid=b*.484+.103
 box(sash,0,h*.5,.006,w+.035,h+.029,.054,zinc)
 box(sash,0,h*.5,.033,w-.047,h-.062,.05,iron)
 for(let a of [-1,1]){
  box(sash,a*(w*.5-.045),h*.5,.071,.09,h,.097,white)
  box(sash,a*(w*.5-.097),h*.5,.096,.031,h-.123,.046,pearl)
  box(sash,0,h*.5+a*(h*.5-.045),.069,w-.093,.086,.107,white)
  box(sash,0,h*.5+a*(h*.5-.092),.089,w-.166,.029,.044,trim)
 }
 box(sash,0,h-.004,.093,w+.04,.026,.122,aluminium)
 box(sash,0,.013,.107,w+.013,.039,.122,trim)
 for(let i of [0,1]){
  const y=i?mid:.094,height=i?h-.092-y:mid-y
  const z=i?.057:.071
  box(sash,0,y+height*.5,z,g,height,.026,i?hi:lo,'glass')
  if(curtains&&i===1){
   for(let j=0;j<curtains;j++){
    const left=-g*.5+(j+.5)*g/curtains
    const len=height*(.97+.027*Math.cos(j+j*j*.27))
    box(sash,left,y+height-len*.5,z+.018,g/curtains*.94,len,.009,
     pick([0x333433,0x29292b,0x34312e,0x242527]),'glass')
   }
  }
 }
 box(sash,0,mid,.102,g+.014,.049,.062,pearl)
 box(sash,.018,mid+.023,.109,.108,.031,.065,aluminium)
}
{
 const streetSash=(z,sill,h,l,u,curtain)=>cornerSash(street,.108-z,sill,1.195,h,l,u,curtain)
 streetSash(2.204,1.97,1.266,0x141921,0x1c2430)
 streetSash(10.004,1.986,1.267,0x19242e,0x282a2c,19)
 streetSash(2.204,4.719,1.266,0x23313f,0x3f5668)
 streetSash(4.643,4.727,1.265,0x172430,0x334958)
 streetSash(10.004,4.726,1.268,0x37414a,0x687479)
 cornerSash(back,2.346,4.717,1.237,1.251,0x242529,0x28333b)
}
