// Street View source: Double doors and steel rails at the corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=A830HZr2hjzexo30zQgZbw&heading=3&pitch=0&fov=43.78
// Stair at the west end of the arched wall. Work in local metres
// above the sloping ground. Retain the full width between the rails.
{
 const p=group(314.492,0,349.609,-.0273,euston)
 const trim=0xd8d6ce,steel=0x797c7c,stone=0xd0bdab
 const level=1.074,run=1.717,tread=.306,count=6,rise=.159
 const foot=run+count*tread
 const floor=z=>level-rise*Math.max(0,Math.min(count+1,Math.ceil((z-run)/tread)))
 box(p,0,level+.999,-.076,1.91,3.039,.179,0x473f3c)
 for(let s of [-1,1]){
  box(p,s*.465,level+1.254,.016,.921,2.506,.088,s<0?0xeeeeef:0xf3f2f1)
  box(p,s*.941,level+1.259,.03,.057,2.569,.126,trim)
  for(let h of [.228,1.273,2.239])post(p,s*.914,level+h,.074,.013,.112,0x9d9486)
 }
 box(p,0,level+2.515,.025,1.909,.052,.124,trim)
 box(p,0,level+2.587,.021,2.079,.061,.154,0x87684e)
 box(p,.089,level+.928,.087,.043,.381,.041,0x454443)
 for(let y of [.753,1.109])box(p,.089,level+y,.075,.061,.039,.064,steel)
 box(p,-.112,level+1.215,.066,.112,.049,.012,0xcac6bf)
 box(p,0,level+.007,.084,1.917,.031,.14,iron)
 box(p,0,level*.5,run*.5,2.918,level,run,0xa99889,'cement')
 box(p,0,level-.054,run*.5,2.968,.108,run,stone,'cement')
 for(let j=0;j<count;j++){
  const z=run+tread*(.5+j),h=floor(z)
  box(p,0,h/2-.012,z,2.904,h-.024,tread,0xad9e8d,'cement')
  box(p,0,h-.033,z+.012,2.934,.066,tread+.009,stone,'cement')
  box(p,0,h-.015,z+.082,2.913,.031,.039,0xd7c4ac,'cement')
 }
 // Model the sloping handrail, bottom return, square newels and
 // individual steel pickets. The extended grip ends past the stair.
 for(let s of [-1,1]){
  const x=1.356*s,start=.122,end=foot+.297
  const upper=z=>level+.9-Math.max(0,z-run)*.496
  for(let [a,b] of [[start,run],[run,foot-.086]]){
   for(let delta of [0,.799])beam(p,[x,upper(a)-delta,a],[x,upper(b)-delta,b],.019,steel)
   const n=Math.ceil((b-a)/.119)
   for(let j=1;j<n;j++){
    let z=a+(b-a)*j/n
    if(z<foot-.022)post(p,x,upper(z)-.395,z,.009,.789,steel)
   }
  }
  for(let z of [start,run,foot-.086]){
   const top=upper(z),bottom=floor(z)-.086
   box(p,x,(top+bottom)/2,z,.042,top-bottom,.042,steel)
   box(p,x,bottom+.096,z,.083,.02,.083,iron)
  }
  beam(p,[x,upper(foot-.086),foot-.086],[x,upper(end),end],.019,steel)
  beam(p,[x,upper(end),end],[x,upper(end)-.279,end],.018,steel)
  beam(p,[x,upper(end)-.279,end],[x,upper(end)-.279,foot-.086],.018,steel)
  recordParcel(p,x,foot/2,.053,foot,false,2)
 }
 // Same section for the walking eye, including the landing. Do not
 // turn the stair into another car surface.
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:-1.455,x2:1.455,z1:0,z2:foot,sample:(x,z)=>[floor(z)]})
 walkLot(p,-2.934,2.091,0,6.537)
 for(let i=0;i<4;i++)for(let j=0;j<2;j++)
  patch(p,-2.296+i*1.274,foot+.705+1.397*j,1.265,1.386,0xd4c6af,'cement',.126)
 for(let j=0;j<3;j++)patch(p,-2.209,.581+j*1.189,1.522,1.181,0xccbca8,'cement',.127)
}
