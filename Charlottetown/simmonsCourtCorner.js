// Street View source: Facing Grafton behind the screen of trees (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=-mZX8kIMJeE_uNlG-UCkrg&heading=4.8&pitch=5.15&fov=25.5
// Past the hood the facing brick turns towards Grafton. The white
// subdivisions are behind the broad members in these sashes. The
// foliage hides the bottom half of the second pair and the wall
// beyond. Leave the line open beside the last visible jamb.
{
 const p=group(254.713,1.2,317.097,-.0216,euston)
 const edge=9.636,tint=0x945645
 const wall=(a,b,y,h)=>box(p,(a+b)*.5,(y+h)*.5,-.151,b-a,h-y,.302,tint,'faceBrick')
 const wide=4.301,small=1.445,l=1.187,x=l+wide*.5,r=6.836,u=r+small*.5
 const top=10.932,hi=8.212,mid=6.715,low=4.018
 const pebble=0x819078,slate=0x677666,shade=0x758472,sun=0xadb49e
 // The lawn and play yard hide the footing and the bottom of
 // this wall. Stop the two visible rows at the course below.
 box(p,edge/2,.011,-.138,edge,2.454,.293,0x9e9380,'cement')
 wall(0,edge,1.238,low)
 for(const [a,b] of [[low,mid],[hi,top]]){
  wall(0,l,a,b)
  wall(l+wide,r,a,b)
  wall(r+small,edge,a,b)
 }
 wall(0,edge,mid,hi)
 wall(0,edge,top,12.648)
 courtLights(p,x,wide,hi,top,9.269,[pebble,shade,sun,pebble,shade],
  [1.664,1.671,2.611,1.658,1.706],true)
 courtLights(p,u,small,hi,top,9.269,[sun,sun],[1.672,1.663],true)
 courtLights(p,x,wide,low,mid,5.119,[slate,shade,pebble,shade,slate],
  [1.595,1.607,2.523,1.613,1.593],true)
 courtLights(p,u,small,low,mid,5.119,[shade,pebble],[1.608,1.604],true)
 simmonsBand(p,0,edge,7.231,.262,.088)
 box(p,edge/2,12.656,-.125,edge+.028,.056,.311,0x74695c)
 recordParcel(p,edge/2,-.149,edge,.31)
 // Patches in the brick over the left jamb. Match the broken
 // ends of the light courses in the view past the dark trunk.
 const old=seed
 seed=317254
 for(const [left,right,y,n,c] of [[.016,1.116,12.172,4,0xe7c7ae],
  [1.213,5.372,11.302,4,0xc89979],[6.809,8.412,11.324,3,0xaf7256]]){
  for(let i=0;i<n;i++){
   let a=left+.107*(i%2)-.086,b=right-range(-.062,.289)
   for(;a<b;a+=.213){
    const l=Math.max(.002,a),r=Math.min(b,a+.204)
    if(r-l>.034&&range(0,1)>.125)
     box(p,(l+r)*.5,y+.074*i,.002,r-l,.066,.007,range(0,1)<.65?c:0xbe8162)
   }
  }
 }
 seed=old
 // Lower sills are concealed by the slope from the west,
 // although both horizontal rails can be followed from GX3.
 // Take the roof just inside the two visible edges.
 box(p,4.914,12.407,-16.254,9.439,.224,32.332,0x786e64,'roof')
}
