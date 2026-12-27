// Street View source: Carved wood trim (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=loJWXHmUMTqxu1k7jGX70Q&heading=55&pitch=6&fov=78.73
// Blue-grey Victorian behind the trees. The side return has two bands
// of glass. The whole gable above the paired sash is vertically boarded.
{
 const q=group(-283.497,0,20.91,pi,p)
 const blue=0x8eabb2,olive=0x6d8276,cream=0xe5d8b8,bark=0x39373a,depth=13.018
 walls(q,6.107,depth,6.41,blue,.543)
 gable(q,6.187,depth,6.371,3.819,cream,olive)
 for(let j=-12;j<=12;j++){
  const x=.236*j,y=9.989-Math.abs(x)*1.197
  box(q,x,(6.405+y)*.5,.086,.071,y-6.404,.092,0xd3bc99,'wood')
 }
 for(let s of [-1,1]){
  beam(q,[3.091*s,6.349,.354],[0,10.196,.361],.121,cream)
  drain(q,s*3.061,6.548)
 }
 pane(q,-.331,7.456,.208,.948,1.617,2,cream)
 pane(q,-.391,5.268,.121,1.113,1.751,2,cream)
 box(q,0,6.26,.127,6.283,.19,.206,cream)
 for(let s of [-1,1])for(let i=0;i<7;i++){
  let u=s*(1.053+i*.282)
  box(q,u,6.126,.156,.052,.291,.111,cream)
  post(q,u,5.989,.191,.081,.088,cream).rotation.x=pi*.5
 }
 let bay=group(-.412,0,.914,0,q)
 walls(bay,2.388,1.122,3.832,blue,.514)
 hip(bay,2.328,1.001,3.817,.666,olive)
 pane(bay,-.046,2.291,.072,1.736,2.326,2,cream)
 for(let k of [-1,1])pane(group(k*1.202,0,-.471,k*pi*.5,bay),0,2.367,.071,.464,2.046,1,cream)
 box(bay,0,1.125,.229,2.011,.239,.337,0x756c65,'wood')
 floweringBorder(bay,[[-.881,.213],[-.053,.296],[.836,.204]],1.217,.329,0x365a34,[0xf9dccd,0xdb96be,0x9d547d])
 const porch=group(2.823,0,.074,0,q)
 box(porch,.374,3.297,-2.479,3.142,5.565,5.091,blue,'side')
 box(porch,.361,3.671,-2.519,3.192,.141,5.248,cream)
 gable(porch,3.397,5.416,6.096,.648,blue,olive)
 pane(porch,.146,5.033,.188,1.267,1.489,2,cream)
 door(porch,.027,.674,.18,bark,true)
 pane(porch,.032,2.983,.215,.871,.268,1,cream)
 for(let k of [-1,1])pane(porch,k*.828,1.917,.184,.55,1.978,1,cream)
 const glazed=group(1.949,0,-2.384,pi*.5,porch)
 pane(glazed,0,2.024,.073,4.28,2.035,6,cream)
 pane(glazed,0,5.065,.045,4.077,1.458,5,cream)
 drain(porch,1.883,6.113)
 const shelter=group(0,0,1.216,0,porch)
 gable(shelter,2.446,1.267,3.419,.804,cream,olive)
 box(shelter,0,3.364,-.451,2.463,.159,1.708,0xadae9a)
 for(let k of [-1,1])box(shelter,k*.902,1.938,.141,.159,2.982,.163,cream)
 box(porch,0,.454,.907,2.238,.405,1.577,0x66675f,'wood')
 steps(porch,.033,1.687,.572,1.446,3,.271,iron,0x837970)
 for(let k of [-1,1]){
  post(porch,.887*k,.891,1.463,.222,.469,0x353236)
  floweringBorder(porch,[[k*.912,1.376],[k*.854,1.588]],1.122,.313,0x427432,[0xc64a4e,0xe69586])
 }
 post(porch,-1.312,2.071,.219,.205,.049,0xab804e).rotation.x=pi*.5
 post(porch,-1.312,2.071,.256,.181,.044,0x3f2f29).rotation.x=pi*.5
 starMedallion(porch,-1.312,2.121,.297,.067,0xe1c77f)
 const rear=group(4.486,0,-5.256,0,q)
 walls(rear,3.957,7.792,6.472,blue,.526)
 gable(group(-1.982,0,-3.997,-pi*.5,rear),7.988,4.491,6.433,2.053,blue,0x51625f)
 chimneypot(rear,.166,8.989,-4.524,.414,1.372)
 const end=group(1.973,0,-3.88,pi*.5,rear)
 pane(end,.015,5.255,.068,.888,1.364)
 door(end,.513,.655,.076,bark)
 borderPath(p,-286.373,12.904,-286.287,18.531,.94,0xbba587)
 gardenFringe(p,[-281.367,15.686],[-285.53,14.921],1.181,.328,763,[0x476629,0x4f7424,0x7a9643])
 for(let [x,z,w,h,c] of [[-280.899,14.537,1.876,1.054,0x546922],[-284.116,13.928,1.652,1.439,0x638626],[-288.238,14.582,1.247,1.146,0x517634],[-279.482,14.687,1.538,3.588,0x52692b]])plant(p,x,z,w,h,c)
 onSite(p,-282.731,13.484,(u,s)=>tree(u,s,16.389,5.173,0x587535,29,1.359,.688))
 onSite(p,-289.124,14.684,(u,s)=>tree(u,s,8.336,2.654,0x976531,22,.72,.981))
 onSite(p,-295.177,15.985,(u,s)=>tree(u,s,14.582,4.982,0x5c6c31,36,1.317,.667))
 park(p,-292.636,18.733,.059,0xeff0eb,2)
 park(p,-292.83,24.375,.091,0x1f2630,6)
 apronLot(p,-295.162,-289.826,11.519,28.874,0x978879,'lot')
 cruiser(p,-289.575,19.78,1.793,0x172129)
 privacyPanels(p,-296.36,30.473,.032,5.9,1.713,0x9c8b7d)
}
