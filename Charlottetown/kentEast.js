// Street View source: Kent between the loading drives (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=47&pitch=0&fov=100
// The centre paint shifts north as Kent reaches Edward. Two eastbound
// lanes feed the stop. Opposing traffic begins beyond the crossing.
const kentEastCuts=[kentCuts.at(-1),[389.5,240.653,253.468],[399.71,240.902,254.04],
 [408.972,241.349,254.66],[421.6,241.768,254.956],[435.41,242.114,255.243],
 [443.393,242.223,255.245],[449.48,242.087,255.321],[453,241.718,255.416],
 [460.08,240.864,254.166]]
const kentParkCuts=[kentEastCuts.at(-1),[466.014,239.988,253.069],[471.48,239.447,252.314],
 [474.081,239.404,252.166],[486.713,239.357,251.493],[498.732,239.17,250.726],
 [506.447,238.761,249.751],[513.951,237.899,248.461]]
{
 const p=euston,save=seed
 seed=398174
 const r=curvingRoad(p,[...kentEastCuts,...kentParkCuts.slice(1)],0xa49b96,.036,[false,false],[[],[]],14)
 r.walk(0,380,451.982,1.49,[[408.91,436.846],[438.631,441.824]])
 r.walk(1,380,453.523,1.69,[[396.251,410.967]])
 r.walk(0,471.315,513.951,1.303,[[474.18,477.89],[485.173,488.273],[488.282,491.963]])
 // Low curb and grass on the park side, with no paved footway.
 r.walk(1,469.094,513.951,.212,[[469.094,470.51]],[],.151)
 const paint=(x,z,a,b,w=.105,c=0xe5dfd4)=>ribbon(p,x,z,a,b,w,c,'mark',.045)
 for(let x=382.84;x<422;x+=8.97){
  const y=x=>246.573+.026*(x-380)
  paint(x,y(x),x+3.052,y(x+3.052))
 }
 paint(424.12,247.706,449.477,248.735,.118)
 for(let [a,b] of [[474.08,485.02],[485.02,498.24],[498.24,506.447],[506.447,513.951]]){
  const y=x=>(r.edge(x,1)+r.edge(x,2))/2-.393
  paint(a,y(a),b,y(b),.119,0xe7b365)
 }
 for(let [x,z] of [[427.936,245.965],[440.19,246.09]]){
  const q=group(x,.046,z,-.021,p)
  const line=(x,z,a,b)=>ribbon(q,x,z,a,b,.274,0xe1dbd0,'mark',.001)
  line(-1.38,0,.389,0)
  line(.38,0,.728,-.179)
  line(.728,-.179,.771,-.818)
  face(q,[[.109,.003,-.653],[.771,.003,-1.588],[1.418,.003,-.653]],0xe4ded1,'plain')
 }
 // Restrictions and painted end ticks on both sides of the two yards.
 for(let [x,s] of [[399.136,0],[408.59,0],[443.394,0],[396.187,1],[411.274,1],[442.776,1]]){
  const sign=s?-1:1,z=r.edge(x,s+1),b=z+sign*2.238
  for(let j of [-1,1]){
   paint(x+j*.051,z+sign*.06,x+j*.051,b,.089,j>0?0xe2bf6a:0xe6e2d9)
   paint(x,b,x+j*.372,b,.096,j>0?0xe2bf6a:0xe6e2d9)
  }
 }
 for(let [x,z] of [[412.195,242.656],[418.269,242.776],[425.974,243.015],[433.016,243.128],[441.243,243.241],
  [398.755,253.181],[403.026,253.264],[407.228,253.456],[446.694,253.729],[492.743,249.46],[508.461,248.131]])
  noParkingRoundel(p,x,z,z>248?pi:0)
 for(let [x,z] of [[374.151,246.67],[391.674,244.041],[392.155,251.229]])grate(p,x,z,.326)
 // Fine longitudinal pavement seams visible in the return views.
 for(let [a,b,z] of [[405.437,435.18,247.226],[447.17,452.116,250.117],[471.45,501.59,248.23]]){
  for(let x=a;x<b-.4;){
   const u=Math.min(b,x+range(.34,1.197)),v=z+range(-.046,.044)-(x>470?.04:0)
   ribbon(p,x,z,u,v,range(.012,.039),0x786e67,'mark',.041)
   x=u;z=v
  }
 }
 seed=save
}
