// Street View source: Unequal blinds above the gravel (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=upSRkVHepN3QX3PBKuTr1Q&heading=303&pitch=-2&fov=41.31
// Kent has a pair of recessed double hung windows over two unequal
// openings. The larger blind stops above a pale panel in the lower corner.
{
 const trim=0xf8f5ed,edge=0xdcdcd3
 function sash(q,x,base,w,h,blind,split=.48,lace=false){
  const a=group(x,base,.039,0,q),u=w-.214,t=h-.209
  box(a,0,h/2,.015,w,h,.07,trim)
  box(a,0,h/2,.055,u+.067,t+.059,.048,0x818078)
  box(a,0,h/2,.078,u+.05,t+.042,.02,edge)
  part(a,plane,0,h/2,.091,u,t,1,base<1?0x2a2825:0x29364b,'glass')
  box(a,0,h,.047,w+.016,.046,.108,trim)
  box(a,0,.007,.064,w+.025,.062,.159,trim)
  if(blind){
   const y=h/2+t/2-blind*t
   box(a,0,y+blind*t/2,.098,u,blind*t,.009,base>1?0xbfc4c6:0xe6e2da)
   for(let i=0;i<blind*t-.019;i+=.035)box(a,0,y+i,.104,u,.007,.005,0xa3a3a1)
  }
  if(lace)for(let j=0;j<18;j++){
   const v=.163+.045*Math.cos(j*2.05)
   box(a,(j-8.5)*u/18,h-.109-v/2,.101,u/18,v,.012,j%2?trim:0xc4bfb2)
  }
  if(split)box(a,0,h*split,.121,u+.033,.047,.048,edge)
 }
 for(let x of [-1.067,1.046])sash(blueKent,x,2.548,1.019,1.674,.379,.481)
 sash(blueLow,-2.159,-.46,1.075,1.461,.386,0)
 box(blueLow,-1.942,-.243,.155,.397,.278,.019,0xede6d9)
 sash(blueLow,.91,-.179,.933,1.081,0,.467,true)
 box(blueLow,.91,-.473,.063,.327,.292,.033,trim)
 for(let i=0;i<2;i++)box(blueLow,.91,-.398-i*.041,.081,.19,.017,.005,0xb69381)
 box(blueLow,-1.461,-.824,.062,.141,.114,.102,trim)
 for(let x of [-1.079,1.631])sash(blueWest,x,2.312,1.039,1.781,.413,.504)
 sash(blueWest,-1.057,-.796,1.082,2.07,.507,.424)
 sash(blueCourt,-.399,1.935,.887,1.184,.435,.443)
 sash(blueCourt,-1.381,-.417,.654,1.166,.395,.455)
 sash(blueCourt,1.238,-.301,.876,1.197,.465,.419)
 const a=group(479.811,0,224.603,0,edBlue)
 for(let s of [-1,1])sash(a,s*.326,2.097,.689,1.042,0,0)
 sash(blueWing,.017,2.041,1.081,1.839,.493,.43)
 sash(blueWing,.013,-.668,1.089,1.801,.378,.561)
 const side=group(485.54,0,221.417,pi/2,edBlue)
 sash(side,-2.211,2.117,1.042,1.687,.301,.482)
 sash(side,-2.303,.369,.779,.763,.218,.493)
 box(side,0,4.46,.068,.269,.31,.093,trim)
 box(blueWing,1.391,-.254,.089,.274,.298,.158,trim)
 // Round vents, each with a built up white border and horizontal blades.
 for(let [q,y,r] of [[blueKent,5.792,.218],[blueWest,5.687,.183],
  [group(481.492,0,221.457,pi/2,edBlue),5.733,.19]]){
  post(q,0,y,.051,r,.08,trim).rotation.x=pi/2
  post(q,0,y,.092,r-.035,.017,0x737776).rotation.x=pi/2
  for(let j=-3;j<=3;j++)box(q,0,y+j*.038,.114,2*Math.sqrt((r-.036)**2-(j*.038)**2),.024,.027,trim)
 }
}
// The plinth shows a low pair of lights just above the grass. The
// diagonal view from the east clears the weeds covering the sill.
{
 const trim=0xeeeae0,q=group(475.536,-1.707,231.361,0,edBlue)
 box(q,0,0,0,.702,.386,.085,trim)
 for(let x of [-.154,.154]){
  box(q,x,0,.044,.283,.306,.017,0x433f39)
  box(q,x,0,.054,.25,.278,.012,0x717577,'glass')
 }
 box(q,0,-.18,.039,.733,.038,.129,0xe5e1d9)
}
