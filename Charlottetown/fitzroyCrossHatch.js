// Street View source: Rear lamps and five-spoke wheels (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=181&pitch=-3&fov=29.72
// The tail lamps wrap round both corners. Their clear lower strips
// turn at the boot seam, above the long silver bumper insert.
{
 function end(s,u,y,out=0){
  const rear=s<0,z=rear?-2.153:2.009
  const curve=rear?.084:.064
  const lip=.052*Math.sin(pi*softstep(.289,.621,y))
  return [u*skin(y,z),y,z+s*(curve*(1-u*u)+out+lip)]
 }
 for(let s of [-1,1]){
  const z=s<0?-2.153:2.009
  panel(28,18,(u,t)=>end(s,u*2-1,blend(.247,edge(z),t)),body,'clearcoat',s<0)
  panel(24,5,(u,t)=>end(s,u*2-1,blend(.215,.432,t),.024),ash,'plain',s<0)
  panel(19,4,(u,t)=>end(s,(u*2-1)*(.73+.074*t),.235+.138*t,.038),satin,'sheet',s<0)
  for(let i=0;i<2;i++){
   cord(u=>end(s,2*u-1,.438+i*.045,.032),22,.012,i?deep:seal)
  }
 }
 // The lower part of the tailgate turns up beneath the lamp tips.
 const outline=[[-.735,1.141],[-.624,.912],[-.578,.619],[-.504,.536],
  [.504,.536],[.578,.619],[.624,.912],[.735,1.141]]
 for(let j=1;j<outline.length;j++){
  const [a,b]=outline[j-1],[x,y]=outline[j]
  cord(t=>end(-1,blend(a,x,t),blend(b,y,t),.006),4,.006,seal)
 }
 const rearBand=(u,t)=>end(-1,1.136*(u-.5),.869+.069*t,.021)
 panel(19,2,rearBand,deep,'sheet',true)
 cord(t=>rearBand(t,.948),17,.009,highlight)
 // The vehicle registration is blurred in the panorama.
 box(q,0,.809,-2.229,.379,.212,.042,seal)
 box(q,0,.809,-2.256,.321,.163,.016,0x929d9f)
 const badge=new T.SphereGeometry(1,12,6)
 part(q,badge,0,1.014,-2.237,.062,.027,.014,satin,'sheet')
 part(q,badge,0,1.016,-2.245,.051,.021,.011,0x313f54,'sheet')
 for(let s of [-1,1]){
  // The upper red blade starts on the shoulder above the wheel.
  const blade=(u,t)=>{
   const z=blend(-1.59,-2.153,u),h=edge(z)
   return side(s,z,h+.042-(.021+.189*softstep(0,.8,u))*t,.014)
  }
  const across=(u,t)=>{
   const v=1-.47*u
   const y=1.184+.033-.101*u-(.215-.184*u*u)*t
   return end(-1,s*v,y,.012)
  }
  panel(14,6,blade,red,'sheet',s>0)
  panel(11,5,across,red,'sheet',s>0)
  for(let sample of [blade,across]){
   const clearStrip=(u,t)=>{
    const a=sample(sample===blade?.414+.575*u:.735*u,.557+t*.272)
    return [a[0]+s*.008,a[1],a[2]-.009]
   }
   panel(12,4,clearStrip,light,'displayGlass',s>0)
   cord(t=>sample(t,.05),10,.009,stop)
   cord(t=>sample(t,.982),12,.011,ash)
   for(let i=0;i<4;i++){
    const a=clearStrip(.132+.211*i,.5)
    part(q,badge,a[0]+s*.004,a[1],a[2]-.006,.014,.019,.013,0x999ea1,'sheet')
   }
  }
  const reflector=(u,t)=>{
   const z=-1.786-u*.345
   return side(s,z,.487+.065*t+.027*u,.009)
  }
  panel(10,2,reflector,red,'sheet',s>0)
  panel(8,2,(u,t)=>end(-1,s*(.802+.198*u),.499+.066*t,.029),red,'sheet',s>0)
  const tube=group(s*.527,.233,-2.196,0,q)
  post(tube,0,0,0,.046,.164,satin,'sheet').rotation.x=pi*.5
  post(tube,0,0,-.087,.038,.019,seal).rotation.x=pi*.5
 }
 // Roof-level spoiler, narrow brake strip and bottom-pivot wiper.
 panel(18,3,(u,t)=>{
  const a=2*u-1
  return [a*(.678-.029*t),1.636-.054*a*a-.044*t,-1.661+t*(-.277+.084*a*a)]
 },body,'clearcoat')
 cord(t=>[.419*(t-.5),1.568,-1.929],6,.012,red)
 beam(q,[.268,1.214,-2.216],[.021,1.231,-2.198],.014,seal)
 beam(q,[.068,1.239,-2.201],[-.33,1.236,-2.174],.014,seal)
 // A shallow recessed grille closes the side facing the house.
 panel(14,5,(u,t)=>end(1,(u-.5)*(.994+.271*t),.408+.282*t,.039),seal,'plain')
 for(let j=0;j<4;j++)cord(t=>end(1,(t-.5)*(1.017+.056*j),.456+j*.06,.051),13,.011,ash)
 for(let s of [-1,1])panel(9,3,(u,t)=>end(1,s*(.573+.419*u),.704+.098*t+.033*u,.023),0xc5cecc,'displayGlass')
}
