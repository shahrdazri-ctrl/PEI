  // The lower valance wraps the corners and stands proud of the pressed panel.
  // Splitting the lip from the body gives the boot and grille a visible recess.
  const valance=(u,t,shift=0)=>{
    const f=2*u-1,k=Math.sign(f),a=Math.min(1,1.2*Math.abs(f)),wing=Math.max(0,(Math.abs(f)-5/6)*6)
    const ht=base-.015+.206*t+.018*a**4
    const z=D-wing*(boxy?.173:.257)
    const angle=smooth((Math.abs(f)-.736)/.144)*pi*.5
    const lift=.012+.054*Math.sin(t*pi*.937)+shift
    const x=a*extent(s*z,ht)+lift*Math.sin(angle)
    return [k*x,ht,s*(endDepth(a,ht)-D+z+lift*Math.cos(angle))]
  }
  const valanceNormal=u=>[u-.5,0,s*(1-Math.abs(2*u-1))]
  const darkBumper=kind===1||(kind>=3&&!electric)
  grid(24,5,valance,valanceNormal,darkBumper?0x2b2c2f:white,darkBumper?0:1)
  grid(24,1,(u,t)=>valance(u,.129+t*.119,.004),valanceNormal,nose?black:0x4e4f52,0)
  grid(24,1,(u,t)=>valance(u,0,-.076*t),[0,-1,0],graphite)
  grid(24,1,(u,t)=>valance(u,1,-.046*t),up,white,1)
  if(nose&&electric){
    grid(16,3,(u,t)=>valance(.219+.562*u,.211+.389*t*(1-(2*u-1)**6),.008),front(1),black)
    for(const k of [-1,1]){
     grid(9,2,(u,t)=>valance(.5+k*(.308+.126*u),.702+.161*t+.063*u,.009),front(1),graphite)
    }
  }else if(nose){
    grid(18,4,(u,t)=>valance(.214+.572*u,.266+.579*t,.007),front(s),0x121518)
    for(let j=-5;j<=5;j++)tube([valance(.5+j*.047,.269,.011),valance(.5+j*.047,.799,.011)],.004,0x555354,0)
    for(let j=0;j<3;j++)tube(Array.from({length:10},(_,i)=>valance(.223+i*.061,.362+.152*j,.015)),.0061,0x33383c)
    for(let j of [-1,1]){
     grid(10,3,(u,t)=>valance(.5+j*(.298+.142*u),.221+.69*t,.013),front(1),0x151717)
     const fog=valance(.5+j*.364,.559,.022)
     ellipse(...fog,.051,.039,.014,0xc1c5c4,3,12,4)
     for(let k=0;k<2;k++)tube([valance(.5+j*.304,.266+.575*k,.021),valance(.5+j*.421,.241+.613*k,.021)],.008,0x606363,3)
    }
  }else{
    grid(24,3,(u,t)=>valance(u,.886+.136*t,.004),valanceNormal,white,1)
    for(let j of [-1,1]){
     if(!cabrio&&!jeep){
      const cut=[]
      for(let i=0;i<=9;i++){
       const ht=interp(y-.204,base+.276,i/9),f=.473+.063*(i/9)**2
       cut.push([j*f*extent(q,ht),ht,-endDepth(f,ht)-.005])
      }
      tube(cut,electric?.003:.006,electric?0x707176:graphite,0,4)
     }
     const lamp=valance(.5+j*.337,.843,.022)
     ellipse(...lamp,.088,.023,.012,0xb62b22,4,12,5)
     const tail=valance(.5+j*.31,.113,.026)
     if(!electric&&(j===-1||kind===1)){
      ellipse(...tail,.089,.043,.044,rim,3,12,6)
      tail[2]-=.025
      ellipse(...tail,.072,.032,.034,0x121416)
     }
    }
  }
