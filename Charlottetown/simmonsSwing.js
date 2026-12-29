// Street View source: Swing bar above the Grafton play yard (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=355.91&pitch=-2.86&fov=25.5
// The four hangers occupy the middle 1.70 m of the tube. Both A
// frames splay away from the tube end as well as opening sideways.
// The lowest visible length of each leg varies with the fence line.
{
 const q=group(248.206,1.2,350.493,.029,euston)
 const metal=0x727a78,bolt=0x494f4e,light=0xb4b5ac
 const along=(x,y,z,r,w,c)=>{
  const o=post(q,x,y,z,r,w,c)
  o.rotation.x=pi/2
  return o
 }
 beam(q,[0,2.616,-1.312],[0,2.606,1.312],.031,0x656e6d)
 for(const s of [-1,1]){
  const z=s*1.312,y=2.611-.005*s
  const tint=s>0?0xacaea5:0x595f5d
  along(0,y,z,.044,.126,tint)
  along(0,y,z+s*.064,.034,.009,bolt)
  along(0,y,z+s*.07,.013,.006,0x868a83)
  for(const k of [-1,1]){
   const point=h=>[k*(.026+.335*h),y-h,z+s*.116*h]
   const drop=y-(s===1?.344:.405)
   beam(q,point(.036),point(drop+.111),.022,tint)
   beam(q,point(.021),point(.104),.029,metal)
   beam(q,point(.105),point(.12),.026,light)
   along(...point(.085),.008,.067,bolt)
   const [x,,a]=point(drop)
   recordParcel(q,x,a,.079,.094,false,2)
  }
 }
 for(const [u,v,drift,seat] of [[-.862,-.319,.116,.852],[.276,.837,-.084,.794]]){
  const z=(u+v)*.5,w=v-u
  for(const k of [-1,1]){
   const a=z+k*w*.5
   const y=2.611-a*.00381
   along(0,y,a,.037,.047,bolt)
   along(0,y,a,.039,.026,metal)
   box(q,0,y-.035,a,.032,.055,.029,bolt)
   along(0,y-.057,a,.011,.045,light)
   const split=[drift*.104,y-.142,a-k*.007]
   beam(q,[0,y-.06,a],split,.0066,0x857451)
   // The front strand crosses the other from the Grafton view.
   for(const side of [-1,1]){
    const tip=[drift+side*.119,seat+.02,z+k*.214]
    beam(q,split,tip,.0057,k<0?0xb19b68:0x978153)
    along(...tip,.013,.025,bolt)
   }
  }
  // The boards obscure the seats. Carry the strands down to narrow
  // slings at estimated heights, away from the grass and the legs.
  function edge(s,x){return [drift+x,seat-.047*(1-s*s),z+.214*s]}
  for(let i=0;i<10;i++){
   const a=i/5-1,b=a+.2
   face(q,[edge(a,-.122),edge(b,-.122),edge(b,.122),edge(a,.122)],0x344f50)
   for(const k of [-1,1])beam(q,edge(a,k*.12),edge(b,k*.12),.009,0x273837)
  }
  for(const k of [-1,1])beam(q,edge(k,-.12),edge(k,.12),.021,0x425556)
 }
}
