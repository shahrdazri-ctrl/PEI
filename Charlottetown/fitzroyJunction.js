// Street View source: Fitzroy and Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HzExHrZ_ecJ_LvdqBobLlw&heading=69&pitch=-7&fov=99.87
// The approach from Weymouth is wider than the one-way block on
// the other side. The two Cumberland arms have different kerb lines.
// All coordinates here use the Euston frame of the tiepoint report.
const fitzroyAfter=[
 [302.974,117.388,129.052],[304.553,117.387,129.165],
 [314.139,117.516,129.151],[315.823,117.812,128.742],
 [317.385,118.347,127.974],[321.977,118.422,127.969],
 [325.195,118.484,127.95],[331.186,118.543,127.913]
]
const cumberlandNorth=[
 [93.343,305.201,314.019],[98.853,305.144,314.157],
 [106.064,305.078,314.309],[109.103,305.054,314.39],
 [111.251,305.117,314.41],[115.963,304.945,314.443],
 [117.526,304.565,314.429]
]
const cumberlandSouth=[
 [129.136,304.484,314.19],[130.493,304.535,313.895],
 [133.954,304.538,313.795],[140.081,304.553,313.726],
 [150.265,304.614,313.542],[156.229,304.611,313.472],[157.329,304.61,313.446]
]
{
 const p=euston,save=seed
 seed=251165
 const northSouth=(cuts,colour)=>{
  // Keep the corner surfaces in one plane. Each short edge section
  // can then share endpoints with the gravel against its walk.
  for(let j=1;j<cuts.length;j++){
   const [z,a,b]=cuts[j-1],[w,c,d]=cuts[j],y=.0331
   const n=Math.ceil((w-z)/.81)
   const edge=(i,left,right)=>[left+(right-left)*i/n,y,z+(w-z)*i/n]
   for(let k=0;k<n;k++)face(p,[edge(k,a,c),edge(k+1,a,c),edge(k+1,b,d),edge(k,b,d)],colour,'road')
  }
 }
 // INCLUDE cumberlandWorkGrade
 northSouth(cumberlandSouth,0xaea6a4)
 curvingRoad(p,fitzroyAfter,0xb2aaa7,.0339,[false,false])
 // INCLUDE fitzroyJunctionPatches
 const lime=0xceccc6,straw=0xe5bc62
 function stripe(x,z,u,t,w=.183,color=lime){
  const angle=Math.atan2(z-t,u-x)
  ribbon(p,x,z,u,t,w,color,'plain',.044)
  const n=Math.ceil(Math.hypot(x-u,z-t)*w*62)
  for(let k=0;k<n;k++){
   const f=range(.006,.994),b=range(-.5,.5)*w,a=x+(u-x)*f+b*Math.sin(angle),h=z+(t-z)*f+b*Math.cos(angle)
   patch(p,a,h,range(.013,.082),range(.005,.022),pick([0x948b86,0xc4bdb8,0xb5ada4,0xa59d99]),'road',.0452+(k%4)*.00017).rotateZ(angle+range(-.51,.52))
  }
 }
 // Irregular gaps at the curb cuts and the sawn north edge.
 stripe(303.058,128.94,303.234,117.301)
 stripe(304.635,129.02,304.744,117.601)
 stripe(305.12,117.417,313.885,117.486)
 stripe(305.139,115.964,313.605,116.122)
 stripe(314.397,118.985,314.108,128.673)
 stripe(315.934,117.876,315.651,128.689)
 stripe(304.846,129.221,313.789,129.167)
 stripe(305.241,130.49,313.36,130.522)
 stripe(305.488,112.719,309.452,112.663,.397)
 stripe(309.112,133.76,313.336,133.649,.384)
 stripe(318.683,119.123,318.574,127.321,.361)
 stripe(318.673,123.517,331.186,123.528,.105)
 // INCLUDE cumberlandSouthWalk
 // INCLUDE cumberlandSouthSurface
 // INCLUDE fitzroyJunctionDrains
 // INCLUDE fitzroyJunctionPole
 // INCLUDE cumberlandMail
 // INCLUDE cumberlandSouthFence
 // INCLUDE cumberlandSouthSign
 // INCLUDE cumberlandNorthWalk
 // INCLUDE cumberlandNorthPost
 // INCLUDE cumberlandNorthBed
 // INCLUDE cumberlandNorthBins
 // INCLUDE cumberlandTransformer
 // INCLUDE cumberlandLanePole
 // INCLUDE cumberlandShopLane
 // INCLUDE cumberlandShopCarts
 // INCLUDE cumberlandWorkWalk
 // INCLUDE cumberlandWorkRails
 // INCLUDE cumberlandWorkTools
 // INCLUDE cumberlandWorkSign
 // INCLUDE fitzroyEastStops
 // INCLUDE fitzroyEastHydrant
 // INCLUDE fitzroyEastCables
 // INCLUDE fitzroyPoleBed
 seed=save
}
