// Street View source: Balconies over the parking drive (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lUgPwmunqJzMqVF3sLNBdg&heading=1&pitch=3&fov=44.92
// The lane allows a view through both faces of the timber balcony.
// Keep the posts, rails and individual slats separate from the siding.
{
 const save=seed
 seed=154917
 const p=group(327.111,0,170.235,-pi/2,euston)
 const ivory=0xeee7d8,honey=0xd48d50,oak=0x836f55
 function screen(q,width,y,n,light){
  for(let h of [.095,.893])box(q,0,y+h,0,width,.092,.071,oak,'wood')
  for(let j=0;j<n;j++){
   const x=(j+.5)*width/n-width/2
   const c=light?pick([0xb5ac92,0xb6ac98,0xaca48c]):pick([0x635749,0x514135,0x796856,0x493e32])
   box(q,x,y+.472,.041,width/n-.025,.867+range(-.026,.021),.043,c,'wood')
  }
  box(q,0,y+.948,0,width+.043,.057,.134,light?0xb7ae92:0x938169,'wood')
 }
 for(let s of [-1,1]){
  const x=s*8.218
  const face=group(x,0,-2.819,0,p)
  const side=group(s*9.102,0,-1.439,s*pi/2,p)
  const inside=group(s*7.275,0,-1.359,s*pi/2,p)
  for(let u of [s*7.344,s*9.101])box(p,u,7.011,-.062,.131,8.316,.136,ivory)
  recordParcel(p,x,-.072,1.871,.116,false,2)
  recordParcel(side,0,0,2.76,.116,false,2)
  for(let [i,y] of [3.085,5.907,8.737].entries()){
   box(p,x,y-.13,-1.431,1.806,.249,2.844,ivory,'wood')
   box(p,x,y-.173,-.044,1.849,.338,.077,ivory)
   box(side,0,y-.176,.021,2.763,.341,.078,ivory)
   screen(group(x,0,-.064,0,p),1.677,y,12,i!==0&&s<0)
   screen(side,2.614,y,19,s>0&&i!==2)
   box(face,0,y+1.054,0,1.015,2.119,.148,ivory)
   box(face,0,y+1.045,.079,.897,2.027,.094,honey)
   box(face,0,y+1.284,.144,.586,1.298,.054,ivory)
   part(face,plane,0,y+1.284,.177,.522,1.228,1,0x41484a,'glass')
   box(face,-.377,y+.979,.171,.066,.125,.041,iron)
   post(face,-.376,y+.982,.208,.037,.066,0xa68a51).rotation.x=pi/2
   box(face,-s*.638,y+1.926,.136,.109,.164,.083,0x655947)
   box(face,-s*.638,y+1.913,.184,.092,.119,.042,ivory,'lamp')
   cumberlandLight(inside,-.103,y+1.315,.797,1.386,i===2?2:0)
  }
 }
 box(p,9.127,5.166,.033,.513,.386,.044,ivory)
 decal(p,9.127,5.202,.061,.475,.108,'TENANT PARKING','#eeebe3','#3a4047')
 decal(p,9.127,5.091,.061,.469,.086,'ONLY','#eeebe3','#3a4047')
 seed=save
}
