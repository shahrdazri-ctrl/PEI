// Street View source: Red doors at 226 and 228 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=157&pitch=2&fov=73.12
// Broad lower sashes have projecting cornices. The windows upstairs
// are paired narrow sashes without hoods. The outer doors are handed.
{
 function redSash(p,x,low,width,height,pair,blind){
  const b=group(x,low,.021,0,p),half=width*.5,pieces=pair?2:1
  const frame=pair?.053:.081,tone=p===q?berry:0x723432
  box(b,0,height*.5,0,width,height,.064,trim)
  box(b,0,-.008,.041,width+.074,.048,.156,mist)
  box(b,0,.028,.059,width+.091,.026,.151,trim)
  const panel=(width-frame*(pieces+1))/pieces
  const ph=(height-.134)*.5
  for(let j=0;j<pieces;j++){
   const mid=frame+panel*.5+j*(panel+frame)-half
   box(b,mid,height*.5,.047,panel,height-.111,.047,tone)
   for(let side of [-1,1]){
    const cy=height*.5+side*(ph*.5-.012),z=side<0?.095:.077
    box(b,mid,cy,z,panel-.058,ph-.055,.022,side<0?0x38353d:0x566379,'glass')
    if(blind){
     const span=side>0?ph-.071:ph*.654
     const y=cy+(ph-span-.05)*.5
     box(b,mid,y,z+.014,panel-.063,span,.019,side<0?0x464348:0xb0b8bc,'glass')
     for(let k=0;k<Math.floor(span/.045);k++){
      box(b,mid,cy+ph*.5-.059-k*.045,z+.027,panel-.086,.007,.009,side>0?0x98a0a4:0x534a4a,'glass')
     }
     box(b,mid,cy,z+.033,.014,ph-.054,.011,side<0?0x747475:mist,'glass')
    }
    for(let sign of [-1,1])box(b,mid+sign*(panel*.5-.017),cy,z+.021,.036,ph-.024,.052,tone)
   }
   box(b,mid,height*.5,.111,panel,.038,.059,0x8f4a41)
  }
  if(blind){
   box(b,0,height+.016,.063,width+.079,.071,.173,trim)
   box(b,0,height+.097,.121,width+.274,.091,.233,mist)
   box(b,0,height+.139,.122,width+.318,.033,.241,trim)
   for(let s of [-1,1])box(b,s*(half-.032),height+.016,.157,.069,.103,.139,0xa9acaa)
   box(b,0,-.781,.198,width+.007,.061,.41,0xe6d2bf,'wood').rotation.x=.211
   box(b,0,-.193,.072,.067,.128,.066,0xc4b6a5)
  }
 }
 for(let [j,s] of [[0,-1],[1,1]]){
  redSash(q,s*1.646,1.572,1.038,1.813,false,true)
  redSash(q,s*1.653,4.613,1.238,1.451,true,false)
  for(let z of [2.979,5.762]){
   redSash(end[j],s*z,4.579,.816,1.436,false,false)
   redSash(end[j],s*z,6.997,.797,1.252,false,false)
  }
  const x=s*4.117
  const door=group(x,1.109,.043,0,q)
  box(door,0,1.066,0,.999,2.181,.107,trim)
  box(door,0,1.067,.058,.848,2.103,.027,dark)
  box(door,0,1.042,.083,.802,2.028,.036,s>0?0xa9413e:0x963932)
  box(door,0,2.148,.059,1.105,.061,.181,mist)
  box(door,0,.019,.087,.912,.047,.213,0x8c8d86)
  box(door,0,1.468,.126,.618,.977,.041,trim)
  box(door,0,1.464,.157,.543,.875,.024,0x606c76,'glass')
  for(let i=0;i<17;i++){
   const u=(i-8)*.0311,f=i%5
   box(door,u,1.484,.178,.033,.817,.021,
    (f===0?0xbfc2c9:f===2?0x838991:0x9ca5af),'glass')
  }
  for(let edge of [-1,1]){
   box(door,.137*edge,1.444,.196,.008,.871,.009,mist)
   box(door,.174*edge,.516,.099,.232,.547,.024,0x8b312f)
   box(door,.174*edge,.512,.116,.191,.499,.024,0x993732)
  }
  box(door,0,1.425,.206,.551,.043,.033,trim)
  for(let y of [.872,.967]){
   post(door,-s*.337,y,.125,.029,.052,0x443f3b).rotation.x=pi*.5
   post(door,-s*.337,y,.174,.024,.048,y<.9?0xd3baa0:0x827567).rotation.x=pi*.5
  }
  sign(door,-s*.831,1.349,-.024,.287,.158,'rgba(0,0,0,0)',(g,t)=>{
   t(s===1?'226':'228',.143,.083,.136,.248,'#2c2427','italic bold')
  })
  box(door,-s*.967,1.152,-.009,.044,.058,.052,0x503938)
 }
 redSash(tail,-2.064,4.409,.78,1.277,false,false)
}
