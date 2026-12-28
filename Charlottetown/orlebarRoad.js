// Street View source: Orlebar Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=CR1jFefq7EGxwf8p7Es1Ew&heading=332&pitch=-4&fov=100
// Euston keeps its own stationing through the skew junction. Orlebar
// uses district coordinates to meet the drives already in orlebarPair.
const euOrlebar=[eustonCuts.at(-1),[63.124,-3.225,8.126],[66.62,-3.231,8.099],
 [73.626,-3.244,8.031],[84.007,-3.272,7.918],[91.06,-3.354,7.814]]
const orlebarCuts=[[-427.85,599.073,607.346],[-422.15,598.986,607.174],[-419.33,598.838,606.805],
 [-414.65,598.693,606.579],[-406.44,598.135,606.12],[-400.6,597.937,605.78],
 [-394.56,597.823,605.358],[-389.91,597.721,605.188],[-383.09,597.139,604.655],[-374.02,596.621,603.843]]
{
 const save=seed
 seed=450219
 const eu=curvingRoad(euston,euOrlebar,0xb8aca4,.0318,[false,false])
 eu.walk(0,66.62,91.06,1.361,[[66.41,67.81],[89.21,91.06]])
 eu.walk(1,58.081,91.06,1.312,[[78.42,88.85]])
 pavedPath(euston,[[66.99,2.398],[73.626,2.345],[84.007,2.247],[91.06,2.129]],.109,0xe2ae51,'mark',.0452)
 const road=curvingRoad(root,orlebarCuts,0xaaa09a,.0344,[false,true],[[],[[-428,-422],[-394.68,-382.09]]])
 road.walk(0,-422.86,-374.02,1.142,[[-423,-421.72],[-403.96,-400.49],[-388.53,-379.58],[-375.04,-373.9]])
 // Shallow fan of concrete at the Euston end of the narrow walk.
 const elbow=[[-424.716,599.062,-423.435,598.638],[-424.274,599.058,-423.356,598.291],
  [-423.902,599.028,-423.254,598.048],[-423.454,599.011,-423.113,597.938],[-422.86,598.986,-422.86,597.855]]
 for(let j=1;j<elbow.length;j++){
  const [x,z,a,b]=elbow[j-1],[u,t,c,d]=elbow[j]
  face(root,[[x,.048,z],[u,.048,t],[c,.088,d],[a,.088,b]],0xe0d4bf,'cement')
  face(root,[[x,.006,z],[u,.006,t],[u,.048,t],[x,.048,z]],0x9b9086,'cement')
 }
 grate(root,-423.431,606.226,.341)
 grate(root,-421.401,602.474,.316)
 // Carry the asphalt beneath the concrete panels at the curb cuts.
 // The second and third share a drop but have a strip of turf between.
 for(const [l,u,z,end,c] of [[-403.881,-400.527,596.337,598.273,0x8f7e72],
  [-388.437,-383.619,596.077,597.989,0x83726b],[-383.322,-379.708,589.71,597.34,0xa89b93]]){
  apronLot(root,l,u,z,end,c,'road',.0373)
  ribbon(root,l+.053,z,l+.067,end,.094,0x847669,'lot',.0387)
 }
 for(const [x,z,u,t] of [[-416.568,601.109,-412.224,600.669],[-412.224,600.669,-406.208,600.333],
  [-416.346,603.397,-410.555,602.793],[-410.555,602.793,-403.366,602.524],[-396.64,599.627,-388.248,598.996]]){
  ribbon(root,x,z,u,t,.084,0x978985,'road',.0362)
 }
 seed=save
}
