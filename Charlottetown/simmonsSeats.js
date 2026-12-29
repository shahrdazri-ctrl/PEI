// Street View source: Paired benches inside the Performance Hall gate (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xmmVfwMzJnUThq_89F8_yw&heading=46.72&pitch=-2.9&fov=25.59
// A pair of bolted-down strap benches on each of the widened brick
// pads. Follow the fall along the walk, including the low outer feet.
{
 const p=group(0,1.2,0,0,euston),black=0x242425,edge=0x353331
 const mid=simmonsWalkAxis,walk=terrain.hallWalk
 const profile=[[-.299,.72],[-.241,.594],[-.178,.453],[-.136,.408],[-.077,.384],
  [.014,.38],[.154,.402],[.212,.403],[.243,.391],[.264,.356]]
 function bench(x,s){
  const q=group(x,walk(x),mid(x)-s*2.154,(s===1?0:pi)-.01445,p)
  const fall=u=>walk(x+s*u)-walk(x)
  const pt=(u,z,h)=>[u,fall(u)+h,z]
  function rail(z,h,r,c){beam(q,pt(-.9,z,h),pt(.9,z,h),r,c)}
  rail(-.296,.718,.022,black)
  rail(-.148,.38,.023,black)
  rail(.259,.356,.022,edge)
  rail(.009,.34,.018,black)
  function frame(u,a,r,c=black){
   for(let i=1;i<a.length;i++)beam(q,pt(u,...a[i-1]),pt(u,...a[i]),r,c)
  }
  // Fold the thin straps around the seat nose, leaving narrow
  // openings that can be seen through from behind the backrest.
  const pos=[],tri=[]
  for(let i=0;i<44;i++){
   const x=(i-21.5)*.0396
   for(let j=0;j<profile.length;j++){
    const [z,h]=profile[j],k=pos.length/3
    const a=profile[Math.max(0,j-1)],b=profile[Math.min(j+1,profile.length-1)]
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0])
    for(const [u,t] of [[-.013,0],[.013,0],[.013,-.009],[-.013,-.009]]){
     pos.push(...pt(x+u,z-t*Math.sin(angle),h+t*Math.cos(angle)))
    }
    if(j)for(let l=0;l<4;l++){
     const u=k+l,v=k+(l+1)%4
     tri.push(u-4,u,v,v,v-4,u-4)
    }
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setIndex(tri);g.computeVertexNormals()
  part(q,g,0,0,0,1,1,1,0x383a39)
  for(const t of [-1,1]){
   const u=t*.883
   frame(u,profile,.026)
   frame(u,[[-.228,.018],[-.191,.096],[-.174,.295],[-.185,.408]],.029)
   frame(u,[[.23,.01],[.205,.121],[.206,.271],[.244,.355]],.03)
   frame(u,[[-.183,.181],[.206,.181]],.015,edge)
   frame(u,[[-.203,.544],[-.149,.504],[-.093,.489],[.031,.511],[.111,.532],[.167,.535],
    [.207,.522],[.227,.492],[.23,.452],[.204,.397]],.014,edge)
   frame(u,[[-.18,.296],[-.11,.342],[.129,.348],[.216,.312]],.025)
   for(let z of [-.227,.23]){
    box(q,u,fall(u)+.01,z,.075,.023,.134,black)
    for(let d of [-.049,.049])post(q,u,fall(u)+.026,z+d,.009,.013,0x978574)
   }
   for(let [z,y] of [[-.299,.721],[-.183,.408],[.243,.35]]){
    post(q,u+t*.014,fall(u)+y,z,.019,.045,0x4b473e).rotation.z=pi/2
    post(q,u+t*.041,fall(u)+y,z,.009,.009,0x928676).rotation.z=pi/2
   }
  }
  recordParcel(q,0,-.015,1.817,.596,false,2)
 }
 bench(176.549,1)
 bench(178.942,1)
 bench(176.527,-1)
 bench(178.808,-1)
}
