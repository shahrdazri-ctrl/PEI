// Street View source: Cedar row (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=S1qKXOE6Nyx3H63_PPkF_A&heading=14&pitch=6&fov=96.32
// Three doors, a continuous deck and two little dormers. Board-and-batten
// changes to horizontal siding along the return at the far end.
{
 const p=hillsborough,q=group(-33.331,0,14.207,pi,p)
 const w=11.866,d=10.614,h=6.004,cladding=0x955435,ebony=0x29272b,metal=0x353436
 const frame=0x232123,pine=0xbc8655,plank=0xa77850,old=0x795333
 box(q,0,.289,-d*.5,w,.621,d,0x6f6153,'cement')
 box(q,0,3.196,-d*.5,w,5.531,d,0x77462b,'wood')
 for(let k=0;k<75;k++){
  const x=(k-37)*w/75
  box(q,x,3.239,.016,w/75-.006,5.363,.052,pick([cladding,cladding,0x9b5838,0x87462d,0x9c5d3c]),'wood')
  if(k%2===1)box(q,x+w/150,3.243,.059,.03,5.344,.066,old,'wood')
 }
 const north=group(-w*.5,0,-d*.5,-pi*.5,q)
 const south=group(w*.5,0,-d*.5,pi*.5,q)
 gable(north,d,w,h,2.223,0x705b49,0x353335)
 for(let k of [-1,1]){
  box(q,k*(w*.5+.029),3.213,.076,.109,5.454,.159,ebony)
  box(q,k*(w*.5+.132),6.009,-5.3,.139,.183,d+.772,metal)
 }
 box(q,0,5.989,.26,w+.665,.196,.189,ebony)
 box(q,0,5.914,.028,w+.34,.097,.823,ebony)
 for(let x of [-4.538,-2.677,.027,1.827,4.429]){
  pane(q,x,4.797,.114,.922,1.327,1,frame)
  box(q,x,4.066,.222,1.111,.053,.151,ebony)
  box(q,x,5.497,.192,1.117,.053,.189,frame)
  post(q,x,5.848,.326,.061,.051,0xf8d093,'lamp')
  luminaire(q,x,5.697,.336)
 }
 for(let [x,w,n] of [[-2.817,1.283,2],[.163,1.181,2],[3.967,.813,1]]){
  pane(q,x,2.163,.083,w,1.412,n,frame)
  box(q,x,1.414,.221,w+.162,.061,.158,frame)
 }
 for(let [x,n] of [[-5.02,2],[2.607,1],[5.148,1]]){
  const a=group(x,.706,.122,0,q)
  box(a,0,1.093,0,1.071,2.233,.147,frame)
  box(a,0,1.052,.091,.911,2.061,.083,0xebe7e0)
  box(a,0,1.493,.159,.641,.989,.052,0x37414b,'glass')
  for(let k=1;k<=n;k++)box(a,0,.991+k*.998/(n+1),.187,.691,.036,.039,white)
  for(let s of [-1,1])box(a,s*.176,.488,.152,.263,.724,.034,0xd4d1d0)
  post(a,-Math.sign(x)*.353,.92,.201,.041,.071,0x5f5652)
  box(a,-Math.sign(x)*.345,1.13,.193,.107,.192,.078,iron)
  lightFixture(a,Math.sign(x)*.863,1.739,.029)
 }
 // The deck has a gravel gap under the joists. There are no balusters at
 // the open steps. Two short enclosures shelter the bins.
 for(let i=0;i<9;i++){
  box(q,(i-4)*1.432,.286,.963,.164,.573,.221,0x736558,'cement')
  box(q,(i-4)*1.432,.556,.687,.096,.177,1.692,old,'wood')
  box(q,0,.691,.12+i*.183,w+.131,.058,.178,pick([0xb28b68,0xbc9876,0x9b7251]),'wood')
 }
 box(q,0,.582,1.686,w+.216,.239,.127,plank,'wood')
 for(let x of [-4.77,2.237])steps(q,x,1.667,.679,1.505,3,.333,null,pine)
 for(let x of [-5.826,-2.711,.023,2.159,4.179,5.847]){
  box(q,x,1.891,1.553,.147,2.488,.156,pine,'wood')
  box(q,x,.771,1.553,.164,.109,.165,0x745746)
 }
 for(let x of [-3.112,5.616]){
  gardenPickets(q,x-.531,1.708,x+.539,1.708,1.691,plank,.147)
  gardenPickets(q,x+.514,1.675,x+.514,.688,1.69,plank,.136)
 }
 box(q,0,3.067,1.562,w+.465,.174,.246,ebony)
 box(q,0,3.237,.928,w+.639,.168,2.119,metal,'roof').rotation.x=.211
 box(q,0,3.056,1.939,w+.689,.136,.158,ebony)
 for(let [x,z] of [[-1.264,.006],[-.894,.013],[-.507,.018]]){
  post(q,x,3.251,z+.167,.043,5.208,0x8f9496)
  box(q,x,2.394,z+.193,.324,.47,.249,0x6a6b68)
  post(q,x,2.429,z+.348,.102,.132,0xaea594).rotation.x=pi*.5
  beam(q,[x,5.716,.167],[x-.087,5.362,.362],.033,0xdaa134)
 }
 serviceLine(q,[-1.371,5.398,.357],[1.64,5.577,.263],.209,.021,0xdba945)
 for(let x of [-1.218,-.691])serviceLine(p,[-47.412,7.553+x*.436,-5.746],[-33.331-x,5.504,13.827],.597,.014)
 for(let x of [-2.192,.997]){
  const a=group(x,6.628,-.838,0,q)
  box(a,0,.251,-1.14,1.293,.963,2.313,old,'wood')
  for(let i=-4;i<=4;i++)box(a,i*.142,.34,.031,.128,.971,.031,cladding,'wood')
  gable(a,1.354,2.295,.813,.562,old,metal)
  for(let s of [-1,1]){
   const l=group(s*.384,1.061,.331,0,a)
   l.rotation.z=-s*.694
   box(l,0,0,0,1.048,.173,.145,frame)
   box(a,s*.592,.33,.122,.106,.961,.146,ebony)
  }
  pane(a,0,.256,.113,.808,.903,1,ebony)
 }
 for(let s of [north,south]){
  for(let x of [-3.147,-.771,2.846])pane(s,x,4.556,.067,.836,1.413,1,ebony)
  drain(s,5.279,5.986)
 }
 apronLot(p,-39.775,-27.137,8.168,14.252,0x897b72,'road',.0231)
 apronLot(p,-27.465,-24.107,8.241,21.166,0x907454,'lot',.0189)
 for(let x of [-35.567,-28.563])borderPath(p,x,8.353,x+.117,11.374,1.162,0xbba694,.0274)
 gardenFringe(p,[-27.127,8.816],[-27.037,14.672],.826,.219,102,[0x6f722e,0x9a8246,0x745d38])
 park(p,-25.122,13.694,-.012,0xda2228,3)
 park(p,-31.514,10.176,.047,0x20252a)
 park(p,-34.063,10.237,.065,0xb32329)
 for(let [x,z,c] of [[-29.875,9.566,0x3d3934],[-30.214,8.951,0x596e41],[-39.94,9.537,0x363331],[-40.142,8.779,0x536941]])container(p,x,z,c)
 shade(q,-.163,-3.813,16.252,17.661)
 shade(q,.024,1.721,15.233,3.918)
}
