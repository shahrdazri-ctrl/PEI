// Street View source: Two chimneys on Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=154&pitch=22&fov=71.87
// Compare both brick caps against the ridge from the three photos
// looking up. The trim turns the corner beneath the pressed steel.
{
 const y=11.041,eave=6.328,slope=y-eave,r=d*.5+.329,l=Math.hypot(r,slope)
 for(let s of [-1,1]){
  const panel=group(0,(y+eave)*.5,-d*.5+s*r*.5,0,q)
  panel.rotation.x=s*Math.atan2(slope,r)
  box(panel,0,0,0,10.517,.101,l+.028,0x62758c)
  // Narrow raised folds run from the ridge down to the gutter.
  for(let j=-23;j<=23;j++){
   const x=j*.224
   box(panel,x,.062,0,.021,.034,l+.047,0x8b9eac)
   if(j%3===0)box(panel,x+.024,.061,0,.029,.024,l+.031,0x415365)
  }
  for(let t of [-1,1]){
   box(panel,t*5.172,-.067,0,.176,.157,l+.09,mist)
   box(panel,t*5.239,-.013,0,.059,.073,l+.151,trim)
  }
  const lip=group(0,eave,-d*.5+s*r,s>0?0:pi,q)
  box(lip,0,-.153,-.175,10.429,.086,.396,chalk)
  box(lip,0,-.128,-.023,10.538,.133,.111,mist)
  box(lip,0,-.043,.058,10.621,.081,.139,trim)
  box(lip,0,.004,.132,10.629,.055,.024,0xf3f4ed)
  box(lip,0,-.24,-.289,w+.065,.108,.116,chalk)
 }
 box(q,0,y+.031,-d*.5,10.651,.084,.173,0x596b83)
 for(let [x,top] of [[-2.063,12.164],[1.996,12.132]]){
  const chimney=group(x,top,-4.237,0,q)
  box(chimney,0,-.827,0,.461,1.645,.484,0xa0634f,'redBlock')
  for(let [y,width,color] of [[-.33,.517,0x844631],[-.236,.574,0xa35f47],[-.154,.619,0x934636],[-.059,.562,0x774332]]){
   box(chimney,0,y,0,width,.103,width+.014,color,'redBlock')
  }
  box(chimney,0,-.007,0,.618,.064,.622,0x857d76,'cement')
  box(chimney,0,.029,0,.34,.017,.379,0x231b1b)
  for(let side of [-1,1]){
   const skirt=group(0,-1.324,side*.259,0,chimney)
   skirt.rotation.x=side*.796
   box(skirt,0,.046,0,.665,.082,.807,0x414b5d)
   box(chimney,0,-1.217,.261*side,.544,.252,.057,0x515d6d)
  }
 }
}
