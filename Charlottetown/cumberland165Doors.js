// Street View source: Three green fanlights (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w1Th6tb4RvEt1AmVoE11vA&heading=246&pitch=0&fov=46.88
// Three dark doors. The near handle is on the opposite side, while
// the other two hinges face the Fitzroy end. Four outlined panels
// and a six-light semicircular fanlight on each.
{
 const evergreen=0x29423d,shadow=0x20272a
 for(let j of [-1,0,1]){
  const entry=group(1.307*j,1.105,.024,0,porch)
  box(entry,0,1.035,.018,1.016,2.106,.071,aluminium)
  box(entry,0,1.013,.057,.941,2.058,.057,shadow)
  box(entry,0,1.012,.091,.862,2.005,.045,evergreen)
  for(let a of [-1,1]){
   box(entry,a*.47,1.025,.072,.065,2.096,.125,white)
   box(entry,a*.439,1.029,.122,.025,2.047,.042,pearl)
   for(let y of [.517,1.212]){
    const plate=group(a*.174,y,.116,0,entry)
    box(plate,0,0,0,.225,.573,.016,aluminium)
    box(plate,0,0,.011,.21,.555,.011,white)
    box(plate,0,0,.02,.142,.478,.018,0x1e2d27)
    box(plate,0,.005,.034,.12,.452,.019,evergreen)
   }
  }
  box(entry,0,2.054,.079,1.003,.073,.139,white)
  box(entry,0,2.095,.09,1.03,.017,.146,aluminium)
  box(entry,0,.003,.106,.94,.032,.184,slate)
  const fan=group(0,1.605,.123,0,entry)
  for(let [radius,z,c,m] of [[.273,0,pearl,'plain'],[.231,.012,0x18232b,'glass']]){
   part(fan,new T.CircleGeometry(radius,28,0,pi),0,0,z,1,1,1,c,m)
  }
  for(let j=1;j<6;j++)beam(fan,[0,0,.027],[.232*Math.cos(j*pi/6),.232*Math.sin(j*pi/6),.027],.009,white)
  part(fan,new T.CircleGeometry(.067,15,0,pi),0,0,.039,1,1,1,trim)
  box(fan,0,.002,.023,.542,.046,.04,white)
  const handle=j===1?.367:-.367
  for(let y of [.921,1.029]){
   post(entry,handle,y,.133,.029,.037,brass).rotation.x=pi*.5
   post(entry,handle,y,.151,.011,.007,coal).rotation.x=pi*.5
  }
  post(entry,handle,.921,.173,.022,.064,iron).rotation.x=pi*.5
  post(entry,handle,.921,.202,.036,.052,0xb9b6a1).rotation.x=pi*.5
 }
 // Turf-side letter box with a separate open lid. The small box
 // between the first two doors hangs on a slant.
 for(let [x,y,w,h,angle] of [[-1.988,2.318,.241,.361,0],[-.647,2.378,.195,.264,-.291],[.655,2.339,.267,.376,0]]){
  const mail=group(x,y,.11,0,porch)
  mail.rotation.z=angle
  box(mail,0,0,0,w,h,.197,0x40484b)
  box(mail,0,.036,.101,w*.872,h*.636,.018,0x384144)
  box(mail,0,h*.52,0,w+.025,.027,.248,coal).rotation.x=.103
  if(x<0){
   box(mail,0,.034,.121,w*.459,h*.707,.012,0x99866c)
   box(mail,0,h*.392,.129,w*.619,.043,.025,0x6b5e53)
  }else{
   box(mail,-.064,.136,.117,.013,.055,.016,brass)
   box(mail,-.041,-.013,.116,.01,.347,.014,iron)
  }
 }
 box(porch,-1.981,2.773,.115,.246,.155,.022,coal).rotation.x=-.58
 for(let x of [-1.98,1.988]){
  const lamp=group(x,3.054,.119,0,porch)
  box(lamp,0,0,-.047,.071,.143,.088,iron)
  beam(lamp,[0,.055,-.029],[0,.08,.112],.012,coal)
  post(lamp,0,.023,.111,.071,.152,x<0?0xf5eac8:0x85816a,'glass')
  part(lamp,new T.CylinderGeometry(.044,.111,.07,8),0,.126,.111,1,1,1,iron)
  post(lamp,0,-.057,.111,.072,.025,coal)
  for(let s of [-1,1])box(lamp,s*.056,.021,.146,.009,.143,.011,iron)
  if(x<0)luminaire(lamp,0,.03,.147)
 }
 post(porch,0,3.354,.583,.15,.061,iron)
 post(porch,0,3.316,.583,.11,.034,0x62574b)
 post(porch,1.902,1.901,.348,.018,1.632,0x983a2b).rotation.x=.118
}
