// Street View source: Scrolls on the iron steps (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=168&pitch=3&fov=53.47
// Four shallow risers, a deep landing and the two narrow iron sides.
// The horizontal rails carry scroll inserts. The slope changes at
// the post over the top nosing.
{
 const steps=group(1.339,0,.043,0,q)
 const width=1.798,flight=1.238,run=.284,rise=.187
 const iron=0x20232b,edge=0x484d58
 box(steps,0,.684,flight*.5,width-.074,.862,flight,graphite,'cement')
 box(steps,0,deck-.05,flight*.5,width,.092,flight+.052,blue)
 box(steps,0,deck-.02,flight+.011,width+.021,.04,.071,edge)
 for(let j=1;j<=3;j++){
  const z=flight+(j-.5)*run,y=deck-j*rise
  box(steps,0,(y+.241)*.5,z,width-.047,y-.264,run+.006,blue,'cement')
  box(steps,0,y-.027,z+.016,width+.025,.054,run+.048,graphite)
  box(steps,0,y-.012,z+run*.5+.023,width+.024,.022,.029,edge)
  for(let k=0;k<6;k++){
   patch(steps,range(-.873,.873),z+range(.083,.14),range(.027,.132),.012,pick([0x54545a,0x676568,0x282e37]),'plain',y+.001)
  }
 }
 for(let s of [-1,1]){
  const rail=group(s*.828,deck,0,0,steps)
  const head=.861,foot=.063,knee=flight-.044,heel=knee+run*3
  for(let [z,y] of [[.147,0],[knee,0],[heel,-rise*3]]){
   box(rail,0,y+.423,z,.027,.869,.03,iron)
   box(rail,0,y+.032,z,.051,.051,.078,coal)
   box(rail,0,y+.011,z,.084,.022,.086,0x181c22)
  }
  for(let y of [foot,head]){
   box(rail,0,y,(knee+.143)*.5,.041,.026,knee-.112,iron)
   const b=group(0,y-rise*1.5,(knee+heel)*.5,0,rail)
   b.rotation.x=Math.atan2(rise,run)
   box(b,0,0,0,.044,.029,Math.hypot(run,rise)*3+.031,iron)
   if(y===head){
    box(b,0,.016,0,.032,.011,Math.hypot(run,rise)*3+.043,0x4b4c52)
    box(rail,0,y+.016,(knee+.143)*.5,.036,.009,knee-.12,0x44484d)
   }
  }
  for(let i=1;i<6;i++){
   const z=.147+(knee-.147)*i/6
   box(rail,0,.462,z,.013,.792,.014,iron)
  }
  for(let i=1;i<=4;i++){
   const f=i/5
   box(rail,0,.46-rise*3*f,knee+run*3*f,.013,.78,.012,iron)
  }
  // Wrought loops mirrored around the vertical pickets.
  function curl(z,y,direction,flip,radius){
   let last=[0,y,z]
   for(let j=1;j<=14;j++){
    const t=j/14,a=t*2.273*pi
    const stretch=radius*(1-.67*t)
    const current=[0,y+flip*(radius-stretch*Math.cos(a))*1.38,
     z+direction*(stretch*Math.sin(a)+.32*t*radius)]
    beam(rail,last,current,.008,iron)
    last=current
   }
  }
  for(let t of [-1,1]){
   for(let j of [-1,1])curl(.147+(knee-.147)*.5+.064*j,.458,j,t,.076)
   curl(knee+.6*run*3,.451-1.84*rise,-t,t,.059)
  }
 }
 shade(steps,0,1.21,2.711,2.49)
}
