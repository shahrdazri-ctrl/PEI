// Street View source: Stair over the grass (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=116&pitch=2&fov=25.58
// Timber stair in the gap beside 246. Eleven visible tread noses
// including the edge of the landing. It stops well clear of the
// grass on two narrow legs. The outer guard turns around a deeper
// platform at the white upstairs door.
{
 const rail=0x797874,tread=0x817968,old=0x675b4c,grey=0x686967
 const pine=[0x928a7e,0x726c60,0x71695e,0x847e70,0x716d65,0x938371]
 const first=3.116,head=5.417,run=(head-first)/10,rise=.2,h=3.639
 const end=8.622,deep=1.684
 function spar(x,y,z,x1,y1,w,d,c){
  const member=box(stairs,(x+x1)*.5,(y+y1)*.5,z,Math.hypot(x1-x,y1-y),w,d,c,'wood')
  member.rotation.z=Math.atan2(y1-y,x1-x)
 }
 for(let j=0;j<10;j++){
  const x=first+run*j,y=h-(10-j)*rise
  box(stairs,x+.107,y-.026,.755,.261,.052,1.464,pick(pine),'wood')
  for(let z of [.117,.734,1.347]){
   box(stairs,x+.136,y-.095,z,.18,.123,.053,old,'wood')
   box(stairs,x+.08,y-.022,z,.014,.049,.018,slate)
  }
 }
 for(let z of [.12,.739,1.355]){
  spar(first-.018,1.429,z,head+.317,h-.094,.159,.056,old)
  if(z!==.739){
   box(stairs,first+.037,1.122,z,.073,.762,.075,grey,'wood')
   box(stairs,first+.034,.778,z,.172,.037,.143,slate)
  }
 }
 // Guard boards and square uprights outside the three stringers.
 for(let k of [0,5,10]){
  const x=first+.052+k*run,y=1.639+k*rise
  box(stairs,x,y+.369,1.316,.084,1.339,.086,pick(pine),'wood')
  for(let d of [-.154,.339,1.004])post(stairs,x,y+d,1.365,.013,.018,iron).rotation.x=pi*.5
 }
 for(let [y,d] of [[2.541,.068],[1.916,.119]]){
  spar(first-.052,y,1.364,head+.136,y+2.102,.074,d,rail)
 }
 const width=end-head,mid=head+width*.5
 for(let j=0;j<21;j++)box(stairs,head+(j+.5)*width/21,h-.021,deep/2,width/21-.008,.042,deep+.032,pick(pine),'wood')
 for(let z of [.072,deep-.061])box(stairs,mid,h-.121,z,width,.174,.115,tread,'wood')
 for(let j=0;j<=6;j++)box(stairs,head+.047+(width-.094)*j/6,h-.126,deep*.5,.086,.178,deep-.071,pick(pine),'wood')
 for(let [x,s] of [[5.685,1],[8.312,-1]]){
  box(stairs,x,2.108,1.565,.144,2.728,.151,old,'wood')
  spar(x,2.731,1.572,x+s*.679,3.481,.086,.087,old)
  spar(x,.943,1.537,x-.943,3.413,.059,.052,tread)
  box(stairs,x,.781,1.569,.212,.119,.217,0x777671,'cement')
 }
 for(let x of [head+.047,mid,end-.065]){
  box(stairs,x,h+.478,deep-.028,.094,1.207,.091,rail,'wood')
 }
 for(let y of [h+.506,h+1.052]){
  box(stairs,mid,y,deep,.036+width,.084,.065,grey,'wood')
  box(stairs,end-.049,y,deep*.5,.08,.087,deep,rail,'wood')
  box(stairs,head+.046,y,1.493,.075,.061,.367,rail,'wood')
 }
 box(stairs,mid,h+1.106,deep-.027,width+.041,.036,.149,rail,'wood')
 box(stairs,end-.066,h+1.106,.793,.131,.031,1.57,rail,'wood')
}
