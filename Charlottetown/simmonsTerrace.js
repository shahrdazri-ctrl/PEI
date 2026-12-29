// Street View source: From the stair to the wall beyond the guard (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=322.5&pitch=5.59&fov=31.02
// The landing above the lower entrance runs back to the door in
// the pale wall. Most of its surface is hidden by the solid guard.
// Carry the near joints and the level of the turn across the deck.
// The angles belong to the individual facades, not the terrace.
const courtBack=x=>294.709-.0874*(x-239)
const courtSide=z=>255.131-Math.tan(.0216)*(z-297.758)
{
 const p=group(0,1.2,0,0,euston)
 const y=3.334,datum=terrain.floor('simmonsTerrace.js')+1.2
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 // A thin overlap inside the masonry hides the edge of each pour.
 // Do not continue the pedestrian bank below the entrance doors.
 function slab(a,b,c,d,shaped=false){
  const top=y
  const w=b-a,de=d-c,x=(a+b)/2,z=(c+d)/2
  if(shaped){
   // Each end meets a different wall angle. Pull the two edges
   // into their reveals so there is no lip through the brick.
   const slab=new T.BoxGeometry(1,1,1,16,1,23),v=slab.attributes.position
   for(let i=0;i<v.count;i++){
    const k=v.getZ(i)+.5,t=v.getX(i)+.5
    const u=a+(courtSide(c+de*k)+.037-a)*t
    const low=courtBack(u)-.037
    v.setXYZ(i,u,(v.getY(i)-.5)*.27,low+(d-low)*k)
   }
   slab.computeVertexNormals()
   part(p,slab,0,top,0,1,1,1,0xbdb4a3,'cement')
  }else box(p,x,top-.135,z,w,.27,de,0xbdb4a3,'cement')
  banks.push({X,Z,ca:m[0],sa:-m[2],x1:a,x2:b,z1:c,z2:d,
   sample:(u,v)=>[top+datum-terrain.at(X+m[0]*u+m[8]*v,Z+m[2]*u+m[10]*v)]})
  walkLot(p,a,b,c,d)
  recordParcel(p,x,z,w,de,false,walkDeck)
 }
 const limit=317.713,step=237.973
 slab(235.448,step,300.958,limit)
 slab(step,255.278,courtBack(255.278)-.063,317.103,true)
 slab(step,254.746,317.103,limit)
 // Close the short return at the eastern end of the guard. Its
 // junction with the building is screened by the two little roofs.
 slab(253.729,254.746,limit,320.458)
 box(p,254.262,1.264,319.589,1.036,3.982,3.309,0xb0a18d,'cement')
 box(p,254.254,3.25,320.913,1.038,.148,.679,0xbeb2a2,'cement')
 box(p,254.716,3.725,319.063,.149,.916,4.303,0xa49280,'cement')
 box(p,254.716,4.188,319.063,.192,.034,4.321,0xc1b39e,'cement')
 box(p,254.229,3.899,321.149,.984,.568,.158,0xa18e78,'cement')
 box(p,254.229,4.18,321.147,1.037,.016,.178,0xbbab97,'cement')
 for(const x of [253.976,254.507])box(p,x,3.467,321.089,.065,.354,.081,0x443c36)
 recordParcel(p,254.716,319.036,.149,4.32,false,2)
 recordParcel(p,254.226,320.879,1.024,.834,false,2)
 // Keep the seams clear of the steel pickets and door threshold.
 for(let j=-2;j<=10;j++){
  const x=239.43+j*1.391,z=x<step?301.027:courtBack(x)
  box(p,x,y+.0004,(z+limit)/2,.008,.002,limit-z,0x887969)
 }
 for(let j=0;j<=8;j++){
  const z=limit-j*2.782,l=z>301.01?235.49:step,r=courtSide(z)
  box(p,(l+r)/2,y+.0006,z,r-l,.0027,.011,0x978978)
  box(p,(l+r)/2,y+.0009,z-.008,r-l,.0026,.005,0xd4cabe)
 }
 // Turn up against the base of the building. The discoloured edge
 // belongs to the joint, so the level surface continues to the door.
 box(p,235.528,y+.017,309.4,.066,.036,16.611,0x897968,'cement')
 const east=group(255.131,0,297.758,-pi/2-.0216,p)
 box(east,9.685,y+.016,.031,19.331,.033,.062,0x837766,'cement')
}
