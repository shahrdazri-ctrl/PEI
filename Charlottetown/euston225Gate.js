// Street View source: Gate at the Orlebar corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Y85Y2TjPz2nfZDKKmcd33w&heading=203&pitch=6&fov=96.17
// The mesh panels close the small yard at 225, stopping at the edge
// of the west drive to the gambrel. The low extension sits below the
// timber escape stair. Its colour follows the later Euston views.
{
 const save=seed
 seed=225967
 const q=group(-409.023,0,596.414,.053)
 const cream=0xe7e3db,grey=0x706962
 box(q,.712,1.322,-1.853,1.602,2.658,3.62,cream,'side')
 hip(group(.712,0,.021,0,q),1.703,3.706,2.666,.391,0x605955)
 box(q,.704,2.637,.137,2.048,.163,.173,cream)
 box(q,.709,1.23,.031,.123,2.441,.087,cream)
 box(q,.713,.614,.089,1.463,.144,.088,0xb2a592)
 const top=group(.073,0,-.12,0,q)
 for(const [z,y,d] of [[-.616,3.616,1.221],[-4.929,6.412,1.231]]){
  box(top,.579,y-.093,z,1.24,.181,d,grey,'wood')
  for(let s of [-1,1]){
   box(top,1.147,y*.5,z+s*.564,.102,y,.103,grey,'wood')
   box(top,.58,y+.978,z+s*.579,1.293,.109,.076,grey,'wood')
   for(let j=0;j<10;j++)box(top,.022+.123*j,y+.47,z+s*.579,.043,.983,.043,grey,'wood')
  }
 }
 for(let j=0;j<15;j++){
  const z=-1.232-j*.21,y=3.674+j*.19
  box(top,.561,y,z,1.137,.074,.249,grey,'wood')
  box(top,1.142,y+.452,z,.049,1.067,.055,grey,'wood')
 }
 for(let x of [.002,1.146])for(let y of [3.607,4.612]){
  beam(top,[x,y,-1.167],[x,y+2.788,-4.35],.063,grey)
 }
 const gate=group(-407.566,0,596.431,-.011)
 for(let [a,b] of [[0,2.263],[2.276,3.644]]){
  cycloneFence(gate,a,0,0,b-a,1.989)
  beam(gate,[a,.805,0],[b,.805,0],.024,0x9e9c90)
  for(let h of [.261,1.022,1.794])post(gate,b,h,0,.064,.093,iron)
 }
 const side=group(3.644,0,0,pi*.51,gate)
 cycloneFence(side,0,0,0,5.677,1.978)
 recordParcel(gate,1.809,0,3.709,.119,false)
 // Match the 86 mm posts on the angled return. An axis-aligned
 // rectangle here catches the front corner on the early turn.
 recordParcel(side,5.677/2,0,5.763,.086,false)
 apronLot(gate,.039,3.567,-5.712,-.008,0x948472,'lot',.0287)
 for(let j=0;j<6;j++)plant(gate,.376+.567*j,-5.097,.824,range(1.677,2.393),0x374b24)
 for(let [x,z,c] of [[-409.991,596.577,0x374637],[-409.347,596.53,0x393938]]){
  bin(x,-z,c,.02)
  recordParcel(root,x,z,.613,.588,false,1)
 }
 // Small transformer hanging on the Orlebar lamp pole.
 post(root,-414.59,9.279,598.913,.256,.786,0x92938e)
 post(root,-414.59,9.673,598.913,.272,.083,0xb5b4a7)
 beam(root,[-414.64,9.208,598.468],[-414.59,9.208,598.901],.076,iron)
 post(root,-414.654,9.665,598.439,.127,.661,0x9b8a71,'barkpole')
 for(const x of [-414.711,-414.49]){
  post(root,x,9.791,598.912,.045,.191,0x514e44)
  serviceLine(root,[x,9.891,598.912],[-414.654,9.603,598.438],.24)
 }
 seed=save
}
