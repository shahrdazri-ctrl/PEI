// Street View source: Picnic table by the cottage (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=169&pitch=3&fov=30.31
// The small meter and wire loops on the side wall are visible between
// the cottage and 232. Two overhead lines cross the gap above the lane.
{
 const feed=group(-.014,0,.049,0,outer)
 const anchor=[-.995,5.691,.099]
 const pole=feed.worldToLocal(fitzroy.localToWorld(v(234.661,7.373,8.116)))
 for(let j=0;j<2;j++){
  serviceLine(feed,[anchor[0],anchor[1]-.112*j,anchor[2]],[pole.x,pole.y-.65*j,pole.z],.821+.413*j,.011,0x414541)
 }
 serviceLine(feed,[-1.171,5.712,.065],[-.064,6.291,.129],.262,.014)
 post(feed,-.071,4.642,.124,.038,3.441,grey)
 box(feed,-.073,3.349,.144,.272,.418,.165,0x727678)
 post(feed,-.086,3.381,.241,.103,.065,0x5d6261).rotation.x=pi*.5
 post(feed,-.077,3.383,.272,.084,.047,0x919890).rotation.x=pi*.5
 for(let y of [2.553,3.628,4.657,6.265])box(feed,-.083,y,.113,.117,.041,.112,aluminium)
 // Small basement light and conduit on the raised back wall.
 box(rear,-2.873,1.673,.096,.89,.457,.079,0x949793)
 box(rear,-2.873,1.678,.143,.781,.387,.031,0x393d39,'glass')
 box(rear,-2.869,1.675,.173,.047,.384,.044,0x899090)
 beam(rear,[-3.613,1.961,.095],[-1.297,1.971,.095],.019,grey)
 post(rear,-1.312,2.592,.08,.021,1.288,grey)
 const field=(u,z)=>{
  const pt=euston.localToWorld(v(u,0,z))
  return localBank(pt.x,pt.z)
 }
 const grass=[0x476120,0x485330,0x35431d,0x3b541f,0x616d32]
 for(let x of [223.978,224.626,225.143,225.722,226.236,226.657]){
  const z=range(160.332,161.307),h=x>226?.748:range(.176,.417)
  onSite(euston,x,z,(u,s)=>bush(u,s,range(.349,.597),h,pick(grass),field(x,z)))
 }
 for(let [x,z,u,t] of [[222.72,161.6,227.294,160.012],[229.52,160.41,230.381,166.199],[223.013,156.13,227.97,156.364]]){
  gardenFringe(euston,[x,z],[u,t],.322,.124,355,grass,field)
 }
 // Only the top, low seat boards and crossed supports of the small
 // picnic table can be made out in the shade on the right.
 const table=group(220.829,field(220.829,161.381),161.381,-.399,euston)
 const board=0x645a49
 for(let i=-2;i<=2;i++)box(table,0,.709,.148*i,1.586,.051,.137,i%2?board:0x736957,'wood')
 for(let s of [-1,1]){
  for(let j of [-1,1]){
   box(table,s*.532,.336,.369*j,.094,.847,.092,0x524938,'wood').rotation.x=-.613*j
   box(table,0,.407,.599*s+.068*j,1.544,.053,.126,board,'wood')
  }
  box(table,s*.531,.319,0,.09,.099,1.429,0x524735,'wood')
  box(table,s*.529,.631,0,.073,.097,.712,0x706452,'wood')
 }
 recordParcel(table,0,0,1.538,1.374,false,2)
}
