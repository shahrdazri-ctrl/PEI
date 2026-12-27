// Street View source: Upper Hill • recessed entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=uDUIPvJV7c3tf-4EgNS5kg&heading=85&pitch=13&fov=100
// Three different planes meet over the recessed stair. The front porch
// projects beyond both the long north gable and the upper shed dormer.
{
 const whitewash=0xd9dfe0,cream=0xe9e5de,raised=0xcdd4d3,shingles=0x49484a,stonework=0x887868
 const a=group(-358.699,0,15.69,pi,p)
 const lo=-1.361,end=11.136,d=13.03,front=-1.131
 const shell=group((end+lo)*.5,0,front,0,a)
 walls(shell,end-lo,d,7.329,whitewash,.309)
 const north=group(lo,0,front-d*.5,-pi*.5,a)
 gable(north,d,end-lo,7.327,4.341,whitewash,shingles)
 const bump=group(4.348,0,-.607,0,a)
 box(bump,.704,8.439,-2.575,13.237,2.441,5.246,whitewash,'side')
 box(bump,.704,9.591,-.114,13.67,.238,.672,cream)
 box(bump,.704,10.32,-2.379,13.705,.159,5.369,shingles,'roof').rotation.x=.266
 for(let x of [-5.757,7.256])box(bump,x,8.428,.026,.136,2.416,.165,cream)
 for(let x of [-5.906,7.317])face(bump,[[x,9.549,.009],[x,11.025,-5.017],[x,9.565,-5.017]],whitewash,'side')
 // The short row of upper windows has one adjacent narrow light.
 for(let [x,w] of [[.234,.441],[.945,.625],[3.685,.866],[7.333,.781],[10.847,.973]]){
  pane(bump,x-4.348,8.502,.147,w,1.73,1,cream)
  box(bump,x-4.348,9.419,.241,w+.23,.046,.108,0xc9b79f)
 }
 // Front extension. Separate walls define a true opening with two inner returns.
 for(let [x,w] of [[1.328,2.656],[6.998,2.583]]){
  box(a,x,.174,-.576,w,.354,1.242,stonework,'cement')
  box(a,x,1.977,-.572,w,3.289,1.217,whitewash,'side')
 }
 box(a,4.145,5.36,-.588,8.277,3.534,1.259,whitewash,'side')
 for(let i of [-1,1]){
  box(a,i<0?.052:8.241,3.716,.072,.119,6.696,.111,cream)
  const corner=group(i<0?0:8.295,0,-.557,i*pi*.5,a)
  pane(corner,.013,5.81,.064,.553,1.615)
  if(i<0)pane(group(2.671,0,-.55,pi*.5,a),.041,2.407,.031,.689,1.849)
 }
 for(let [y,w,h,d,c] of [[7.041,8.461,.177,1.406,cream],[7.166,8.576,.124,1.472,raised],[7.222,8.667,.077,1.592,cream]])box(a,4.137,y,d*.5-1.12,w,h,d,c)
 for(let [x,w] of [[.637,.469],[1.556,1.092],[6.542,1.047],[7.476,.481]]){
  pane(a,x,5.734,.101,w,1.738)
  box(a,x,4.745,.143,w+.213,.087,.167,0xc4b19a)
 }
 // Centre casement swung out in both the frontal and the oblique survey.
 box(a,4.013,5.694,.097,1.328,1.937,.146,cream)
 for(let k of [-1,1])box(a,4.018+k*.298,5.713,.179,.546,1.757,.055,0x414650,'glass')
 const hinge=group(4.586,5.713,.232,.881,a)
 box(hinge,-.285,0,0,.572,1.822,.048,cream)
 box(hinge,-.285,0,.031,.511,1.736,.013,0x71829b,'glass')
 box(a,4.019,4.694,.128,1.449,.091,.193,cream)
 for(let j=0;j<3;j++){
  let x=.638+j*.684
  box(a,x,2.314,.082,.736,2.208,.09,cream)
  box(a,x,2.316,.153,.559,2.049,.054,0x404344,'glass')
  for(let i=0;i<5;i++)box(a,x-.243+i*.023,2.318,.186,.012,1.979,.008,0x796e61)
 }
 box(a,1.323,1.154,.164,2.261,.108,.219,cream)
 box(a,1.332,3.453,.109,2.227,.117,.187,cream)
 const stair=group(4.104,0,-1.048,0,a)
 box(stair,0,1.984,.078,1.339,2.716,.117,cream)
 box(stair,0,1.858,.155,1.109,2.241,.061,0xf2eee2)
 for(let i of [-1,1])for(let y of [1.329,2.077])box(stair,i*.243,y,.191,.385,.652,.033,0xdfd9cd)
 for(let i=0;i<8;i++){
  let pt=k=>[Math.cos(pi*k/8)*.319,2.459+Math.sin(pi*k/8)*.243,.218]
  face(stair,[[0,2.461,.218],pt(i),pt(i+1)],0x57514d,'glass')
  if(i%2===0)beam(stair,[0,2.451,.232],pt(i),.015,cream)
 }
 post(stair,.424,1.836,.253,.048,.083,0x7b653e)
 lightFixture(stair,-.921,2.811,.092)
 box(stair,0,.389,.51,1.484,.811,1.044,0x81756b,'cement')
 steps(stair,0,1.004,.794,1.527,4,.259,null,0x855843)
 drain(a,-.165,7.084)
 drain(a,8.433,6.987)
 for(let x of [-4.934,-2.723,.477])pane(north,x,5.736,.061,.798,1.503)
 for(let [x,w] of [[-2.403,.812],[.441,.811],[1.895,.509]])pane(north,x,8.372,.071,w,1.458)
 const bay=group(-2.841,0,.969,0,north)
 walls(bay,4.176,1.038,3.804,whitewash,.276)
 box(bay,0,3.767,.128,4.566,.176,.263,cream)
 hip(group(0,0,.099,0,bay),4.531,1.298,3.852,.706,shingles)
 pane(bay,0,2.221,.057,2.556,2.149,2)
 pane(group(2.081,0,-.455,pi*.5,bay),.014,2.236,.049,.557,2.153)
 entryGlass(north,.172,.217,.077,0x64453b)
 steps(north,.164,.135,.231,1.111,2,.283,null)
 heatPump(north,2.922,.768)
 box(north,4.256,1.854,.371,2.747,1.136,.688,0x5a524f)
 for(let i=0;i<4;i++){
  let x=3.247+i*.677
  box(north,x,1.853,.721,.641,.982,.054,0x4a4647)
  box(north,x,2.067,.767,.108,.154,.033,0xaba292)
 }
 powerMeter(north,5.761,1.826,6.731)
 for(let y of [1.751,3.444,5.907])box(north,5.747,y,.197,.293,.29,.163,0x958c81)
 for(let j=0;j<3;j++)post(north,5.547+j*.076,4.732,.157,.027,4.556,0x96634a)
 // North-facing return of the commercial wing under a shallow eave.
 let returnWing=group(8.364,0,-.741,0,a)
 box(returnWing,4.2,.169,-1.838,8.461,.343,3.699,stonework,'cement')
 box(returnWing,4.2,3.726,-1.841,8.436,6.822,3.698,whitewash,'side')
 for(let [h,len] of [[6.943,9.688],[7.089,9.764],[7.222,9.834]])box(returnWing,len*.5-.195,h,-.082,len,.138,.416,cream)
 for(let [x,w] of [[1.609,.746],[5.402,.798]]){
  pane(returnWing,x,5.301,.074,w,1.099,1,cream)
  box(returnWing,x,5.926,.204,w+.144,.049,.125,0xa8a69a)
  if(x<2)box(returnWing,x,5.302,.206,.704,1.059,.025,0x485877,'glass')
  else{
   const flag=group(x+.058,5.05,.199,-.07,returnWing)
   mapleFlag(flag,.604,.425)
  }
 }
 heatPump(returnWing,1.503,.882,.071)
 post(returnWing,1.738,2.146,.118,.059,2.017,cream)
 powerMeter(returnWing,2.719,1.754,2.164)
 permitSign(p,-369.369,14.943,pi-.078)
 planter(returnWing,6.351,.593,1.476,.818,0xaa8774)
 for(let i=0;i<14;i++)plant(returnWing,6.369+range(-.504,.485),range(.38,.728),.167,.658,pick([0x475b30,0x856f24]))
 apronLot(p,-375.877,-357.319,14.393,17.648,0x998676,'road',.0218)
 apronLot(p,-358.765,-337.266,29.953,36.183,0x917c74,'lot',.0194)
 shade(a,4.379,-2.369,17.581,8.031)
 shade(a,-1.589,-7.758,3.737,19.743)
}
