// Street View source: White pipe by the upper landing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=KHkcyXrh7MCkHBucfpLAzg&heading=198&pitch=6&fov=26.07
// The door faces the lane under a shallow cap. Its right edge and
// most of the outer end of the landing are hidden by the next house.
{
 const door=group(291.106,3.887,98.073,pi,euston)
 const glass=0x27333d,rail=0xc7c5ba,base=0xb1b4ac
 box(door,0,1.044,-.078,1.065,2.131,.199,slate)
 box(door,0,1.028,.026,.93,2.056,.049,iron)
 for(let s of [-1,1]){
  box(door,s*.475,1.055,.047,.076,2.122,.123,rail)
  box(door,s*.431,1.039,.068,.029,2.036,.053,pearl)
 }
 box(door,0,2.085,.061,.976,.08,.094,white)
 box(door,0,2.032,.064,.847,.069,.061,base)
 box(door,0,.347,.058,.848,.628,.073,base)
 box(door,0,.339,.098,.736,.537,.023,0x999f9a)
 box(door,0,.646,.096,.846,.062,.028,rail)
 box(door,0,.042,.07,.914,.053,.097,aluminium)
 box(door,0,1.342,.061,.844,1.339,.036,glass,'glass')
 for(let s of [-1,1]){
  box(door,s*.151,1.744,.086,.023,.502,.017,0xa7aea9)
 }
 box(door,0,1.508,.083,.833,.033,.029,0xcac9c3)
 box(door,-.383,.959,.112,.051,.176,.064,iron)
 post(door,-.378,.98,.145,.032,.062,brass).rotation.x=pi*.5
 // Return the pipe down the jamb and across to the top rail.
 function drain(a,b){
  entranceBoard(euston,a,b,.077,.058,0xe4e7e1,'plain')
 }
 drain([292.501,5.931,98.214],[291.774,5.081,98.116])
 drain([291.774,5.098,98.116],[291.746,4.74,98.116])
 drain([291.749,4.755,98.116],[291.644,4.739,98.115])
 for(let a of [[292.48,5.903,98.191],[291.759,5.064,98.117]]){
  box(euston,...a,.087,.063,.131,gutter)
 }
 const cap=group(0,2.433,.249,0,door)
 cap.rotation.x=.123
 box(cap,0,0,0,1.612,.073,.787,tile,'roof')
 box(cap,0,-.082,0,1.586,.106,.778,pearl)
 box(cap,0,-.146,.318,1.568,.05,.081,0x8d8c86)
 for(let s of [-1,1]){
  box(cap,s*.79,-.049,0,.031,.164,.797,white)
  box(door,s*.676,2.156,.023,.057,.391,.078,0x828077)
  entranceBoard(door,[s*.676,2.014,.053],[s*.676,2.231,.486],.062,.068,0x989487)
 }
}
