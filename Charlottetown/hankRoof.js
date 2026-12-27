// Street View source: Timber house (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gBK0BEUxLNmcpeeZ_CJH7A&heading=302&pitch=0&fov=100
// The roof and rearmost windows appear through the narrow gap
// on Maloney. The building is the twin gable block on Pond. Both
// elevations now share one footprint and a single ridge.
{
 const keep=seed
 seed=24179
 const rear=group(0,0,front-depth,pi,p)
 const weather=0x837565
 for(let [x,cy,w,h,n] of [[2.634,4.957,.774,1.483,1],[2.83,1.882,.832,1.461,1],[6.177,1.714,.858,.979,2],[.208,4.991,.716,1.391,1]])pane(rear,x,cy,.024,w,h,n)
 for(let x of [1.532,3.521,5.448])pane(rear,x,.333,.031,.943,.361,2)
 box(rear,-mid,6.242,.119,width+.291,.098,.132,trim)
 for(let x of [-12.671,7.433])drain(rear,x,6.324)
 // Two inset roof windows and the small shed dormer.
 for(let x of [4.819,6.023]){
  const skylight=group(x,8.11,-2.793,0,rear)
  skylight.rotation.x=-1.052
  box(skylight,0,0,0,.681,1.255,.148,0x6b635d)
  box(skylight,0,0,.083,.601,1.153,.071,0xdaa97f)
  box(skylight,0,0,.121,.557,1.119,.066,0xb4c1c3,'glass')
 }
 chimney(p,-3.885,9.513,-8.247,2.108)
 box(p,-3.885,9.016,-8.247,.606,.309,.568,0x878585)
 post(p,-4.526,9.727,-7.046,.046,.752,0x949699)
 const dormer=group(1.984,7.608,-1.725,0,rear)
 box(dormer,0,.324,-.31,1.772,1.251,.682,wall,'side')
 pane(dormer,0,.307,.061,1.45,.896,2)
 for(let s of [-1,1]){
  const x=.864*s
  face(dormer,[[x,-.521,.02],[x,.96,.02],[x,1.293,-2.71]],wall,'side')
  box(dormer,x,.42,.073,.094,1.067,.113,trim)
 }
 box(dormer,0,1.141,-1.271,2.043,.127,3.015,shingle,'roof').rotation.x=.139
 box(dormer,0,.932,.238,2.078,.168,.119,trim)
 // Roof access at the other end. Landings are only visible in
 // oblique Maloney frames between the apartments and the shrub.
 for(let [x,z,w] of [[-3.774,1.379,3.149],[-7.317,.737,3.946]]){
  const tower=group(x,0,z,0,rear)
  walls(tower,w,4.632,8.946,wall,.241)
  box(tower,0,8.998,-2.278,w+.479,.151,5.101,shingle,'roof')
  box(tower,0,8.941,.264,w+.445,.186,.111,trim)
  for(let cy of [2.02,4.853,7.824])pane(tower,0,cy,.043,.825,1.013)
 }
 const stairs=group(-3.959,0,1.445,0,rear)
 for(let i=0;i<3;i++){
  const h=.415+i*3.158,side=i%2?1:-1,x=side*1.596
  box(stairs,x,h,.869,2.279,.183,1.831,weather,'wood')
  for(let s of [-1,1])box(stairs,x+s*1.062,(h+1.101)*.5,1.724,.126,h+1.197,.142,weather,'wood')
  for(let j=0;j<=13;j++)box(stairs,x-.991+j*.152,h+.632,1.737,.056,1.146,.073,0x8d847a,'wood')
  box(stairs,x,h+1.196,1.735,2.244,.115,.146,weather,'wood')
  if(i===2)continue
  const z=.512+.791*i
  for(let j=0;j<16;j++){
   const u=(j+.5)/16,xx=x*(1-2*u),cy=h+3.158*u
   box(stairs,xx,cy,z,.247,.082,.842,weather,'wood')
   box(stairs,xx,cy+.624,z+.389,.062,1.143,.066,0x8e8374,'wood')
  }
  const angle=-side*Math.atan2(3.158,3.192)
  for(let y of [-.069,1.187])box(stairs,0,h+1.579+y,z+.423,4.586,.123,.122,weather,'wood').rotation.z=angle
 }
 // Left gable beyond the stairs of the low wing.
 for(let [x,cy,w,h,n] of [[-2.006,4.924,1.391,1.464,2],[2.734,4.886,.833,1.458,1],[0,7.844,.682,1.196,1],[-4.451,2.004,.809,1.444,1]])pane(reverse,x,cy,.026,w,h,n)
 box(reverse,0,8.973,.058,.372,.351,.078,0x8a775d)
 for(let i=0;i<6;i++)box(reverse,0,8.82+i*.057,.117,.361,.021,.045,0xb0a082)
 const small=group(-1.976,0,1.04,0,reverse)
 walls(small,3.173,1.072,3.589,wall,.292)
 hip(small,3.173,1.072,3.631,.741,shingle)
 pane(small,0,2.181,.031,1.587,1.563,2)
 seed=keep
}
