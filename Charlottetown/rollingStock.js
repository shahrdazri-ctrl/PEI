 // Wound tire shoulders, recessed rotors and wheel lips. The axle value rotates
 // the tire vertices about their real centers even when they share a body mesh.
 const wheel=B-.083
 for(let s of [-1,1])for(let a of [-half,half]){
  axle=a
  const ring=(points,c,m=0,res=detail?24:12)=>{
   for(let i=1;i<points.length;i++){
    let [w0,r0]=points[i-1],[w1,r1]=points[i]
    grid(res,1,(t,k)=>{
     let ang=t*tau,rad=R*interp(r0,r1,k)
     return [(wheel+interp(w0,w1,k))*s,R+rad*Math.cos(ang),a+rad*Math.sin(ang)]
    },t=>[(r0-r1)*s,(w1-w0)*Math.cos(t*tau),(w1-w0)*Math.sin(t*tau)],c,m)
   }
  }
  if(detail){
   ring([[-.121,.72],[-.122,.897],[-.096,.98],[-.063,1],[.069,1],[.109,.947],[.12,.79],[.103,.681]],rubber,0)
   ring([[.091,.695],[.123,.68],[.123,.62],[.094,.595]],0xccced1,3)
   ring([[.047,.627],[.045,0]],black)
   ring([[.065,.474],[.067,.115]],0x626365,3)
   ring([[.13,.173],[.137,.136],[.138,0]],0x979b9d,3,14)
   let count=kind===1?7:truck?6:5
   for(let i=0;i<count;i++){
    const theta=i*tau/count
    for(let j of [-1,1]){
     let phi=theta+j*.105
     slab(s*(wheel+.104),R+Math.cos(phi)*.389*R,a+Math.sin(phi)*.389*R,.038,.536*R,(boxy?.133:.088)*R,rim,3,0,phi+j*.161)
    }
    if(!van)ellipse(s*(wheel+.134),R+.112*R*Math.cos(theta),a+.112*R*Math.sin(theta),.009,.009,.009,0x484747,3,5,3)
   }
  }else{
   ring([[-.084,.97],[.107,.97],[.109,.65]],rubber)
   ring([[.11,.65],[.113,.557]],0xb7b9bf,3)
   ring([[.114,.557],[.115,.016]],0x34353a)
   for(let i=0;i<5;i++){
    let a0=i*tau/5
    grid(1,1,(t,k)=>{
     const phi=a0+(t-.5)*.414+.186*k,rad=R*interp(.049,.588,k)
     return [(wheel+.119)*s,R+Math.cos(phi)*rad,a+Math.sin(phi)*rad]
    },side(s),0x9b9a95,3)
   }
  }
  axle=0
 }
