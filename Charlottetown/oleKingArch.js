// Street View source: Ole King • yellow arched cover (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=sGkKqMvuksPUtTUhSES7zA&heading=336&pitch=2&fov=73.63
// Low arch over an open pair of steps. The right post is circular
// above the handrail and has square trim at both ends.
{
 const p=euston,o=group(137.331,0,182.881,0,p)
 sign(o,0,3.741,1.191,.262,.22,'#302e26',(g,t)=>{
  t('29',.131,.04,.057,.221,'#eed8a1')
  t('Ole King',.131,.102,.057,.241,'#e3c584')
  t('Square',.131,.167,.053,.204,'#e3c584')
 })
 const trim=0xf2eee0,cement=0xbba48e
 archCanopy(o,0,3.369,.073,2.382,1.005,.772,0xf0dbb1,0x6b5d4c)
 box(o,0,1.911,.068,1.682,2.381,.126,trim)
 box(o,0,1.909,.131,1.533,2.241,.067,0xbeb29c)
 box(o,0,1.917,.179,.964,2.22,.048,trim)
 box(o,0,1.982,.215,.774,1.786,.044,0x37464f,'glass')
 box(o,0,2.014,.253,.764,.063,.038,0xdedbcb)
 box(o,0,1.01,.237,.769,.186,.059,0xf9f7ec)
 post(o,.414,1.874,.283,.027,.087,0x5b5041).rotation.x=pi*.5
 for(let s of [-1,1]){
  const x=.847*s
  box(o,s*.612,2.142,.184,.192,1.611,.036,0x5d676c,'glass')
  box(o,s*.737,1.902,.202,.062,2.211,.051,trim)
  post(o,x,2.141,1.009,.071,2.339,trim)
  box(o,x,1.071,1.009,.167,.721,.184,trim)
  for(let y of [1.397,3.183,3.258])box(o,x,y,1.011,.201,.072,.215,trim)
  for(let k=0;k<6;k++)post(o,x*.926,1.189,.175+.148*k,.013,.737,0x403a32)
  beam(o,[x*.926,1.565,.159],[x*.926,1.565,.98],.018,0x443831)
  beam(o,[x*.926,1.565,.98],[x*.926,1.179,1.715],.022,0x443831)
  for(let i=0;i<5;i++){
   const t=i/4
   post(o,x*.926,1.214-.376*t,.992+.715*t,.012,.693,0x423932)
  }
 }
 post(o,0,3.234,.56,.083,.131,0x4e3d31)
 post(o,0,3.132,.56,.058,.119,0xf3ebd7,'lamp')
 luminaire(o,0,3.132,.56)
 box(o,0,.412,.542,1.788,.829,1.074,cement,'cement')
 for(let i=0;i<3;i++){
  const h=.811-i*.156
  box(o,0,h*.5,1.118+i*.282,1.724,h,.293,cement,'cement')
  box(o,0,h-.031,1.234+i*.282,1.733,.067,.113,0xc4b09d,'cement')
 }
}
