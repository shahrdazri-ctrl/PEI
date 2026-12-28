// Street View source: Service lane and parking stripe (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=KHkcyXrh7MCkHBucfpLAzg&heading=191&pitch=-9&fov=70.89
// Shallow lane from the dipped pavement up to the sill of the
// grocery wing. Keep a continuous edge along the sidewalk and a
// rough edge across the mouth, where the old dark asphalt breaks.
const laneH=(x,z)=>westGrade(z)+.19*softstep(westWall(z),302.33,x)
 +.378*softstep(302.37,294.5,x)+.042*softstep(95.221,97.66,z)*softstep(303.7,301,x)
{
 const keep=seed
 seed=187098
 const line=(x,z,bias=0)=>[x,laneH(x,z)+bias,z]
 // Soil below the lowest exposed retaining board at the lane mouth.
 for(let i=0;i<17;i++){
  const u=301.761+.116*i,t=u+.116
  const a=[u,laneH(u,98.483)-.053,98.483],b=[t,laneH(t,98.483)-.053,98.483]
  face(p,[a,b,[t,.585,98.483],[u,.585,98.483]],0x594437,'lot')
 }
 const cut=z=>302.72-.138*(z-94.874)+.02*Math.sin(z*13.6)+.018*Math.cos(z*17)
 const mouth=z=>westWall(z)+.012
 let prev
 for(let i=0;i<=54;i++){
  const z=93.343+5.422*i/54,edge=cut(z)
  const row=[]
  for(let j=0;j<=35;j++){
   const gravel=j>27
   const u=gravel?(j-27)/8:j/27
   const x=gravel?edge*(1-u)+u*mouth(z):290.138*(1-u)+u*edge
   row.push(line(x,z))
   if(prev&&j>0)face(p,[prev[j-1],row[j-1],row[j],prev[j]],
    gravel?0x897563:0x847a77,gravel?'lot':'road')
  }
  prev=row
  for(let k=0;k<12;k++){
   const u=range(edge-.064,mouth(z)-.025),w=range(.014,.059)
   patch(p,u,z,w,w*.65,pick([0x534c46,0x927f6f,0x847368,0xc0b19d]),'lot',
    laneH(u,z)+range(.002,.008)).rotateZ(range(-2,2))
  }
 }
 // An L of worn white paint, one leg mostly hidden under the car.
 function mark(x,z,u,v,n){
  const yaw=Math.atan2(v-z,u-x)
  const edge=(f,s)=>{
   const r=s*(.042+range(-.006,.006))
   return line(x+(u-x)*f-r*Math.sin(yaw),z+(v-z)*f+r*Math.cos(yaw),.0042)
  }
  for(let i=0;i<n;i++){
   const a=i/n,b=(i+.976)/n
   face(p,[edge(a,1),edge(b,1),edge(b,-1),edge(a,-1)],pick([0xb9b0a1,0xb1a79e,0xa79e95]),'road')
  }
 }
 mark(302.755,94.875,298.854,94.767,37)
 mark(298.854,94.767,298.872,93.94,9)
 // Patches down the side, stains at the cleats, and fragments of
 // leaf litter around the wheels. Keep clear of the sidewalk.
 for(let i=0;i<26;i++){
  const x=range(291.45,301.07),z=range(95.736,98.274)
  const radius=range(.043,.193)
  const pt=j=>line(x+radius*Math.cos(tau*j/9)*range(.85,1.16),z+.624*radius*Math.sin(tau*j/9),.003)
  face(p,Array.from({length:9},(_,j)=>pt(j)),pick([0x6d6562,0x776b69,0x5c5354]),'road')
 }
 for(let j=0;j<72;j++){
  const x=range(297.532,302.154),z=range(97.392,98.517)
  part(p,new T.DodecahedronGeometry(range(.01,.03),0),...line(x,z,.004),1,.213,.68,
   pick([0x80512b,0x594331,0x866244,0xac8342]))
 }
 seed=keep
}
