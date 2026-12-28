// Street View source: Holland College glazed entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=TKcfAtuMoqAF4aoG0Pyrzg&heading=126&pitch=3&fov=76.45
// Between the parapets, six lights span the front of the projecting
// tower. The four aluminium doors sit forward of the main glazing.
{
 const p=group(265.806,1.2,270.471,pi-.012,euston)
 const silver=0xb4b5b2,metal=0x343032
 box(p,0,6.205,-7.136,8.091,14.782,14.272,0x353a40)
 box(p,0,13.632,-7.136,8.244,.117,14.436,0xc1bdae,'tin')
 for(let s of [-1,1]){
  box(p,3.832*s,7.831,.063,.376,11.55,.207,silver,'sheet')
  const q=group(s*4.056,0,0,s*pi/2,p)
  for(let j=0;j<3;j++){
   box(q,(j+.5)*s,7.866,0,.995,11.47,.066,0x263c56,'glass')
   box(q,j*s,7.866,.071,.067,11.47,.084,silver)
  }
  for(let y of [5.74,8.052,10.399,12.717])box(q,s*1.5,y,.072,3,.062,.079,silver)
 }
 const levels=[2.12,4.027,5.732,8.037,10.409,12.708,13.583]
 for(let i=1;i<levels.length;i++){
  const a=levels[i-1],b=levels[i]
  for(let k=0;k<6;k++){
   const x=(k-2.5)*1.224
   part(p,plane,x,(a+b)/2,.085,1.224,b-a,1,[0x25374b,0x2f4257,0x2d4059][(k+i)%3],'glass')
  }
 }
 for(let j=-3;j<=3;j++)box(p,j*1.224,7.869,.132,.062,11.487,.094,silver)
 for(let y of levels)box(p,0,y,.143,7.384,.067,.089,silver)
 const q=group(-.965,0,3.186,0,p)
 box(q,0,3.364,-1.601,4.416,4.726,3.151,0x242b31)
 for(let s of [-1,1]){
  for(let j=0;j<3;j++){
   box(q,s*2.219,3.986,-.54-j*1.045,.063,3.566,1.026,0x34404a,'glass')
   box(q,s*2.245,3.998,-j*1.046,.065,3.607,.054,silver)
  }
  box(q,s*2.183,3.967,.035,.116,3.527,.134,silver)
  decal(q,s*1.008,4.893,.083,1.919,.31,s===-1?'MAIN':'ENTRANCE','#a9a799','#363337')
 }
 for(let y of [2.248,4.562,5.172,5.711])box(q,0,y,.055,4.382,.059,.111,silver)
 box(q,0,3.965,.082,.101,3.507,.082,silver)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*.989
  for(let y of [2.835,3.899])box(q,x,y,.074,.937,.979,.046,0x22282e,'glass')
  for(let s of [-1,1])box(q,x+s*.441,3.392,.121,.093,2.249,.116,0xd2d2ce)
  for(let [y,h] of [[2.367,.196],[3.385,.227],[4.422,.166]])box(q,x,y,.115,.947,h,.105,0xcecfc8)
  const u=x+.327*(j%2?-1:1)
  for(let y of [3.224,3.507])beam(q,[u,y,.155],[u,y,.253],.019,metal)
  beam(q,[u,3.224,.253],[u,3.507,.253],.022,metal)
 }
 // White fascia over a stepped black steel frame, with short hangers
 // to the roof, cross purlins and paired columns on each side.
 const canopy=group(266.77,1.2,260.87,pi-.014,euston)
 box(canopy,0,6.22,-4.021,4.968,.439,8.142,0xb8b4ab,'sheet')
 box(canopy,0,6.192,.071,5.023,.439,.089,0xc8c5be)
 box(canopy,0,6.24,.156,.141,.151,.117,0x524c48)
 for(let j=0;j<12;j++)box(canopy,0,6.006,-.283-j*.666,4.88,.047,.652,j%2?0xd2c9b9:0xccbfac)
 for(let x of [-2.183,2.183]){
  box(canopy,x,5.69,-4,.136,.164,7.948,metal)
  for(let z of [-1.648,-4.938]){
   post(canopy,x,3.956,z,.104,3.922,metal)
   post(canopy,x,2.157,z,.141,.133,metal)
   box(canopy,x,5.385,z,.18,.132,1.796,metal)
   for(let s of [-1,1])box(canopy,x,5.671,z+s*.834,.117,.63,.115,metal)
   recordParcel(canopy,x,z,.21,.21,false,2)
  }
 }
 for(let z of [-.521,-2.514,-4.151,-5.907]){
  box(canopy,0,5.659,z,4.469,.118,.113,metal)
  for(let x of [-1.967,1.967])box(canopy,x,5.823,z,.109,.353,.102,metal)
 }
}
