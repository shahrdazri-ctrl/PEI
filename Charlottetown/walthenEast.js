// Street View source: Gambrel porch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9dgT_i6smYppk4lsjxJsGw&heading=65&pitch=7&fov=78.73
// Banded olive gambrel opposite the school crossing. The dark balcony
// screen is behind the thin wooden balusters and above the enclosed porch.
{
 const ochre=0x9c8b62,shingle=0x595352,cloud=0xe8e5dc,oak=0x90806a
 const t=group(-17.647,0,14.353,pi,p)
 gambrel(t,6.955,11.933,3.298,5.655,ochre,shingle,.262,.738,.492)
 pane(t,.086,7.379,.116,.672,1.249,1,cloud)
 for(let x of [-.859,1.163]){
  door(t,x,3.581,.132,x>0?0xe3e2dc:0x453c33,x<0)
 }
 const wing=group(-5.127,0,-2.275,0,t)
 walls(wing,3.434,8.841,6.144,ochre,.408)
 for(let z of [.006,-8.844])face(wing,[[-1.752,6.095,z],[3.341,6.09,z],[3.341,7.429,z]],ochre,'side')
 box(wing,.739,6.794,-4.483,5.501,.162,9.344,shingle,'roof').rotation.z=.253
 box(wing,.731,6.793,.219,5.504,.164,.113,cloud).rotation.z=.253
 pane(wing,.003,5.233,.082,1.613,1.478,2,cloud)
 pane(wing,-.058,2.861,.081,1.342,.389,1,cloud)
 let wingSide=group(-1.768,0,-4.391,-pi*.5,wing)
 for(let y of [2.143,5.193])pane(wingSide,-1.429,y,.079,1.787,1.469,2,cloud)
 drain(wing,-1.722,6.095)
 drain(t,-3.499,3.372)
 box(t,-3.426,4.466,-6.467,.868,2.366,10.497,ochre,'side')
 for(let z of [-1.321,-11.29])box(t,-2.961,5.109,z,.985,2.948,.027,ochre,'side')
 for(let x of [-3.114,3.114]){
  let dormer=group(x,0,-6.057,pi*.5*Math.sign(x),t)
  walls(dormer,9.723,1.529,5.907,ochre,.445)
  box(dormer,0,6.213,-.976,10.099,.169,2.157,shingle,'roof').rotation.x=.289
  box(dormer,0,5.884,.119,10.116,.137,.103,cloud)
  if(x>0)for(let dx of [-2.568,2.615])pane(dormer,dx,4.966,.099,1.755,1.387,2,cloud)
 }
 let other=group(3.519,0,-5.964,pi*.5,t)
 for(let x of [-2.664,2.434])pane(other,x,2.111,.08,1.848,1.302,2,cloud)
 const porch=group(-.084,0,1.823,0,t)
 walls(porch,4.385,1.887,3.439,ochre,.507)
 box(porch,0,3.532,-.908,4.715,.148,2.166,0xf0ece2)
 box(porch,0,3.618,-.876,4.654,.073,2.177,0x786958,'wood')
 apartmentRail(porch,0,3.666,.125,4.564,0,oak)
 for(let i=-2;i<=2;i++)box(porch,.897*i,4.214,.032,.889,1.079,.041,0x29292b)
 for(let s of [-1,1]){
  apartmentRail(porch,s*2.276,3.666,-.861,2.001,pi*.5,oak)
  box(porch,s*2.203,4.209,-.871,.037,1.078,1.946,0x252324)
  let paneSide=group(s*2.232,0,-.916,s*pi*.5,porch)
  pane(paneSide,-.031,2.201,.074,1.474,1.703,2,cloud)
 }
 for(let x of [.111,1.39]){
  pane(porch,x,2.163,.079,1.179,1.716,1,cloud)
  drape(porch,x,2.156,1.134,1.617,.155,0xaaa38f,.147)
  box(porch,x,2.169,.221,1.208,.046,.032,cloud)
 }
 door(porch,-1.226,.781,.104,0x333333,true)
 box(porch,-1.226,1.891,.276,.821,1.922,.021,0x445057,'glass')
 for(let h of [1.503,2.149])box(porch,-1.226,h,.308,.867,.079,.031,0x272423)
 box(porch,.027,1.20,.277,.431,.227,.217,0x52657b)
 box(porch,.027,1.349,.276,.489,.057,.271,0x81909e).rotation.x=.297
 wallLantern(porch,-.639,2.659,.224)
 steps(porch,-1.221,.303,.737,1.631,4,.311,null)
 borderPath(p,-16.349,10.941,-16.406,7.427,.938)
 for(let x of [-11.233,-12.109])container(p,x,15.514,x<-12?0x353938:0x364e31)
 for(let [a,b] of [[-23.282,-17.249],[-15.467,-12.418],[-8.203,.254]])clippedHedge(p,a,8.487,b,8.326,1.306,.532,0x575b29)
 floweringBorder(p,[[-19.776,11.681],[-18.712,11.096],[-17.762,11.307]],.276,.566,0x626a2b,[0xbf914a,0xeaddbd,0xd89d51])
 for(let x of [-18.381,-19.965,-14.898,-13.471])plant(p,x,11.749,.816,.908,0x506623)
 gardenPickets(p,-23.436,8.494,-23.886,11.241,1.121,0xe7e4d8)
 gardenPickets(p,-23.886,11.241,-24.263,34.073,1.011,0xefece3,.144)
 for(let x of [-22.615,-22.068,-22.783])plant(p,x,range(17.194,25.37),1.38,2.113,0x626823)
 apronLot(p,-12.337,-8.721,7.483,34.766,0xab9b92,'road',.0235)
 let shed=frontage(p,-10.79,33.529,5.342,4.664,2.97,1.165,0xb8ae89,false,0x717881,.188)
 box(shed,0,1.442,.076,4.334,2.724,.166,0x342e28)
 for(let [x,a] of [[1.073,0],[-2.185,-1.465]]){
  let g=group(x,0,.223,a,shed)
  box(g,a===0?0:1.077,1.405,0,2.113,2.635,.091,0xdddcd0,'side')
 }
 post(shed,-2.804,1.718,2.877,.043,3.502,iron)
 box(shed,-2.784,3.234,2.883,1.374,.924,.074,0x453931)
 box(shed,-2.783,3.238,2.932,1.183,.756,.029,0xb1b3ae)
 box(shed,-2.777,3.183,2.964,.568,.423,.028,0x8f4731)
 box(shed,-2.777,3.181,2.989,.51,.358,.021,white)
 for(let k=0;k<18;k++){
  let pt=i=>[-2.779+.211*Math.sin(i*tau/18),3.039,3.216+.206*Math.cos(i*tau/18)]
  beam(shed,pt(k),pt(k+1),.012,0xae4d22)
 }
}
// Yard equipment visible between the two detached garages.
{
 const t=group(-2.865,0,14.633,pi-.092,p)
 const wood=0x989583
 for(let x of [-1.752,1.71]){
  for(let s of [-1,1])beam(t,[x,.07,1.574*s],[x,2.495,.038*s],.067,wood)
  box(t,x,1.164,0,.108,.129,1.663,wood,'wood')
 }
 box(t,0,2.501,0,3.899,.144,.182,wood,'wood')
 for(let x of [-.844,.243]){
  for(let j of [-1,1])beam(t,[x+.259*j,2.439,0],[x+.254*j,.609,.196],.011,0x9c8b45)
  box(t,x,.601,.197,.56,.044,.238,0x384438)
 }
 for(let i=0;i<5;i++)box(t,1.751,.298+i*.259,1.375-.15*i,.689,.059,.159,0x657686)
 box(t,1.618,1.522,.012,1.073,.127,1.319,0x6b675a)
 let f=i=>[2.097+i*2.274,1.496-1.312*(1-Math.cos(i*pi))*.5,.047]
 for(let j=0;j<10;j++){
  let a=f(j*.1),b=f((j+1)*.1),d=(p,dz)=>[p[0],p[1],p[2]+dz]
  face(t,[d(a,-.303),d(a,.303),d(b,.303),d(b,-.303)],0xe4c533)
  for(let s of [-1,1])beam(t,d(a,s*.324),d(b,s*.324),.074,0xd9b924)
 }
 plant(p,1.147,8.881,5.244,15.477,0x617429)
 plant(p,.317,20.536,4.121,14.136,0x3c5d23)
 plant(p,-1.882,23.572,3.291,10.497,0x445925)
}
