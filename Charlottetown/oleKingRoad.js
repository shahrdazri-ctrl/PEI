// Street View source: One way into the square (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=bumzeGl58yaUfP7caLnhgw&heading=34&pitch=6&fov=77.24
// The west entrance to the square. Keep the two longitudinal profiles
// independent. The south verge has a loose stone edge, then a grass strip
// between the cars and the path through the trees.
const atSquare=[
 [-210.234,-8.442,4.056],[-205.783,-8.42,4.131],[-199.085,-8.388,4.188],
 [-198.118,-8.38,4.191],[-197.333,-8.376,4.207],[-192.847,-8.327,4.283],
 [-188.426,-8.279,4.352],belowFitzroy[0]
]
const oleKingCuts=[
 [6.87,188.418,197.056],[11.004,188.51,197.041],[16.056,188.557,197.129],
 [23.185,188.616,197.263],[29.296,188.574,197.368],[33.322,188.55,197.421],
 [36.271,188.467,197.272],[38.663,188.343,196.901],[43.072,188.284,197.934],
 [47.23,188.127,198.147],[50.38,188.332,198.539],[55.132,188.36,198.587],
 [58.27,188.344,198.428],[61.86,188.392,198.281],[65.62,188.422,197.958],
 [68.044,188.361,197.463],[70.963,188.21,196.641],[73.425,188.204,197.061],
 [75.481,188.138,197.627],[77.958,188.11,197.835],[80.501,188.092,198.129],
 [82.562,188.016,197.973],[83.456,188.047,197.893],
 [86.92,188.104,197.883],[89.442,188.167,197.75],[91.436,188.198,197.542],
 [93.711,188.206,196.761],[96.126,188.243,198.143],[99.293,188.112,198.316],
 [103.621,188.089,198.249],[107.869,188.062,198.242],
 [110.357,188.044,198.077],[113.69,188.045,197.787],[115.987,188.104,196.859],
 [117.213,188.059,196.406],[118.972,188.053,196.711],[121.307,188.081,197.477],
 [123.626,188.106,197.677],[126.147,188.105,197.74],[128.563,188.045,197.648],[131.976,187.925,197.473]
]
{
 const p=euston,save=seed
 seed=581650
 const hsRun=curvingRoad(hillsborough,atSquare,0xb1a9a5,.0324,[false,false])
 hsRun.walk(0,-210.234,-187.218,1.361,[[-210.24,-197.649]])
 hsRun.walk(1,-210.234,-198.118,1.266,[[-198.341,-198.117]])
 const road=curvingRoad(p,oleKingCuts,0xb2aaa9,.032,[false,true])
 road.walk(0,6.87,43.072,1.473,[[6.832,7.172],[24.855,43.075]])
 road.walk(0,43.072,73.425,1.473,[[43.039,45.595],[65.644,69.064]])
 road.walk(0,73.425,83.456,1.473)
 road.walk(0,83.456,107.869,1.467,[[91.341,94.408],[103.416,105.922]])
 road.walk(0,107.869,131.976,1.449,[[129.246,132.062]])
 pavedPath(p,[[107.866,192.942],[109.604,192.883],[112.719,192.951],[116.953,192.873],[121.957,193.185],[125.677,193.279],[131.966,193.372]],.025,0x8d7c71,'plain',.0386)
 pavedPath(p,[[83.456,193.307],[87.025,193.261],[88.537,193.123],[91.338,193.041],[93.786,192.899],[95.297,192.992],[99.82,192.954],[105.729,192.925],[107.866,192.942]],.023,0x816c61,'plain',.0389)
 for(let j=0;j<48;j++){
  const u=range(84.047,107.689),t=road.edge(u,2)
  let pts=[[u,t-.147]]
  for(let k=0;k<6;k++){
   const [x,z]=pts.at(-1)
   pts.push([x+range(-.145,.212),z-range(.034,.246)])
  }
  pavedPath(p,pts,range(.012,.036),0x857569,'plain',.0381)
 }
 // Gravel widens below the park chairs, thinning beside the transformer.
 for(let j=0;j<19;j++){
  const a=73.435+j*.523,b=a+.531
  const L=u=>road.edge(u,2),w=.154+1.132*softstep(73.938,80.428,a)
  face(p,[[a,.038,L(a)+.046],[a,.037,L(a)-w],[b,.037,L(b)-w-.052],[b,.038,L(b)+.059]],0xb19784,'lot')
 }
 pavedPath(p,[[76.167,193.665],[78.273,193.517],[78.359,193.556],[80.386,193.469],[83.456,193.307]],.018,0x7c6960,'plain',.0382)
 // Two flush corners are visible in the crossing looking west. Use the
 // surveyed edge of Hillsborough as the inside edge of the junction.
 const asphalt=[[4.365,187.218],[4.727,187.757],[5.323,188.131],[6.87,188.418],[6.87,197.091],
  [5.468,197.183],[4.659,197.53],[4.191,198.118],[4.207,197.333],[4.283,192.847],[4.352,188.426]]
 for(let j=0;j<asphalt.length;j++){
  const F=j=>{let [x,z]=asphalt[j%asphalt.length];return [x-.006,.0329,z]}
  face(p,[F(j),F(j+1),[5.793,.0329,192.758]],0xb1aaa6,'road')
 }
 const bevel=(coords,h=.058)=>{
  let [x,z]=coords[0]
  for(let i=1;i<coords.length-1;i++){
   let [a,b]=coords[i],[u,t]=coords[i+1]
   face(p,[[x,h,z],[a,h,b],[u,h,t]],0xdbcdbe,'cement')
   face(p,[[a,.016,b],[u,.016,t],[u,h,t],[a,h,b]],0xa79f91)
  }
 }
 bevel([[5.63,186.945],...asphalt.slice(0,4),[6.87,186.944]])
 bevel([[5.445,198.137],...asphalt.slice(5,8)])
 walkStrips.push([axis(p,4.981,187.153),axis(p,6.998,187.62),1.343])
 walkStrips.push([axis(p,4.848,198.199),axis(p,5.984,197.579),1.292])
 const stripe=(x,z,u,t,w=.139,c=0xe4e3dd)=>ribbon(p,x,z,u,t,w,c,'plain',.0446)
 for(let x of [5.391,6.875])stripe(x,188.431,x-.096,197.124,.157)
 const yellow=0xe2bb63
 stripe(-1.456,187.218,-1.568,210.234,.103,yellow)
 stripe(-8.308,196.838,-6.072,196.841,.089,yellow)
 stripe(-6.072,196.633,-6.072,197.099,.096,yellow)
 noParkingRoundel(p,-7.022,205.803,pi*.5)
 grate(p,3.639,187.592,.302)
 // The visible transverse seam runs through the drain.
 pavedPath(p,[[6.318,187.628],[4.262,187.633],[1.619,187.574],[-2.43,187.541],[-5.158,187.42],[-8.159,187.427]],.05,0x857976,'plain',.0382)
 for(let j=0;j<26;j++){
  let x=range(7.776,40.712),z=range(188.796,196.683)
  let pts=[[x,z]]
  for(let k=0;k<8;k++)pts.push([x+=range(-.046,.296),z+=range(-.211,.248)])
  pavedPath(p,pts,range(.01,.024),0x796c66,'plain',.0377)
 }
 // Light fan of concrete visible just east of the parking entrance.
 face(p,[[48.104,.039,188.312],[48.351,.039,188.625],[48.987,.039,188.616],[49.416,.039,188.32]],0xbfb5a4,'cement')
 for(let j=0;j<5;j++){
  let x=48.312+.16*j
  ribbon(p,x,188.526,x+.127,188.739+range(.161,1.119),range(.027,.088),0xbeb4a7,'cement',.0385)
 }
 grate(p,54.677,190.984,.189)
 seed=save
}
