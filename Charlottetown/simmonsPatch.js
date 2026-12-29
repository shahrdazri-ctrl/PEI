// Street View source: Pale areas over the five low windows of West Wing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=288.9&pitch=0.67&fov=25.5
{
 const old=seed
 seed=223412
 const p=group(223.347,1.2,346.458,pi/2,euston)
 // Pale repairs and weathering along the lower part of the concrete.
 // Several vertical trails run down the brick to the second patch.
 for(const [x,w,h] of [[1.447,1.124,.319],[3.51,.813,.156],[4.51,1.204,.383],
  [5.581,1.203,.257],[6.651,.406,.194],[7.831,1.031,.227],[9.737,.509,.213],[10.721,.487,.384]]){
  const cols=Math.ceil(w/.054)
  const foot=3.87
  const high=i=>foot+h*(.352+.601*Math.sin(i*pi/cols)**.584)+range(-.026,.023)
  let left=high(0)
  for(let i=0;i<cols;i++){
   const a=x+w*(i/cols-.5),b=a+w/cols,right=high(i+1)
   const t=q=>[q,foot,.095]
   face(p,[t(a),t(b),[b,right,.095],[a,left,.095]],pick([0xebe5d7,0xe8e2d5,0xe9e4d7]),'cement')
   if(i%3===1)face(p,[[a,left,.097],[b,right,.097],[b+.018,right+.021,.097],[a+.011,left+.014,.097]],0xcabbad)
   left=right
  }
 }
 for(const x of [4.371,4.511,6.367]){
  const w=x===6.367?.115:.072
  for(let j=0;j<13;j++){
   const y=4.244+j*.077,k=w*range(.5,1.2)
   box(p,x,y,.008,k,.075,.012,pick([0xb16b51,0xa8654b,0xaf6f56]),'faceBrick')
   if(r()<.54)box(p,x-k*.633,y-.021,.004,.018,.123,.007,0xb97a66)
  }
 }
 for(const x of [1.43,3.104,3.27])for(let j=0;j<4;j++)
  box(p,x+range(-.028,.032),2.482+j*.074,.003,range(.074,.16),.063,.007,0xb18672,'faceBrick')
 // A pale, low patch in the turf. There is no legible marking or
 // visible cover hardware. The two near corners blend into grass.
 const q=group(224.237,1.2,339.291,.213,euston)
 const outline=[[-.57,-.354],[-.49,-.448],[.481,-.447],[.572,-.393],
  [.571,.311],[.519,.419],[-.49,.433],[-.574,.367]]
 const point=([u,v],d=0)=>[u,2.416-.019*u-.032*v+d,v]
 for(let i=0;i<outline.length;i++){
  const a=outline[i],b=outline[(i+1)%outline.length]
  face(q,[point([0,0]),point(b),point(a)],0xc1af99,'cement')
  face(q,[point(a),point(b),point(b,-.136),point(a,-.136)],0x968069,'cement')
 }
 for(let i=0;i<41;i++){
  const u=range(-.524,.524),z=range(-.37,.37),c=point([u,z],.002)
  box(q,...c,range(.012,.048),.003,.013,0xac9983)
 }
 seed=old
}
