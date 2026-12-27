// A canted wood bay. Each window and sill sits on the same plane as
// the cladding, including the two returns. Width is measured at the wall.
function cantedBay(q,x,width,front,reach,base,yTop,col,frame,roofColour,rise,glassHeight=1.877,center=2.048,light=0xeeeadd){
 const b=group(x,0,.026,0,q)
 const profile=[[-width*.5,-.047],[-front*.5,reach],[front*.5,reach],[width*.5,-.047]]
 for(let j=1;j<=3;j++){
  const [a,v]=profile[j-1],[u,t]=profile[j],span=Math.hypot(u-a,t-v)
  const s=group((u+a)*.5,0,(v+t)*.5,Math.atan2(v-t,u-a),b)
  const glassWidth=span-(j===2?.285:.352)
  box(s,0,(base+yTop)*.5,-.039,span,yTop-base,.081,col,'side')
  pane(s,0,center,.051,glassWidth,glassHeight,1,frame)
  box(s,0,center-glassHeight*.5-.086,.082,span,.077,.197,frame)
  box(s,0,yTop-.135,.079,span+.101,.244,.197,light)
  box(s,0,base,.014,span+.04,.123,.129,light)
  box(s,0,yTop+.006,.124,span+.196,.071,.211,light)
 }
 for(let [u,v] of profile)box(b,u,(yTop+base)*.5,v,.102,yTop-base,.123,light)
 face(b,profile.map(([x,z])=>[x,base,z]),0x6e6053)
 let ring=profile.map(([x,z])=>[x*1.116,yTop+.03,z+.161])
 ring[0][2]=ring[3][2]=-.044
 for(let j=0;j<3;j++)face(b,[ring[j],ring[j+1],[0,yTop+rise,-.092]],roofColour,'roof')
 for(let s of [-1,1])beam(b,[s*front*.559,yTop+.057,reach+.165],[0,yTop+rise,-.092],.032,roofColour)
 return b
}
