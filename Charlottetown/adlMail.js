// Street View source: Community mailboxes at ADL (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=kzamsqHB_aJLLmA5J7dpUw&heading=58&pitch=10&fov=100
// Three individual parcel and letter compartments on concrete plinths.
{
 const old=seed
 seed=89817
 const q=group(163.735,0,88.837,-pi/2-.021,euston)
 for(let k=0;k<3;k++){
  const unit=group(.405+k*.862,0,0,0,q)
  box(unit,0,.476,-.301,.703,.907,.553,0x929393,'cement')
  box(unit,0,1.657,-.279,.791,1.328,.567,0xa8b0b8,'sheet')
  box(unit,0,2.326,-.274,.833,.049,.611,0xc4cdd2)
  box(unit,0,2.272,.022,.778,.086,.035,0xa22d37)
  for(let i=0;i<7;i++)box(unit,-.307+i*.101,2.272,.045,.041,.034,.012,0xe3d4c7)
  for(let s of [-1,1])for(let j=0;j<9;j++){
   const h=j<7?.103:.216,y=j<7?2.158-j*.108:1.343-(j-7)*.231
   const x=s*.184
   box(unit,x,y,.015,.361,h,.019,0x767782)
   box(unit,x,y,.029,.348,h-.012,.021,k===0&&s===1&&j===3?0xbc343a:pick([0xb4babd,0xbfc3c9,0xc4c6cd]))
   post(unit,x-.101*s,y,.053,.019,.022,0x363740).rotation.x=pi/2
   box(unit,x+.023*s,y+.013,.042,.093,.024,.008,0xe4e0cf)
  }
  for(let x of [-.234,.234])box(unit,x,.957,-.271,.098,.171,.409,0x515058)
  recordParcel(unit,0,-.284,.796,.569,false)
 }
 // Two guys from the existing service pole, with safety sleeves.
 for(let [x,z,c] of [[161.847,89.312,0xc29b31],[161.785,90.161,0xa39a75]]){
  const a=[x,.061,z],b=[162.132,8.153,93.966]
  beam(euston,a,b,.014,0x63616a)
  beam(euston,[x,.149,z+.053],[x+.092,2.633,z+(93.966-z)*.318],.039,c)
 }
 // Separate fans of foliage and exposed stems of the wayside shrub.
 for(let i=0;i<27;i++){
  const a=i*2.39996,t=Math.sqrt((i+.5)/27)
  const end=[164.44+Math.sin(a)*t*1.166,2.978-1.363*t*t+range(-.309,.233),97.897+Math.cos(a)*t*1.32]
  const mid=[(164.51+end[0])*.5,end[1]*.599,(97.889+end[2])*.5]
  beam(euston,[164.491,.164,97.913],mid,.025,0x5f4439)
  beam(euston,mid,end,.014,0x694433)
  const v=euston.localToWorld(new T.Vector3(...end))
  spray(v.x,v.y,v.z,.404,.468,.421,pick([0x4f5424,0x6d7129,0x7b5832,0x64632b,0x875435]))
 }
 for(let i=0;i<38;i++){
  const a=i*2.39996,t=range(.363,1.184)
  const base=euston.localToWorld(v(164.483+Math.sin(a)*t,.691+range(.006,1.177),97.911+Math.cos(a)*t))
  spray(base.x,base.y,base.z,.409,.398,.441,pick([0x374c27,0x515c2c,0x80702e,0x6e5835]))
 }
 recordParcel(euston,164.491,97.913,.941,1.283,false)
 seed=old
}
