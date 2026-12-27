// Street View source: Gerald corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=bBNV6Hw-sRc927KXLIYbCQ&heading=245&pitch=5&fov=95.23
// East of Upper Prince, the lane narrows again. A single sidewalk passes
// the rail fence and bends outward to the stop line on Walthen Drive.
const geraldEast=group(32.404,0,400.23,-pi/2-.004)
{
 const p=geraldEast,save=seed
 seed=215749
 roadRun(p,2.412,64.573,-2.57,2.719,0xc1b9b0,[true,false],.0331)
 drivewayPath(p,4.843,64.761,2.727,1.395,[[24.421,31.815],[44.14,49.831]])
 for(let j=0;j<5;j++){
  const x=64.528+j*.682,u=x+.683
  const edge=t=>2.739+(t-64.531)**2*.156
  face(p,[[x,.0334,-2.56-(edge(x)-2.739)],[x,.0334,edge(x)],[u,.0334,edge(u)],[u,.0334,-2.56-(edge(u)-2.739)]],0xc3b9ad,'road')
  face(p,[[x,.1,edge(x)],[x,.117,edge(x)+1.391],[u,.119,edge(u)+1.391],[u,.101,edge(u)]],0xe1d2bf,'cement')
 }
 for(let i=0;i<18;i++){
  let chain=[[range(5.91,60.612),range(-2.582,2.553)]]
  for(let j=0;j<14;j++)chain.push([chain.at(-1)[0]+range(-.326,.904),chain.at(-1)[1]+range(-.33,.37)])
  pavedPath(p,chain,.022,0x655a50,'plain',.045)
 }
 for(let x of [66.593,68.067])patch(p,x,.161,.134,9.484,0xe8e6d9,'plain',.052)
 patch(p,64.372,1.53,.448,2.952,0xeceadd,'plain',.048)
 patch(p,5.154,-1.298,.174,2.762,0xb1aea4,'plain',.049)
 cornerStop(p,65.851,5.217,-pi*.5)
 signPost(p,65.843,5.218,-pi*.5,'GERALD','WALTHEN')
 powerRun(p,[[4.434,-2.94,10.64,null],[36.383,-4.201,9.671,true],[66.544,-4.126,10.727]],[6.242,8.974],.483)
 cornerStop(p,4.662,-2.779,pi*.5)
 let way=group(4.704,0,-2.779,pi/2,p)
 box(way,0,1.481,.043,.394,.327,.051,0xe7e2d9)
 decal(way,0,1.484,.084,.382,.312,'4 WAY','#eee8d9','#903429')
 // INCLUDE peaceHouse
 // INCLUDE shinglePair
 // INCLUDE geBacks
 // INCLUDE geGreen
 seed=save
}
