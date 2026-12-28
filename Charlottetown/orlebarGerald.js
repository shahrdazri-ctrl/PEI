// Street View source: Orlebar four-way stop (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=EMJFgyjcre9M0tZJ92tA8w&heading=155&pitch=-6&fov=100
// Orlebar between the Hillcrest T and the four-way stop. Use world
// coordinates here as the two existing approaches have separate origins.
// West of Hillcrest and east toward Gay the final cuts are provisional.
const orlebarGeraldCuts=[[-78.002,586.558,593.298],[-71.318,586.415,593.02],[-64.836,586.144,592.786],
 [-62.528,585.846,592.703],[-56.332,585.737,592.582],[-53.335,585.742,592.399],
 [-46.37,585.637,592.286],[-36.05,585.478,592.124],[-28.298,585.331,592.117],
 [-22.263,585.205,591.992],[-13.93,585.014,591.587],[-5.13,584.668,591.253],
 [-1.353,584.133,591.028],[6.477,584.144,590.735],[8.387,584.162,590.722],[9.542,584.288,590.315],
 [14.67,584.259,590.086],[21.444,584.12,589.773],[25.568,583.442,589.69],
 [29.422,583.475,589.633],[34.562,583.556,589.593],[41.77,583.427,589.736],
 [47.22,583.569,590.405],[52.574,583.387,590.238]]
{
 const save=seed
 seed=845290
 const road=curvingRoad(root,orlebarGeraldCuts,0xb5aaa4,.0343,[true,true],
  [[[-79,7.96],[25.196,29.816]],[[-63.3,-55.89],[-28.91,-21.38],[-4,8.49],[32.528,41.984],[47.18,53]]])
 road.walk(0,-78.002,-62.571,1.074,[[-63.84,-62.42]])
 road.walk(0,-55.814,-1.283,1.061,[[-56,-54.756],[-19.76,-15.699],[-2.639,-1.186]])
 // Carry the Hillcrest lane into the T. Retain the earlier drain plates,
 // corner resurfacing and stop. Both sides slope to the asphalt.
 apronLot(hillcrest,111.916,115.43,-3.645,2.81,0xaa9d94,'road',.0325)
 for(let [x,t] of [[-62.556,1],[-55.83,-1]]){
  for(let j=0;j<8;j++){
   const edge=k=>[x+t*1.09*Math.sin(k*pi/16),.046,585.819-1.08*(1-Math.cos(k*pi/16))]
   face(root,[edge(j),[x,.046,584.739],edge(j+1)],0xd3c7ae,'cement')
  }
 }
 for(const [x,w] of [[-.986,1.371],[7.652,1.537]]){
  for(const z of [584.014,590.862]){
   const s=z<587?-1:1
   const a=z+s*.234,b=z+s*.592
   face(root,[[x-w*.5,.047,z-s*.218],[x+w*.5,.047,z-s*.219],
    [x+w*.5,.075,b],[x-w*.5,.074,a]],0xb9a995,'cement')
  }
 }
 // Gerald continues past the guard posts and along the gravel apron.
 // Retain the two pairs of white pedestrian lines painted in geraldLane.
 const g=geraldLane
 roadRun(g,118.519,129.104,-3.198,3.247,0xaba099,[false,false],.0348)
 drivewayPath(g,117.526,129.104,-3.198,1.227)
 drivewayPath(g,118.161,129.104,3.247,1.148,[[119.34,128.98]])
 patch(g,119.658,-1.73,.391,3.066,0xeeeae2,'mark',.052)
 patch(root,9.927,585.836,.437,2.922,0xeee9dd,'mark',.052)
 patch(root,-3.183,589.623,.39,3.017,0xe7e4d9,'mark',.052)
 for(let [x,z,r] of [[2.818,587.043,.321],[5.307,584.738,.266],[6.211,590.33,.217],
  [28.708,586.292,.327],[48.737,588.379,.295],[-54.713,591.947,.248]])grate(root,x,z,r)
 for(let [x,z,w,d] of [[5.12,590.185,2.545,1.853],[-55.97,586.394,2.416,.63],
  [28.743,586.363,1.278,.931],[32.16,589.136,1.882,.357],[14.827,589.298,.511,.314]]){
  patch(root,x,z,w,d,0x928883,'road',.0384)
  for(let a of [0,pi]){
   const path=[]
   for(let k=0;k<=12;k++){
    const b=a+pi*k/12
    path.push([x+w*Math.cos(b)*range(.46,.57),z+d*Math.sin(b)*range(.43,.63)])
   }
   pavedPath(root,path,.036,0x70645e,'plain',.0411)
  }
 }
 for(let [l,u,z] of [[-70,-54,589.365],[-52,-31,589.062],[-22,-5,588.615],[10,23,589.03],[26,48,586.164]]){
  const p=[]
  for(let x=l;x<=u;x+=.35)p.push([x,z-.035*(x-l)+Math.sin(x*.89)*.046+range(-.053,.053)])
  pavedPath(root,p,.031,0x786e68,'plain',.0423)
 }
 for(let x=47.227;x<52.574;x+=1.415){
  const w=Math.min(52.574-x,1.4)
  box(root,x+w/2,.066,road.edge(x+w/2,2),w,.155,.117,0xb9afa1,'cement').rotation.y=.031
 }
 // The low hydrant and its two guard pipes need their own colliders.
 hydrant(root,6.282,592.588)
 post(root,6.282,.807,592.588,.151,.148,0x42694a)
 recordParcel(root,6.282,592.588,.442,.389,false,2)
 for(const z of [591.913,593.233]){
  post(root,6.061,.585,z,.065,1.169,0xaf3629)
  post(root,6.061,1.152,z,.067,.113,0x436149)
  recordParcel(root,6.061,z,.131,.131,false,2)
 }
 cornerStop(root,5.98,593.371,0)
 for(const [x,z,angle] of [[5.98,593.371,0],[10.031,583.526,pi/2],[-3.123,592.271,-pi/2],[-1.517,581.903,pi]]){
  const plaque=group(x,1.444,z,angle)
  box(plaque,0,0,.057,.398,.277,.032,0xb7b3ad)
  sign(plaque,0,0,.079,.387,.27,'#eeeae5',(g,t)=>{
   t('4',.193,.076,.137,.276,'#a82d25')
   t('WAY',.193,.196,.085,.323,'#a82d25')
  })
 }
 seed=save
}
