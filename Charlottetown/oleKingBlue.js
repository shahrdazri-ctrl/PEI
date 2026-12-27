// Street View source: Blue cottage at 21 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aQogL9SSS7J5oYJes-ERHw&heading=344&pitch=5&fov=72.26
// Pale blue clapboard cottage. The red sashes sit inside blue boards.
// The upstairs paired windows are centred on the main gable, while
// the narrow, single-sash dormers are set slightly behind the door.
{
 const p=euston,save=seed
 seed=381990
 const o=group(98.883,0,183.083,0,p)
 const whiteBlue=0xc7d8e1,trim=0x7192ab,coral=0x9b5848
 threeGables(o,8.579,10.166,4.275,7.011,7.311,6.08,3.538,
  [[-3.208,4.609,6.632,6.035,-.172,1.187],[3.219,4.558,6.615,6.014,-.158,1.123]],
  whiteBlue,'side',0x7897af,0x59595e)
 box(o,0,.303,.021,8.46,.255,.071,0xa26350,'redBlock')
 box(o,0,.478,.017,8.439,.083,.089,0xacc2d2)
 function sash(x,y,z,w,h,lights,style=0){
  const width=w/lights
  box(o,x,y,z+.071,w+.146,h+.183,.118,trim)
  box(o,x,y+h*.5+.117,z+.086,w+.206,.049,.141,0x698ba7)
  box(o,x,y-h*.5-.084,z+.116,w+.214,.085,.191,0x567796)
  for(let j=0;j<lights;j++){
   const u=x-w*.5+(j+.5)*width
   box(o,u,y,z+.141,width-.024,h,.068,coral)
   box(o,u,y,z+.187,width-.113,h-.108,.039,0x55595c,'glass')
   let m=width-.118
   // Pleated white curtains on the left, warm stripes and lace
   // edging on the right. Only the left dormer has the deep valance.
   for(let k=-4;k<=4;k++){
    let w=m/9,xx=u+k*w
    const cream=style===0?0xe4ddce:style===2?0xe6dac4:0xa29d90
    let c=k%2?cream:style===0?0xf4eee5:style===1?0x918d86:0xc5b69b
    if(style===3){
     box(o,xx,y+h*.286,z+.212,w*.888,h*.318,.013,c)
     for(let j=0;j<3;j++){
      box(o,xx,y-h*(.196+.067*j),z+.213,w*.46,.034,.009,0xddd4c3).rotation.z=k%2?.633:-.633
     }
    }else{
     const d=style===1?.752:.956
     box(o,xx,y+.006,z+.212,w*d,h-.164,.015,c)
     if(style===0||style===1)for(let f of [-1,1]){
      box(o,xx,y+f*(h*.09-.023*(k%2)),z+.228,w*.799,.044,.021,0xebe2cf).rotation.z=.705
     }
    }
   }
   box(o,u,y+.011,z+.235,width-.07,.046,.046,style===0?coral:0x665751)
  }
  for(let j=1;j<lights;j++)box(o,x+j*width-w*.5,y,z+.192,.058,h+.095,.087,trim)
 }
 for(let s of [-1,1]){
  sash(s*2.532,2.424,.012,1.346,1.637,2,s===-1?0:1)
  sash(s*3.219,5.277,s===-1?-.169:-.15,.869,1.146,1,s===-1?3:1)
  const side=group(s*4.283,0,-5.083,s*pi*.5,o)
  drain(side,s*4.798,4.288)
  box(side,0,.292,.046,10.12,.254,.081,0x9e6047,'redBlock')
 }
 sash(0,5.146,.123,1.234,1.612,2,2)
 box(o,-2.265,6.516,-4.853,.461,1.929,.673,0xb67852,'redBlock')
 box(o,-2.265,7.541,-4.853,.626,.121,.81,0xcaaf98)
 // Side window visible from the turn past the white dormers.
 const west=group(-4.283,0,-5.083,-pi*.5,o)
 pane(west,1.137,5.16,.036,.793,1.093,1,0x809bad)
 seed=save
}
