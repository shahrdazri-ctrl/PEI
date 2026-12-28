// Street View source: Porch arch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=VpLiV70JKKPU8dCcDS1k0Q&heading=256&pitch=6&fov=100
// White clipped gable and projecting entry. The arch is cut into the
// brackets below a shallow hipped cap, with a handrail down each side.
{
 const q=group(-334.795,0,.365,0,p),c=0xe9e9dc,fern=0x648275,trim=0xf2efe5,tile=0x4c5857
 const w=7.225,d=12.981
 walls(q,w,d,5.574,c,.289)
 gable(q,w,d,5.572,3.353,c,tile,[[-3.612,0],[-1.36,3.041],[0,3.276],[1.36,3.041],[3.612,0]])
 box(q,0,8.577,-.231,2.737,.186,.339,trim)
 pane(q,0,7.954,.084,.556,.641)
 for(let k of [-1,1]){
  let x=1.223*k
  pane(q,x,5.269,.074,.844,1.322)
  shutterPair(q,x,5.272,.167,.906,1.356,fern)
  for(let s of [-1,1]){
   box(q,x+s*.127,5.609,.197,.019,.622,.035,trim)
   box(q,x,5.625+.124*s,.195,.801,.027,.023,trim)
  }
  drain(q,k*3.578,5.524)
  const wall=group(w*k*.5,0,-6.437,k*pi*.5,q)
  if(k>0){
   pane(wall,.179,2.298,.045,.984,1.34,1,fern)
   pane(wall,4.331,2.226,.055,1.755,.775)
   pane(wall,-3.413,2.248,.074,.888,1.477)
   pane(wall,.361,4.812,.065,.693,.598)
   pane(wall,-1.762,.681,.048,.803,.472)
   heatPump(wall,-1.049,.872)
  }else{
   pane(wall,-3.571,2.222,.052,.961,1.283,1,fern)
   pane(wall,1.317,2.523,.061,.829,1.062)
   pane(wall,3.815,2.219,.065,.881,1.592)
   pane(wall,-1.365,.716,.054,.822,.394)
  }
 }
 // Low glazed sunroom under an offset gable.
 const lean=group(-4.327,0,.193,0,q)
 walls(lean,3.294,6.539,3.091,c,.321)
 gable(lean,3.461,6.699,3.144,.892,c,tile)
 pane(lean,-.108,2.103,.071,2.122,1.302,2,trim,true)
 pane(group(-1.645,0,-3.149,-pi*.5,lean),.745,2.181,.056,2.906,1.39,3,trim,true)
 const garden=group(-1.053,0,.049,0,q)
 pane(garden,0,2.393,.029,2.921,1.421,3)
 shutterPair(garden,0,2.406,.112,2.997,1.459,fern)
 for(let j=-1;j<=1;j++){
  const x=.968*j
  for(let k of [-1,1])box(garden,x+k*.146,2.737,.145,.018,.684,.024,trim)
  box(garden,x,2.713,.163,.906,.029,.031,trim)
 }
 const entry=group(2.273,0,.05,0,q)
 door(entry,0,.859,.119,trim)
 box(entry,0,1.905,.297,.767,1.728,.039,0x606061,'glass')
 box(entry,0,2.194,.334,.778,.037,.055,trim)
 box(entry,0,2.154,.336,.024,1.155,.027,trim)
 box(entry,0,3.044,.191,1.121,.151,.267,trim)
 box(entry,.884,1.831,.158,.348,.151,.171,0xb87633)
 let deck=group(0,0,.027,0,entry)
 box(deck,0,.431,.676,2.129,.832,1.306,0x918577,'wood')
 steps(deck,0,1.261,.798,1.895,5,.305,white,0x988877)
 for(let i of [-1,1]){
  box(deck,i*.992,1.976,1.145,.155,3.078,.168,trim)
  box(deck,i*.989,3.299,1.17,.242,.182,.288,trim)
  apartmentRail(deck,i*.954,.826,.604,1.113,pi*.5,trim)
  box(deck,i*.885,.573,2.683,.13,1.128,.153,trim)
  beam(deck,[.874*i,1.719,1.244],[.875*i,1.021,2.71],.064,trim)
  box(deck,1.012*i,3.338,.643,.191,.293,1.368,trim)
 }
 for(let i=0;i<18;i++){
  const pt=j=>[.966*Math.cos(pi*j/18),2.973+.371*Math.sin(pi*j/18),1.27]
  let l=pt(i),r=pt(i+1)
  face(deck,[l,r,[r[0],3.551,1.27],[l[0],3.551,1.27]],trim)
  beam(deck,l,r,.053,trim)
 }
 box(deck,0,3.495,.711,2.638,.127,1.756,trim)
 porchRoof(deck,0,3.58,2.759,1.679,.694,tile)
 sign(deck,.984,2.298,1.246,.137,.264,'rgba(0,0,0,0)',(g,t)=>t('12',.068,.127,.184,.134,'#323535'))
 chimneypot(q,-2.412,7.522,-7.677,.416,1.945)
 apronLot(q,-3.886,.881,.118,1.866,0x795842,'mulch')
 hydrangea(q,-1.045,1.219,1.658,1.446,0x46672e,[0x77548b,0x9871bd,0x8a85ab])
 hydrangea(q,.263,1.253,1.168,.787,0x68822c,[0x666da2,0x71669f,0xa8b5cb])
 plant(q,-3.234,1.219,.914,5.189,0x767638)
 plant(q,-3.397,1.207,.754,2.311,0x687632)
 gardenFringe(q,[-5.734,.909],[-.755,2.682],.443,.634,519,[0x7a7f37,0x77872b,0x8b8d44])
 apronLot(p,-346.297,-340.799,-18.774,5.117,0x9c9691,'road')
 const shed=frontage(p,-343.409,-13.437,4.615,4.723,2.599,1.077,0xcacbb0,false,0x636358)
 for(let s of [-1,1]){
  box(shed,s*.695,1.194,.058,1.348,2.301,.119,0xf0ecde,'wood')
  box(shed,s*.141,1.245,.159,.104,.087,.083,iron)
 }
 container(p,-340.478,-7.836,0x363d30)
 container(p,-341.239,-7.911,0x2e3236)
 grove(p,[[-341.323,-22.146,11.063,4.391,0x788028],[-345.987,-21.633,10.084,4.276,0x5a6739]])
}
