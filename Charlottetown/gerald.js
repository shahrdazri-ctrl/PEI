// Street View source: Gerald Street corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Fjhc4yqUyps1P7ciztTHwg&heading=103&pitch=4&fov=93.01
// Gerald Street between University Avenue and Upper Prince Street.
// Distinct widths measured at the two ends and the narrow corner mid-block.
const gerald=group(28.398,0,253.29,-1.532)
const geraldTrack=[[-2.81,0,3.905],[3.219,0,3.994],[5.303,.039,3.618],[13.759,.161,3.403],[27.432,.38,3.219],[36.112,.49,3.152],[48.431,.725,2.983],[57.692,.878,2.875],[66.377,.493,2.744],[72.81,.097,2.729],[83.733,-.154,2.607],[93.733,-.009,2.499],[106.883,.234,2.601],[117.923,.516,2.668],[125.122,.739,2.738],[135.44,1.142,2.968],[140.848,1.243,3.163],[146.613,1.325,3.437]]
function geraldZ(x,s=0){
 let i=1
 while(i<geraldTrack.length-1&&geraldTrack[i][0]<x)i++
 let [a,z,l]=geraldTrack[i-1],[b,v,h]=geraldTrack[i]
 return z+s*l+((v-z)+s*(h-l))*(x-a)/(b-a)
}
{
 const p=gerald,save=seed
 seed=3756109
 const sidewalk=x=>x<75?1.377:1.074
 for(let i=2;i<geraldTrack.length;i++){
  const x=geraldTrack[i-1][0],u=geraldTrack[i][0]
  for(let s of [-1,1]){
   const h=(v,s)=>[v,.0337,geraldZ(v,s)]
   face(p,[h(x,s),h(u,s),h(u,0),h(x,0)],i<7?0xc9c2b9:0xd3cfc9,'road')
   face(p,[[x,.025,geraldZ(x,s)+s*.376],[u,.025,geraldZ(u,s)+s*.389],h(u,s),h(x,s)],0x958778,'lot')
  }
 }
 for(let x=4.164;x<140.419;x+=1.482){
  const u=Math.min(140.642,x+1.477),l=geraldZ(x,1),h=geraldZ(u,1),t=sidewalk(x)
  const k=x<48||x>61.6&&x<67.145||x>75.841&&x<86.778||x>105&&x<112?.07:.127
  const tone=pick([0xbeb2a1,0xc1b6aa,0xcfc8bf,0xc3b6a8])
  face(p,[[x,k,l],[u,k,h],[u,k+.019,h+t],[x,k+.019,l+t]],tone,'cement')
  face(p,[[x,k,l],[x,.012,l],[u,.013,h],[u,k,h]],0xb9ab9b,'cement')
  if(x>84){
   let l=geraldZ(x,-1),h=geraldZ(u,-1)
   beam(p,[x,.048,l],[u,.047,h],.046,0x9b8f80)
  }
 }
 for(let i=0;i<49;i++){
  let x=range(4.94,134.522),s=r()>.5?1:-1,z=geraldZ(x,s)*range(.73,1.036)
  let chain=[[x,z]]
  for(let j=0;j<14;j++)chain.push([chain.at(-1)[0]+range(.016,.691),chain.at(-1)[1]+range(-.194,.197)])
  pavedPath(p,chain,range(.018,.048),pick([0x6e6357,0x524b45,0x453e38]),'plain',.041)
 }
 for(let [x,z] of [[14.266,-.381],[68.874,-2.075],[96.224,1.94],[111.31,.348],[122.441,1.633],[142.609,1.167]])grate(p,x,z)
 for(let [x,z] of [[26.37,-.624],[49.351,-1.353],[86.481,.373],[95.155,1.992],[101.13,1.958],[118.19,1.837]]){
  const a=group(x,0,z,range(-.045,.051),p)
  patch(a,0,0,range(.74,2.1),range(.6,1.31),0xbeb7ab,'lot',.037)
 }
 for(let [x,z,rot] of [[36.51,-4.217,.427],[67.96,-3.545,-.051],[109.031,-2.867,-1.491],[124.209,-2.996,-.086]])permitSign(p,x,z,rot)
 powerRun(p,[[9.171,-4.869,11.326,null],[36.503,-4.241,9.699],[67.94,-3.589,10.84,false,true],[109.025,-2.953,10.381,true],[140.445,6.394,10.622,true]],[6.345,6.769,7.081,9.33],.746)
 serviceLine(p,[36.496,8.146,-4.242],[37.778,4.876,11.082],.441,.025)
 serviceLine(p,[36.496,7.862,-4.242],[35.841,5.349,11.097],.562,.014)
 for(let v of [0,.41])serviceLine(p,[67.922,8.214+v,-3.597],[57.489,5.824+v,-7.36],.639)
 // INCLUDE geraldYards
 // INCLUDE geraldWhite
 // INCLUDE geraldCottage
 // INCLUDE geraldRed
 // INCLUDE geraldYellow
 // INCLUDE geraldBlue
 // INCLUDE geraldTwin
 // INCLUDE geraldGarden
 seed=save
}
