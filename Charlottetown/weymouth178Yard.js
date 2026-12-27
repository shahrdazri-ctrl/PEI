// Street View source: Gravel drive and both signs (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=W2CLgKaMtSiojIuMzPCAVg&heading=352&pitch=-3&fov=41.56
// A diagonal gravel lane separates the red shingles from the white
// house. On the other side the drive is concrete with a dark wooden gate.
{
 const p=weymouth,save=seed
 seed=398867
 const lawn=(x,z)=>.127+.108*softstep(9.371,14.794,z)+.012*Math.sin(x*1.495+z)
 const track=x=>-170.315+(x-9.67)*.067
 gardenSurface(p,-171.337,-158.573,9.347,15.148,(x,z)=>{
  const w=1-softstep(1.024,1.177,Math.abs(x-track(z)))
  return [lawn(x,z)-.029*w,.052+.921*w,.141+.723*w]
 },.177)
 gardenSurface(p,-171.221,-168.645,15.147,24.588,(x,z)=>[.214,.981,.724],.209)
 for(let j=0;j<37;j++){
  const z=9.418+j*.408,x=track(Math.min(z,15.04))
  for(let k=0;k<28;k++){
   const u=x+range(-1.061,1.097),t=z+range(-.167,.205)
   const y=z<15.152?lawn(u,t)-.019:.221,w=range(.021,.064)
   face(p,[[u-w,y,t],[u,y+.009,t+w],[u+w,y,t+.021],[u-w*.388,y+.001,t-.016]],
    pick([0xa89b89,0x978c7d,0x716b5d,0x82776b,0x615548,0xd9c5ac]))
  }
 }
 pathSlope(p,-163.496,9.348,-163.533,11.951,.882,lawn,'cement',0xb4a9a0,4)
 const faceQ=group(-163.532,0,12.791,pi,p)
 for(let [x,z] of [[-1.82,-1.12],[-2.744,-1.43],[-4.388,-1.164],[1.411,.081],[2.319,-1.343],[3.774,-1.349],[4.469,-1.411]]){
  const cols=[0x667332,0x475924,0x807438,0x38512b,0x77452b]
  hostaClump(faceQ,x,.187,z,.552,.593,pick(cols),0x787940,22)
  gardenFringe(faceQ,[x-.426,z-.198],[x+.392,z+.194],.285,.517,240,cols,()=>.18)
 }
 for(let x of [-1.146,.994]){
  clippedShrub(faceQ,x,.228,.203,.781,.467,.762,0x566529,.781)
  gardenFringe(faceQ,[x-.311,.348],[x+.328,.317],.149,.318,135,[0x415527,0x6a7727,0xa49a54],()=>.221)
 }
 // A narrow white post on the right of the path carries a blue listing
 // board. The small contact details are indistinct in these views.
 const q=group(-166.582,.187,10.972,pi+.391,p)
 q.rotation.z=-.059
 box(q,0,.746,0,.094,1.492,.101,0xe4e6ea)
 box(q,0,.057,0,.116,.162,.121,0x37333b)
 box(q,-.211,1.374,0,.674,.085,.083,0xebebed)
 for(let x of [-.422,-.127])post(q,x,1.275,0,.008,.146,0x78766f)
 box(q,-.271,.879,0,.462,.708,.049,0xe6ebf2)
 for(let s of [-1,1])sign(q,-.271,.882,s*.029,.449,.689,'#192750',(g,t)=>{
  g.fillStyle='#e7e8e9';g.fillRect(0,0,.449,.19)
  g.fillStyle='#6d6f89'
  for(let i=0;i<3;i++)g.fillRect(.102,.054+.041*i,i===1?.251:.221,.011)
  g.fillStyle='#284775';g.beginPath();g.moveTo(.442,.251);g.lineTo(.042,.671);g.lineTo(.44,.683);g.fill()
  g.fillStyle='#cbb684';g.fillRect(.191,.254,.205,.011)
  g.fillStyle='#d4d9e7';g.fillRect(.087,.315,.313,.017)
  for(let j=0;j<3;j++)g.fillRect(.199,.389+.024*j,.214-j*.019,.009)
  g.fillStyle='#c17e42';g.beginPath();g.moveTo(.11,.684);g.lineTo(.228,.568);g.lineTo(.423,.678);g.fill()
 },s>0?0:pi)
 const plate=group(-168.38,2.108,7.556,pi+.403,p)
 box(plate,0,0,0,.353,.461,.017,0x827f74)
 sign(plate,0,0,.011,.339,.441,'#e5e0d3',(g,t)=>{
  g.strokeStyle='#27272d';g.lineWidth=.009
  g.beginPath();g.roundRect(.009,.008,.321,.426,.024);g.stroke()
  t('P',.169,.128,.166,.147,'#23262e')
  g.strokeStyle='#9c2927';g.lineWidth=.022
  g.beginPath();g.arc(.169,.113,.094,0,tau);g.stroke()
  g.beginPath();g.moveTo(.104,.046);g.lineTo(.241,.181);g.stroke()
  t('DRIVEWAY',.169,.268,.043,.245,'#242636')
  t('←',.184,.37,.081,.213,'#242636')
 })
 const drive=(x,z)=>.117+.071*softstep(9.379,17.737,z)
 for(let x of [-157.939,-156.688])pathSlope(p,x,9.386,x+.083,21.911,1.248,drive,'cement',0xc7baaf,7)
 const gate=group(-157.187,.145,21.714,pi,p)
 for(let j=-8;j<=8;j++)box(gate,j*.157,1.066,0,.15,2.129,.088,pick([0x6d4d37,0x674d37,0x62462f]),'wood')
 for(let s of [-1,1])box(gate,s*1.311,1.114,.022,.109,2.228,.128,0x463827)
 box(gate,.993,.929,.065,.208,.066,.043,0x2d2825)
 recordParcel(gate,0,0,2.659,.156,false,2)
 ribbon(p,-159.525,7.831,-159.535,6.525,.081,0xe4ba68,'plain',.044)
 ribbon(p,-159.518,6.538,-158.908,6.538,.076,0xe0b966,'plain',.044)
 seed=save
}
