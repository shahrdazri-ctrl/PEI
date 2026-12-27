// Street View source: Ole King • white shutter canopy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=f-4HlPb45lC4fOjxPJuT0g&heading=317&pitch=5&fov=100
// A shallow open porch, carried by a pair of steel posts. The small
// gable projects beyond the edge of the landing by less than a tread.
{
 const p=euston,save=seed
 seed=381993
 const o=group(111.547,0,183.052,0,p),trim=0xf2f0ec
 box(o,0,1.997,.076,1.135,2.251,.128,trim)
 box(o,0,2.015,.153,.987,2.161,.061,0xc4c1b6)
 box(o,0,2.012,.186,.924,2.12,.038,0xe8e7df)
 box(o,0,2.457,.218,.591,.946,.048,trim)
 box(o,0,2.457,.252,.532,.891,.035,0x323940,'glass')
 for(let s of [-1,1]){
  box(o,s*.088,2.457,.273,.021,.904,.015,trim)
  box(o,0,2.457+s*.148,.272,.543,.023,.017,trim)
  const x=s*.753
  box(o,x,1.865,1.062,.079,2.396,.075,trim)
  box(o,x,.709,1.063,.088,.167,.081,0xcac8b9)
  box(o,x,3.057,.559,.094,.149,1.143,0xe6e3da)
 }
 post(o,-.378,1.875,.25,.037,.066,0x645541).rotation.x=pi*.5
 const cover=group(0,0,1.154,0,o)
 face(cover,[[-1.181,3.066,0],[1.181,3.066,0],[0,3.409,0]],0xe0dcd0)
 for(let s of [-1,1]){
  const q=group(s*.59,3.283,-.52,0,cover)
  q.rotation.z=-s*.278
  box(q,0,.028,0,1.247,.138,1.318,0x817e74,'roof')
  box(q,0,.023,.666,1.262,.129,.046,trim)
  box(q,0,.087,.684,1.254,.021,.053,0xafaaa2)
  box(q,s*.603,.007,.011,.056,.122,1.364,trim)
  box(o,s*.851,1.922,.136,.026,2.388,.039,0xd1cfc2)
 }
 box(o,0,3.064,.594,2.119,.086,1.183,trim)
 box(o,0,.479,.478,1.594,.956,.936,0xb09885,'cement')
 for(let i=0;i<3;i++)box(o,0,(.932-i*.157)*.5,.938+i*.26,1.524,.932-i*.157,.271,0xbfa692,'cement')
 box(o,-.534,2.253,.201,.093,.332,.087,0x92897c)
 sign(o,-.537,2.271,.249,.087,.274,'#d6d2c5',(g,t)=>{
  t('2',.043,.078,.118,.073,'#292824')
  t('5',.043,.193,.116,.073,'#292824')
 })
 box(o,-1.239,2.958,.105,.092,.19,.125,0x454143)
 post(o,-1.237,2.971,.2,.062,.116,0xe3decc,'lamp')
 part(o,new T.ConeGeometry(.116,.119,6),-1.237,3.081,.204,1,1,1,0x484341)
 luminaire(o,-1.237,2.968,.217)
 seed=save
}
