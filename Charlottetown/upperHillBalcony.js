// Street View source: Upper Hill • red trim balcony (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=6B1H-3yqFjO8fx1GPBBQgg&heading=65&pitch=0&fov=100
// The next pair sit much further back from the street. The upper porch
// on the first stands in front of a narrow gable; the three-light windows
// are boarded around in oxblood.
{
 const q=group(-161.325,0,19.31,pi,p),wine=0x6b302f,cloud=0xa8a6a3
 walls(q,9.139,12.117,6.677,cloud,.416)
 gable(group(-4.571,0,-6.061,-pi*.5,q),12.117,9.142,6.677,3.323,cloud,0x565355)
 const block=group(-2.155,0,1.203,0,q)
 walls(block,4.911,4.464,6.732,cloud,.344)
 box(block,0,6.849,-2.257,5.315,.188,4.934,0x504c4a,'roof')
 for(let y of [2.013,5.569]){
  for(let j=-1;j<=1;j++){
   let u=-.627+j*.735
   pane(block,u,y,.038,.571,1.756,1,wine)
   box(block,u,y+.701,.162,.573,.041,.041,wine)
  }
  box(block,-.615,y+1.016,.084,2.447,.122,.176,wine)
  box(block,-.615,y-.953,.1,2.461,.135,.158,wine)
  for(let k of [-1,1])box(block,-.61+1.126*k,y,.067,.143,1.934,.128,wine)
 }
 pane(block,1.308,2.749,.022,.994,.475,1,wine)
 meterRail(block,1.161,1.841,6,6.441)
 drain(block,2.433,6.692)
 const balcony=group(2.046,0,.148,0,q)
 gable(balcony,5.292,7.123,5.078,2.596,cloud,wine)
 for(let side of [-1,1])box(balcony,side*2.453,4.856,.074,.192,.516,.147,cloud)
 for(let u of [-.614,.615])pane(balcony,u,4.871,.052,.978,2.008,1,wine)
 for(let u of [-.295,.431])pane(balcony,u,1.949,.068,.614,1.733,1,wine)
 entryGlass(balcony,-1.625,.369,.055,0xb19d8a,0x686058)
 box(balcony,0,3.396,.887,5.063,.468,1.986,white)
 box(balcony,0,3.763,.879,5.358,.169,2.263,0x4f4541,'roof')
 box(balcony,0,3.614,1.957,5.348,.131,.196,wine)
 box(balcony,0,.253,.886,5.038,.322,1.948,0x5f5851,'wood')
 for(let s of [-1,1]){
  box(balcony,s*2.302,1.769,1.637,.167,2.996,.18,wine,'wood')
  beam(balcony,[s*2.313,2.558,1.643],[s*1.898,3.188,1.634],.052,wine)
  apartmentRail(balcony,s*2.268,3.829,.973,1.725,pi*.5,0x987858)
 }
 apartmentRail(balcony,0,3.831,1.817,4.548,0,0x90745d)
 for(let k=0;k<3;k++)planter(balcony,.626+.592*k,1.463,.488,.427,0x734328)
 box(balcony,.147,3.783,1.914,4.793,.085,.097,wine)
 for(let a of [-1.029,1.193,2.193]){
  box(balcony,a,1.791,1.703,.094,2.933,.086,wine)
  for(let s of [-1,1])beam(balcony,[a,2.871,1.704],[a+s*.264,3.194,1.701],.038,wine)
 }
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)box(balcony,-1.361+i*.183,1.819+j*.156,.078,.173,.141,.094,0xbdb2a0)
 trailBike(balcony,.607,.941,.11,0x57272c,.429,.14)
 steps(balcony,-1.545,1.976,.437,1.096,3,.283,null)
 chimney(q,.75,8.693,-3.947,2.896)
 const wing=group(-6.057,0,-3.581,0,q)
 walls(wing,3.186,6.361,4.588,cloud,.242)
 hip(wing,3.242,6.421,4.733,1.426,0x444749)
 for(let u of [-.609,.617])pane(wing,u,2.238,.036,.475,1.287,1,wine)
 pane(group(-1.601,0,-2.886,-pi*.5,wing),.596,2.318,.036,.756,1.491,1,wine)
 borderPath(p,-163.112,9.104,-161.848,16.497,.931)
 apronLot(p,-167.817,-164.074,8.019,15.449,0xc89465,'lot')
 apronLot(p,-180.551,-167.844,8.121,16.878,0x9c928c,'road')
 park(p,-171.431,14.018,.133,0xe6e6e5,1)
 post(p,-164.058,.546,9.414,.076,1.078,0xdddbd2)
 for(let u of [-172.543,-176.453,-167.84]){
  post(p,u,.576,16.712,.084,1.149,0xd4d2c3)
  post(p,u,1.113,16.712,.115,.052,0xb7b3a5)
 }
 // Six refuse carts in the low timber corral shared by the flats.
 for(let j=0;j<6;j++)container(p,-161.318+.786*j,10.501,j===3||j===0?0x2e3131:0x536538)
 const enclosure=group(-161.892,0,9.671,0,p)
 for(let u of [0,5.092])gardenPickets(enclosure,u,0,u,1.574,1.168,0x998674,.159)
 gardenPickets(enclosure,0,1.545,5.125,1.545,1.115,0x97866a,.147)
 shade(enclosure,2.499,.847,7.537,2.876)
 for(let u of [-153.84,-156.417]){
  plant(p,u,13.751,1.211,5.377,0x719943)
  plant(p,u,13.751,.596,.648,0x6e7a22)
 }
 for(let j=0;j<3;j++)plant(p,-157.49-j*.832,17.147,.622,.782,0x405a2e)
 grove(p,[[-168.742,23.167,13.893,4.053,0x4b5827],[-168.012,27.446,8.615,3.29,0x445328],[-177.851,22.181,7.748,2.272,0x3c622f]])
 // INCLUDE upperHillMotorbike
}
