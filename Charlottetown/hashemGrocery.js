// Street View source: Groceries door and lettering (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HzExHrZ_ecJ_LvdqBobLlw&heading=297&pitch=-1&fov=25.68
// Recessed white door above the timber ramp. The three glass panes
// have different backing colours and the bottom two panels are solid.
{
 const a=group(.794,0,0,0,shopEnd),worn=0xd2be9d
 box(a,0,2.066,-.092,1.012,2.114,.109,0x655b53,'wood')
 box(a,0,2.069,-.067,.928,2.054,.091,0xfcf9ee)
 box(a,0,3.112,.014,1.097,.054,.195,pearl)
 box(a,0,3.139,.074,1.092,.021,.064,aluminium)
 box(a,0,3.069,-.013,.96,.044,.06,0x918374)
 for(let s of [-1,1]){
  box(a,s*.49,2.06,.001,.066,2.078,.173,snow)
  box(a,s*.457,2.06,-.016,.022,2.064,.09,0x9b9288)
  box(a,s*.526,2.053,.063,.014,2.047,.021,aluminium)
  const x=s*.183
  box(a,x,1.527,-.021,.246,.579,.012,worn)
  for(let t of [-1,1]){
   box(a,x+t*.106,1.526,-.005,.023,.553,.023,pearl)
   box(a,x,1.529+t*.265,-.006,.226,.023,.027,t<0?0xc7a778:snow)
   box(a,x+t*.087,1.532,-.019,.012,.502,.021,0xc7beae)
   box(a,x,1.531+t*.246,-.018,.18,.015,.023,0xc9c4b7)
  }
  box(a,x,1.532,-.007,.159,.475,.036,0xf0ebe2)
  for(let i=0;i<6;i++)box(a,x+range(-.103,.11),1.254,.008,
    range(.004,.013),range(.021,.051),.006,0xae906a,'wood')
 }
 for(let x of [-.264,.264]){
  box(a,x,2.454,-.009,.037,.914,.036,pearl)
  box(a,x*.95,2.458,-.016,.022,.883,.024,aluminium)
 }
 box(a,0,2.459,-.009,.505,.86,.02,0x372420)
 box(a,0,2.754,-.002,.477,.256,.007,0x79503d)
 box(a,0,2.096,-.002,.478,.109,.007,0x593932)
 // The dark mesh is visible through the lower glass. The top pane
 // catches the sky above a band of reddish brown.
 for(let i=0;i<10;i++)box(a,.047*i-.215,2.454,.003,.003,.83,.005,0x392a24)
 for(let y of [2.022,2.158,2.469,2.61,2.887]){
  box(a,0,y,.006,.526,.03,.036,y===2.158?0xa09d99:pearl)
  box(a,0,y-.012,.021,.489,.008,.009,aluminium)
 }
 for(let [y,h,c] of [[2.093,.108,0x6e433b],[2.314,.276,0x462e2b],[2.535,.111,0x313238],[2.749,.241,0x855b46]]){
  box(a,0,y,.008,.48,h,.009,c,'displayGlass')
 }
 sign(a,-.178,2.695,.021,.084,.107,'#e8e4d9',(g,t)=>{
  g.fillStyle='#19284e'
  g.fillRect(0,.063,.084,.044)
  g.fillRect(.022,.019,.041,.032)
  t('•',.042,.038,.037,.04,'#fff')
 })
 // Round knob, latch and three hinges on the right.
 post(a,-.389,1.886,-.012,.039,.047,0x6b5235).rotation.x=pi/2
 post(a,-.389,1.886,.024,.014,.065,brass).rotation.x=pi/2
 part(a,new T.SphereGeometry(.031,10,7),-.389,1.886,.062,1,1,.86,brass)
 box(a,-.389,1.886,.089,.011,.014,.008,iron)
 for(let y of [1.281,2.031,2.861])post(a,.465,y,.02,.011,.09,zinc)
 box(a,0,1.015,.013,1.05,.063,.21,worn,'wood')
 box(a,0,1.048,.01,.936,.018,.163,aluminium)
 box(a,0,1.061,.029,.91,.009,.017,0x96816a)
 const black=0x232324
 box(a,.61,2.785,.027,.123,.111,.064,iron)
 for(let s of [-1,1]){
  const lamp=group(.61,2.785,.046,s*.807,a)
  post(lamp,0,.034,.048,.036,.123,black).rotation.x=1.05
  post(lamp,0,.063,.103,.027,.011,0xd0cdc1).rotation.x=1.05
 }
 // Worn painted panel close to the inside corner. The old line of
 // lettering under GROCERIES has nearly disappeared.
 box(shopEnd,-.414,2.149,.034,1.243,.636,.059,0xb3afa6,'wood')
 sign(shopEnd,-.414,2.15,.065,1.22,.613,'#e8e8e4',(g,t)=>{
  g.fillStyle='#cecec9'
  g.fillRect(.037,.056,1.146,.034)
  g.fillStyle='#e5e5df'
  g.fillRect(.06,.052,1.099,.055)
  g.save()
  g.translate(.026,0)
  g.scale(.122,.265)
  for(let i=0;i<9;i++){
   g.font='900 1.13px Arial'
   g.textAlign='center'
   g.textBaseline='middle'
   g.strokeStyle='#14141c'
   g.lineWidth=.052
   const x=.516+1.066*i
   g.strokeText('GROCERIES'[i],x,.592,.938)
   t('GROCERIES'[i],x,.592,1.13,.938,'#131218','900')
  }
  g.restore()
  for(let j=0;j<8;j++){
   g.fillStyle='rgba(147,139,129,.079)'
   for(let i=0;i<3;i++)g.fillRect(.08+.122*j+i*.018,.38+range(-.013,.012),range(.013,.06),range(.13,.173))
  }
  for(let j=0;j<107;j++){
   const x=range(.005,1.215),y=range(.009,.605)
   g.fillStyle='rgba(103,91,76,.18)'
   g.fillRect(x,y,.008,range(.003,.019))
  }
 })
 for(let x of [-.985,.154])for(let y of [1.869,2.423])
  post(shopEnd,x,y,.072,.009,.009,zinc).rotation.x=pi/2
}
