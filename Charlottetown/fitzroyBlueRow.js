// Street View source: Three doors on Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=146&pitch=6&fov=87.01
// The six upper windows locate the plane of this wall. It recedes about
// 82 cm between the air conditioner and the fan at the opposite end.
{
 const save=seed,p=euston
 seed=218225
 const q=group(206.495,0,135.216,pi-.0448,p)
 const blue=0x567ba1,trim=0xe7eced,edge=0xc6d1d2,ink=0x22272e,pine=0xbf8e61
 const d=10.129,w=18.32,a=w*.5,h=7.294
 box(q,0,.484,-d*.5,w-.088,1.02,d-.024,0x83796e,'cement')
 box(q,0,4.079,-d*.5,w,6.457,d,blue,'side')
 // The blue siding on the street side sits
 // over the white sill of the foundation on the driveway side.
 box(q,0,.891,.034,w+.058,.068,.109,0x354e68)
 box(q,0,4.219,.021,w,.047,.055,0x3d576d)
 box(q,0,h+.046,-d*.5,w+.461,.169,d+.481,0x5b5551,'roof')
 box(q,0,h+.174,-d+.069,w+.311,.301,.194,0x647989)
 const ends=[]
 for(let side of [-1,1]){
  const wing=group(side*a,0,0,side*pi*.5,q)
  ends.push(wing)
  box(wing,side*d*.5,.933,0,d,.062,.113,edge)
  for(let z of [0,-d])box(q,a*side,3.991,z,.116,6.618,.132,trim)
  box(wing,side*d*.5,7.157,.137,d+.37,.11,.315,trim)
  box(wing,side*d*.5,7.261,.294,d+.638,.173,.073,edge)
  post(q,side*(a-.089),4.017,.149,.037,6.169,trim)
  beam(q,[side*(a-.089),.942,.148],[side*(a-.086),.806,.29],.041,edge)
  for(let y of [1.095,3.158,5.437,6.948])box(q,side*(a-.087),y,.131,.122,.041,.104,edge)
 }
 // Short, individually moulded brackets under the projecting cornice.
 function cornice(frame,x0,len,n,front){
  const u=x0+len*.5
  for(let [height,z,b,dz,tint] of [[6.931,.028,.327,.095,edge],[7.131,.162,.095,.352,trim],[7.242,.311,.174,.081,edge],[7.365,.344,.082,.103,trim],[7.421,.308,.041,.224,0x6c7c80]]){
   box(frame,u,height,z,len,b,dz,tint)
  }
  for(let i=0;i<n;i++){
   const x=x0+(i+.5)*len/n
   box(frame,x,7.03,.191,.102,.083,.238,trim)
   box(frame,x,6.958,.145,.079,.098,.151,trim)
   box(frame,x,6.886,.116,.065,.085,.088,edge)
   if(front)box(frame,x,6.89,.146,.088,.026,.086,trim)
  }
 }
 cornice(q,-a-.294,w+.588,33,true)
 for(let side of [-1,1])cornice(ends[side<0?0:1],side<0?-d-.26:-.293,d+.553,18,false)
 shade(q,0,-4.89,w+3.971,d+3.5)
 function sash(frame,x,base,w,h,blind,bottom){
  const b=group(x,base,.034,0,frame)
  const glassW=w-.191,boxH=(h-.22)*.5
  box(b,0,h*.5,.016,w-.098,h-.105,.071,0x52617a)
  for(let i of [-1,1]){
   box(b,i*(w*.5-.037),h*.5,.069,.085,h,.106,trim)
   box(b,i*(w*.5-.099),h*.5,.065,.047,h-.083,.043,edge)
  }
  for(let y of [.04,h-.039])box(b,0,y,.078,w,.08,.103,trim)
  box(b,0,h+.009,.069,w+.045,.026,.134,edge)
  box(b,0,.025,.122,w+.056,.048,.114,trim)
  box(b,0,h*.5,.094,w-.147,.051,.081,trim)
  for(let k of [-1,1]){
   const z=k>0?.063:.082
   box(b,0,h*.5+k*(h-.127)*.25,z,glassW,boxH,.038,k>0?0x678197:bottom,'glass')
  }
  if(blind){
   box(b,0,h-.107-blind*.5,.109,glassW,blind,.016,0xb2c3ce,'glass')
   box(b,0,h-.117-blind,.121,glassW,.026,.025,0xb1babe)
   for(let i=0;i<blind/.062;i++)box(b,0,h-.098-i*.062,.121,glassW,.007,.013,0x8f9b9f,'glass')
  }
  return b
 }
 const upper=[-6.76,-4.023,-.981,2.021,3.871,6.58].map((x,i)=>
  sash(q,x,[4.912,4.906,4.874,4.875,4.931,4.915][i],1.012,1.804,[.661,1.048,.728,1.177,.797,.998][i],i===0?0x313637:i===4?0x232c32:0x475968))
 const low=[-6.753,-.993,6.57].map((x,i)=>sash(q,x,[1.656,1.621,1.602][i],1.045,2.102,[1.372,.942,1.013][i],i===1?0x30292c:0x343c46))
 sash(ends[0],-2.059,1.749,.779,1.967,1.067,0x3b4547)
 door(ends[0],-7.565,.574,0,trim)
 // Twin circular fans and a box air conditioner occupy opposite
 // ends of the row. They sit above, and clear of, the sill lip.
 for(let i of [-1,1]){
  const fan=group(i*.198,.329,.131,0,upper[0])
  box(fan,0,0,0,.405,.406,.081,0x858b8e)
  for(let [r,t,z] of [[.179,0x242b31,.056],[.043,0x6d777c,.083]])post(fan,0,0,z,r,.032,t).rotation.x=pi*.5
  for(let j=0;j<6;j++){
   const blade=group(0,0,.078,0,fan);blade.rotation.z=tau*j/6
   box(blade,.091,0,0,.148,.052,.016,0x606971).rotation.z=-.303
  }
 }
 const ac=upper[5]
 box(ac,0,.354,.239,.654,.47,.412,0xb9b8b3)
 for(let j=0;j<9;j++)box(ac,.067,.192+j*.039,.449,.439,.021,.015,0x474945)
 for(let j of [-1,1])box(ac,-.215,.306+j*.069,.452,.073,.054,.019,0x6b6f71)
 box(ac,0,.593,.163,.814,.045,.31,edge)
 // INCLUDE fitzroyCanopies
 // INCLUDE fitzroyService
 // INCLUDE fitzroyRowBeds
 // INCLUDE fitzroyFarLane
 seed=save
}
