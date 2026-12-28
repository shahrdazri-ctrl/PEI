// Street View source: Outside flight over the trailer (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=dkOZ4uj6Ouo_9f3s51vbdQ&heading=294&pitch=4&fov=43.07
// Steep external stair behind the trailer. The upper platform projects
// beyond the face of the small window. Access is from the Kent side.
{
 const p=edBlue,trim=0xf2eadb,cedar=0xb38c63,save=seed
 seed=486611
 const x=486.117,top=1.449,back=222.647,end=224.849,n=15,run=(end-back)/n,rise=.208
 blueDoor(group(485.537,0,221.083,pi/2,p),0,top,2.007,trim)
 box(p,486.413,top-.099,221.586,1.761,.194,2.126,0xcdb994,'wood')
 bluePad(p,485.546,487.292,220.522,back,top)
 for(let i=0;i<16;i++)box(p,486.413,top-.014,220.529+(i+.5)*.132,1.762,.029,.129,0xd7ba8f,'wood')
 for(let [u,z,w,d] of [[487.26,221.606,.087,2.194],[486.398,220.543,1.773,.077],[486.942,222.622,.723,.079]]){
  const a=group(u,top,z,d>w?pi/2:0,p),len=Math.max(w,d)
  box(a,0,.965,0,len,.074,.118,cedar)
  box(a,0,.126,0,len,.097,.119,cedar)
  for(let k=0;k<Math.floor(len/.115);k++)box(a,-len/2+.062+.115*k,.517,0,.109,.989,.043,pick([0xb99976,0xceb693,0xb59a84,0xd5bb93]),'wood')
  recordParcel(a,0,0,len,.069,false,2)
 }
 for(let z of [220.571,222.597]){
  box(p,487.195,.295,z,.106,4.386,.117,cedar)
  recordParcel(p,487.195,z,.103,.108,false,2)
 }
 beam(p,[487.216,2.486,222.602],[487.216,3.499,222.602],.035,cedar)
 beam(p,[487.216,3.499,222.602],[485.546,3.499,222.602],.034,cedar)
 for(let i=0;i<n;i++){
  const z=back+i*run,y=top-i*rise
  box(p,x,y-rise/2,z,.919,rise,.042,0xc7ac91,'wood')
  box(p,x,y-rise-.023,z+run/2,.987,.046,run+.042,0xb09070,'wood')
  bluePad(p,x-.481,x+.481,z,z+run,y-rise)
  for(let s of [-1,1])post(p,x+s*.341,y-rise/2,z+.025,.011,.009,0x7e694e).rotation.x=pi/2
 }
 for(let s of [-1,1]){
  const u=x+s*.482,h=(n-1)*rise
  const bar=(y,w,t)=>{box(p,u,y-h/2,(back+end)/2,w,t,Math.hypot(h,end-back)+.139,cedar,'wood').rotation.x=Math.atan2(h,end-back)}
  bar(top-.296,.061,.181)
  if(s===1){
   bar(top+.959,.072,.069)
   for(let j=0;j<3;j++)box(p,u,top+.349-h*j/2,back+(end-back)*j/2,.067,1.356,.077,cedar)
  }
  recordParcel(p,u,(back+end)/2,.061,end-back,false,2)
 }
 box(p,486.063,-1.786,225.304,1.134,.19,.911,0xb49573,'wood')
 bluePad(p,485.5,486.631,end,225.759,-1.691)
 seed=save
}
