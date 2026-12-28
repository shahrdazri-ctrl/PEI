// Street View source: The balcony above the garage (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=3&pitch=5&fov=43.35
// This dormer extends beyond the main wall, with its door above
// the paired hinged garage doors. Work in the west elevation, looking east.
const terrace=group(-5.818,0,-6.534,-pi/2,q)
function shopLattice(owner,start,end,y,height,z,colour,step=.168){
 // Clip both sets of boards against the four edges of a panel.
 // The gaps are open, including between the rail and the dish.
 const count=Math.ceil((end-start+height)/step)
 const interval=(end-start+height)/count
 for(let i=1;i<count;i++){
  const d=start-height+i*interval
  const a=Math.max(start,d),b=Math.min(end,d+height)
  if(b-a<.022)continue
  for(let s of [-1,1]){
   const dy=(a+b)/2-d
   box(owner,(a+b)/2,y+(s>0?dy:height-dy),z+s*.006,
    Math.SQRT2*(b-a),.038,.014,colour).rotation.z=s*pi/4
  }
 }
}
{
 const w=1.264
 box(terrace,0,4.938,-1.623,2*w,2.597,3.246,siding,'side')
 triangle(terrace,0,.001,w,6.204,1.122,siding,4)
 for(let s of [-1,1]){
  box(terrace,s*(w-.024),4.981,.019,.101,2.634,.108,white)
  if(s>0)shopSlope(terrace,0,1.502,7.421,6.264,.327,-3.392,1)
  else shopSlope(terrace,-1.502,0,6.264,7.421,.327,-3.392,1)
  box(terrace,s*1.403,6.159,-.599,.211,.174,1.829,snow)
  box(terrace,s*1.398,6.136,-1.761,.198,.149,.503,0x9e7953,'wood')
  // The lower rake continues over siding to the shed roof.
  if(s===1){
   face(terrace,[[1.192,3.535,0],[4.291,3.181,0],[1.192,6.2,0]],siding,'side')
   shopSlope(terrace,1.256,4.369,6.219,3.113,.118,-1.707,1)
   box(terrace,2.527,3.131,-.811,2.603,.442,1.6,siding,'side')
  }
 }
 box(terrace,0,7.397,-1.466,.108,.058,3.586,slate,'roof')
 const door=group(-.049,3.695,.023,0,terrace)
 box(door,0,1.183,.008,1.041,2.371,.068,iron)
 box(door,0,1.17,.044,.902,2.293,.039,0xe1e1d8)
 for(let s of [-1,1]){
  box(door,s*.48,1.187,.061,.086,2.394,.094,pearl)
  box(door,s*.311,1.824,.094,.056,.899,.083,white)
  box(door,0,1.818+s*.419,.106,.622,.061,.068,white)
  box(door,0,1.824+s*.19,.081,.573,.397,.019,s<0?0x161a1f:0x607784,'glass')
 }
 box(door,0,1.822,.101,.609,.054,.059,snow)
 box(door,0,2.344,.097,1.09,.077,.131,snow)
 box(door,0,.014,.102,.997,.087,.162,slate)
 box(door,0,2.451,.193,1.301,.057,.469,iron).rotation.x=.108
 box(door,0,2.538,.388,1.35,.187,.104,pearl)
 box(door,0,2.604,.202,1.372,.067,.526,gutter).rotation.x=.112
 for(let s of [-1,1])beam(door,[s*.488,2.122,.052],[s*.488,2.398,.344],.022,iron)
 post(door,.337,.959,.131,.044,.104,brass).rotation.x=pi/2
 // Glazing visible past the privacy screen on the west return.
 const glassEnd=group(west-.044,0,0,-pi/2,q)
 hashemSash(glassEnd,-10.502,4.827,1.198,1.239,5)
 // Oval satellite dish, central swivel, receiver arm and slack coax.
 const dish=group(1.053,5.64,.387,.236,terrace)
 dish.rotation.x=-.085
 part(dish,new T.SphereGeometry(1,22,12),0,0,0,.377,.456,.044,0x354155)
 part(dish,new T.SphereGeometry(1,18,10),0,0,-.024,.311,.362,.052,0x272f3b)
 post(dish,0,0,-.113,.086,.166,iron).rotation.x=pi*.5
 beam(terrace,[1.121,5.108,.057],[1.127,5.219,.233],.021,iron)
 beam(terrace,[1.127,5.219,.233],[1.096,5.65,.284],.023,iron)
 beam(dish,[0,-.156,-.089],[.006,-.459,.067],.018,iron)
 beam(dish,[.006,-.459,.067],[.007,-.354,.432],.018,iron)
 beam(dish,[.004,-.337,.411],[.004,-.367,.471],.045,slate)
 post(dish,.004,-.336,.417,.049,.021,pearl).rotation.x=1.103
 const coax=[[1.127,5.389,.263],[1.096,5.132,.263],[1.047,5.059,.184],[.884,5.092,.091],[.77,5.248,.061],[.687,5.617,.062]]
 for(let i=1;i<coax.length;i++)beam(terrace,coax[i-1],coax[i],.008,soot)
 // INCLUDE hashemBalcony
}
