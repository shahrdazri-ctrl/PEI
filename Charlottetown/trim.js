  // The lower valance wraps the corners and stands proud of the pressed panel.
  // Splitting the lip from the body gives the boot and grille a visible recess.
  const valance=(u,t,shift=0)=>{
    const f=2*u-1,h=base-.022+.187*t+.028*Math.pow(Math.abs(f),4)
    const d=corner(1)-corner(f)+.041+.043*Math.sin(t*pi*.815)+shift
    return [f*(B-.133+.025*Math.sin(pi*t)),h,s*(D+d-.111*Math.pow(f,8))]
  }
  grid(22,4,valance,front(s),kind===1||kind>=3?0x2b2c2f:white,kind===1||kind>=3?0:1)
  grid(22,1,(u,t)=>valance(u,.129+t*.119,.004),front(s),nose?black:0x4e4f52,0)
  if(nose){
    grid(18,4,(u,t)=>valance(.214+.572*u,.266+.579*t,.007),front(s),0x121518)
    for(let j=-5;j<=5;j++)tube([valance(.5+j*.047,.269,.011),valance(.5+j*.047,.799,.011)],.004,0x555354,0)
    for(let j=0;j<3;j++)tube(Array.from({length:10},(_,i)=>valance(.223+i*.061,.362+.152*j,.015)),.0061,0x33383c)
    for(let j of [-1,1]){
     const x=j*.618
     grid(10,3,(u,t)=>valance(.5+j*(.298+.142*u),.221+.69*t,.013),front(1),0x151717)
     const fog=valance(.5+j*.364,.559,.022)
     ellipse(...fog,.051,.039,.014,0xc1c5c4,3,12,4)
     for(let k=0;k<2;k++)tube([valance(.5+j*.304,.266+.575*k,.021),valance(.5+j*.421,.241+.613*k,.021)],.008,0x606363,3)
    }
    for(let j of [-1,1]){
     let outer=[]
     for(let i=0;i<11;i++){
       let t=i*.1,f=(g-.063+t*.066)/B
       outer.push([j*(g-.06+.063*t),y-h-.096+t*h,D+.035+corner(1)-corner(f)])
     }
     tube(outer,.009,0xc2c3c1,3)
    }
  }else{
    grid(22,2,(u,t)=>{
      let f=2*u-1,ht=base+.175+t*.124
      return [f*(B-.166),ht+.037*Math.pow(f,4),-D-corner(1)+corner(f)-.025-.012*Math.sin(pi*t)]
    },front(-1),white,1)
    for(let j of [-1,1]){
     let edge=[],cut=[],lip=[]
     for(let i=0;i<17;i++){
      let t=i/16
      const u=.5+j*.431*t,h1=y-.232-.236*Math.pow(t,3)
      const f=.469+.087*t
      let x=f*B
      edge.push([j*x,y-.143-t*.336,-D-corner(1)+corner(f)-.016])
      cut.push([j*x,base+.247,-D-corner(1)+corner(f)-.054])
      lip.push([j*t*.644,y+.061-.026*t*t,-D-corner(1)+corner(.82*t)-.014])
     }
     tube(edge,.007,graphite)
     tube(lip,.011,white,1)
     const lamp=valance(.5+j*.388,.843,.022)
     ellipse(...lamp,.088,.023,.012,0xb62b22,4,12,5)
     const tail=valance(.5+j*.31,.113,.026)
     if(j===-1||kind===1){
      ellipse(...tail,.089,.043,.044,rim,3,12,6)
      tail[2]-=.025
      ellipse(...tail,.072,.032,.034,0x121416)
     }
    }
    if(kind===1||kind===3||van){
     const yy=y+.003
     grid(13,2,(u,t)=>{
      let f=2*u-1
      return [f*.446,yy-.072+t*.052,-D-corner(1)+corner(f*.581)-.018]
     },front(-1),0x4a1a1c,0)
    }
  }
