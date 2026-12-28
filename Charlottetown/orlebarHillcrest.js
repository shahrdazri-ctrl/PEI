// Street View source: Orlebar at Hillcrest (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=f5rV4ms3NjtXkUZnHfYJBg&heading=184&pitch=-8&fov=100
// Orlebar shoulders from the Hillcrest stop to the apartment stairs.
// The double at Hillcrest is directly opposite the mouth of the T.
// The other driveway passes the timber wall to the table and chairs.
{
 const save=seed
 seed=220394
 const pads=[[-63.016,-55.797,592.291,600.178,0xa49b97],
  [-46.76,-42.269,591.978,598.869,0x968989],[-41.313,-37.084,591.995,598.413,0xafa09c],
  [-29.566,-21.653,591.849,598.133,0x978d86],[-19.76,-15.699,577.274,585.371,0x998e82],
  [-10.014,-.476,592.105,602.561,0x99836f]]
 for(let [l,r,a,b,c] of pads)apronLot(root,l,r,a,b,c,'lot',.0379)
 // The gravel lot widens toward Gerald. Raised concrete remains
 // visible across the mouth, with a narrow asphalt strip beneath it.
 apronLot(root,-1.043,.669,593.434,602.51,0x978b80,'road',.0386)
 apronLot(root,-8.44,-5.054,591.52,592.12,0x967e62,'lot',.0366)
 for(let j=0;j<3;j++){
  box(root,-29.827,.073+j*.143,595.083,.277,.132,6.071,0x836b58,'wood')
  box(root,-30.911,.073+j*.143,592.132,2.151,.132,.223,0x826950,'wood')
 }
 recordParcel(root,-29.827,595.083,.277,6.071,false)
 recordParcel(root,-30.911,592.132,2.151,.223,false)
 // Positions of the pair opposite Hillcrest follow the older
 // photograph looking directly down the avenue.
 park(root,-60.994,596.696,.024,0x33383c)
 park(root,-57.472,596.626,-.028,0x8d3332)
 park(root,-23.994,594.844,pi-.066,0xb82d27,1)
 park(root,-26.61,595.159,pi+.083,0x253e6c,3)
 park(root,-6.526,594.099,pi*.5-.072,0x882325,0)
 park(root,-6.092,599.384,pi*.5+.081,0xb33929,1)
 // Repeated sightlines to the poles and the height of the lamp arm
 // give the sag between the existing Gerald and Hillcrest poles.
 powerRun(root,[[-52.2,585.628,9.93,null],[-22.292,585.086,9.5,false],
  [6.406,584.077,10.884,null]],[6.036,6.569,9.891],.489,1)
 limitBoard(root,-52.043,2.691,585.67,pi/2-.059,40)
 grove(root,[[-27.395,582.345,11.06,3.496,0x5c6c30],[-23.829,582.472,8.42,2.611,0x506328],
  [-20.144,581.336,9.284,2.725,0x3e5c2d],[-38.474,595.419,4.79,2.28,0x632f26]])
 for(let x=-54.672;x< -49.66;x+=.453){
  plant(root,x,593.069,.553,.614,0x536332)
  gardenFringe(root,[x,592.882],[x+.44,592.886],.196,.346,52,[0x737633,0x74733d,0x536127])
 }
 for(let x of [-53.008,-51.141])for(let j=0;j<29;j++){
  let a=r()*2*pi,s=range(.097,.429)
  beam(root,[x,.151,593.29],[x+Math.cos(a)*s,range(.699,1.356),593.29+Math.sin(a)*s],.026,0xc1aa6b)
 }
 seed=save
}
