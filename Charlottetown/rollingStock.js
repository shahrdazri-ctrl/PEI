 // Wound tire shoulders, recessed rotors and wheel lips. The axle value rotates
 // the tire vertices about their real centers even when they share a body mesh.
 const wheel=B-(boxy?.112:.128)
 const alloy=electric?0x24262a:truck?0x202124:0xb0b0af,finish=truck||electric?5:3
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
   ring([[.091,.695],[.123,.68],[.123,.62],[.094,.595]],alloy,finish)
   ring([[.047,.627],[.045,0]],black)
   ring([[.065,.474],[.067,.115]],truck?0x383a3b:0x626365,truck?0:3)
   ring([[.13,.173],[.137,.136],[.138,0]],alloy,finish,12)
   const count=electric?10:van?7:kind===8?6:5
   for(let i=0;i<count;i++){
    const theta=i*tau/count
    if(truck||electric||kind===1){
     const spoke=(t,f,off=0)=>{
      const r=R*(.135+.51*t)
      const w=R*interp(electric?.056:truck?.101:.145,electric?.092:truck?.071:.123,t)
      const x=wheel+.136-.022*t+.012*Math.sin(t*pi)-.017*f*f+off
      const bend=f*w+.026*Math.sin(t*pi)
      return [s*x,R+r*Math.cos(theta)-bend*Math.sin(theta),a+r*Math.sin(theta)+bend*Math.cos(theta)]
     }
     grid(4,4,(t,f)=>spoke(t,f*2-1),side(s),alloy,finish)
     for(const j of [-1,1])grid(4,1,(t,u)=>spoke(t,j,-.039*u),[0,-j*Math.sin(theta),j*Math.cos(theta)],truck||electric?0x18191a:0x707375,finish)
     if(kind===1)grid(4,1,(t,u)=>spoke(.121+.791*t,(u-.5)*.362,.001),side(s),0x8b8d8f,3)
    }else for(let j of [-1,1]){
     let phi=theta+j*.105
     slab(s*(wheel+.104),R+Math.cos(phi)*.389*R,a+Math.sin(phi)*.389*R,.038,.536*R,(boxy?.133:.088)*R,rim,3,0,phi+j*.161)
    }
    if(!van&&(!electric||i%2===0))ellipse(s*(wheel+.134),R+.112*R*Math.cos(theta),a+.112*R*Math.sin(theta),.011,.011,.011,truck?0xbfbca9:0x484747,3,5,2)
   }
  }else{
   ring([[-.084,.97],[.107,.97],[.109,.65]],rubber)
   ring([[.11,.65],[.113,.557]],alloy,finish)
   ring([[.114,.557],[.115,.016]],0x34353a)
   for(let i=0;i<5;i++){
    let a0=i*tau/5
    grid(1,1,(t,k)=>{
     const phi=a0+(t-.5)*.414+.186*k,rad=R*interp(.049,.588,k)
     return [(wheel+.119)*s,R+Math.cos(phi)*rad,a+Math.sin(phi)*rad]
    },side(s),alloy,finish)
   }
  }
  axle=0
 }
