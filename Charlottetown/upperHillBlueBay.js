// Street View source: Upper Hill • side garden (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ePjkYHdbTBHFDI7zwX7wGQ&heading=65&pitch=0&fov=100
// Narrow blue gabled front and white hipped bay on the east. The long
// side facing the parking court has a small stair-step at the eaves.
{
 const q=frontage(p,-186.031,14.111,4.947,12.537,5.956,2.981,0x85a6c3,false,0x6b4340,.449)
 const ice=0x8cacc7,cream=0xece8dc
 box(q,0,5.966,.04,5.093,.137,.17,cream)
 box(q,0,3.155,.048,5.062,.113,.139,cream)
 for(let x of [-.356,.356])pane(q,x,5.134,.062,.543,1.459)
 pane(q,0,7.199,.049,.613,.977)
 for(let j of [-1,1])drain(q,2.369*j,5.857)
 const faceLine=[[-1.241,.034],[-.765,.782],[.657,.782],[1.239,.034]]
 for(let j=1;j<4;j++){
  let [a,h]=faceLine[j-1],[b,k]=faceLine[j]
  let edge=group((a+b)/2,0,(h+k)/2,Math.atan2(h-k,b-a),q),u=Math.hypot(b-a,h-k)
  box(edge,0,1.975,0,u,2.678,.18,ice,'side')
  box(edge,0,.346,0,u,.692,.174,0x7b695d,'cement')
  box(edge,-u*.5,1.934,.087,.139,2.808,.124,cream)
  pane(edge,0,1.934,.147,u-.308,1.527,j===2?2:1)
  box(edge,0,3.127,.098,u+.159,.141,.174,white)
 }
 const cap=group(0,0,.918,0,q)
 hip(cap,2.576,1.091,3.332,.792,0x723a35)
 const side=group(-2.479,0,-6.218,-pi*.5,q)
 box(side,0,3.166,0,12.349,.095,.129,white)
 for(let [x,y,w,h] of [[4.114,4.997,.823,1.491],[2.797,1.984,.885,1.227],[-3.767,5.041,.741,1.336],[-3.724,2.123,.72,1.452]])pane(side,x,y,.049,w,h)
 meterRail(side,4.878,1.373,1,5.641)
 chimney(q,.227,7.81,-4.83,2.942)
 const wing=group(3.991,0,-.78,0,q)
 walls(wing,3.263,10.716,3.553,cream,.292)
 hip(wing,3.282,10.72,3.683,1.639,0x734c3c)
 pane(wing,.91,1.924,.05,.911,1.81,2)
 entryGlass(wing,-.552,.365,.037,white,glass)
 lightFixture(wing,-1.326,2.507,.052)
 steps(wing,-.592,.124,.346,1.377,2,.293,null)
 borderPath(p,-189.361,14.313,-189.737,9.529,.898)
 for(let j=0;j<5;j++){
  let x=j*.816-1.664,z=range(1.057,1.565)
  plant(q,x,z,range(.513,.666),range(.463,1.28),0x55712a)
  floweringBorder(q,[[x-.277,z+.391],[x+.288,z+.444]],.699,.244,0x506725,[0xd96945,0xa93b34,0xc7b437])
 }
 gardenPickets(p,-181.238,10.468,-181.238,21.771,1.072,0xd9d4c4,.145)
 for(let x of [-181.467,-182.07])plant(p,x,13.481,1.893,3.833,0x365429)
 onSite(p,-190.772,12.147,(x,s)=>tree(x,s,12.231,5.008,0x46612a,23,1.081,.357))
 gardenFringe(p,[-192.04,12.224],[-193.322,14.796],.687,.467,244,[0x436321,0x5f6f27,0x779334])
 const garage=group(-197.341,0,18.345,pi,p)
 walls(garage,6.758,7.784,3.213,ice)
 hip(garage,6.895,7.832,3.354,1.528,0x6a453f)
 for(let u of [-1.583,1.583]){
  serviceBay(garage,u,.119,.039,2.624,2.198,0xe1dcd4,0)
  for(let k of [-1,1])face(garage,[[u+k*1.342,2.324,.148],[u+k*.978,2.324,.147],[u+k*1.342,1.941,.147]],cream)
 }
 apronLot(p,-200.707,-194.212,8.411,18.353,0xc1af97,'road')
 gardenPickets(p,-194.19,17.815,-191.841,17.809,1.567,cream,.133)
 for(let u of [-192.783,-193.392])fountainGrass(p,u,15.009,1.132,1.195,undefined,148)
}
