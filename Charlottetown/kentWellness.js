// Street View source: Holland College wellness centre (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=a6ChVf4apMu3K73PCUOfLA&heading=320&pitch=7&fov=92.21
// Two projecting window bays flank the entrance. The side returns and
// short sashes show from the driveway and in the view from 271 Kent.
{
 const p=group(202.035,1.2,230.824,-.011,euston)
 const sage=0xa0aa9b,whitewash=0xf2eee7,slate=0x746f68,w=10.656,d=9.33
 box(p,0,1.532,-d*.5,w-.017,5.754,d-.103,0x968272,'cement')
 box(p,0,7.367,-d*.5,w,6.056,d,sage,'side')
 gable(group(-w/2,0,-d/2,-pi/2,p),d,w,10.371,3.137,sage,slate)
 const attic=group(0,0,.073,0,p)
 gable(attic,5.496,3.357,10.48,2.055,sage,slate)
 kentArchLight(attic,0,10.914,.036,.487,1.004,0x424447)
 box(p,0,10.394,.312,w+.641,.192,.276,whitewash)
 box(p,0,10.479,.34,w+.72,.072,.372,white)
 for(let s of [-1,1]){
  box(p,s*4.947,7.365,.069,.654,6.112,.161,whitewash)
  for(let [y,h,u] of [[4.509,.168,.767],[10.126,.119,.767],[10.259,.152,.887]]){
   box(p,s*4.947,y,.133,u,h,.275,white)
  }
  post(p,s*5.302,7.507,.16,.056,6.281,white)
  beam(p,[s*5.302,10.058,.16],[s*5.302,10.493,.451],.054,white)
  const bay=group(s*2.982,0,.917,0,p)
  box(bay,0,1.554,-.452,2.61,5.762,.903,0x928671,'cement')
  box(bay,0,7.064,-.458,2.654,5.371,.948,sage,'side')
  box(bay,0,7.513,.069,2.681,1.081,.133,sage,'cedar')
  gable(bay,2.714,1.414,9.886,.844,sage,slate)
  for(let y of [4.556,7.033,8.087,9.851])box(bay,0,y,.106,2.726,.088,.169,whitewash)
  for(let a of [-1,1]){
   box(bay,a*1.218,7.122,.083,.248,5.517,.13,whitewash)
   for(let [l,r] of [[5.126,7.024],[8.125,9.78]]){
    kentLight(bay,a*.538,l,r,1.056,1,2,0x3c413b)
    box(bay,a*.538,(l+r)*.5,.147,.038,r-l,.027,0x655f55)
   }
   const side=group(a*1.34,0,-.502,a*pi/2,bay)
   for(let y of [5.164,8.159])kentLight(side,0,y,y+1.632,.673,1,2,0x3b403e)
   box(side,0,7.525,.079,.963,1.091,.171,sage,'cedar')
  }
  box(p,s*1.518,6.024,1.034,.196,2.483,.207,white)
  for(let y of [4.839,7.081])box(p,s*1.517,y,1.034,.264,.137,.271,whitewash)
  for(let y of [6.121,9.336])lightFixture(p,s*.906,y,.11)
 }
 // Gallery with a double top rail and raised square balusters.
 for(let [y,w,h,c] of [[7.122,3.557,.131,0xd4ccbc],[7.223,3.61,.077,whitewash],[7.309,3.681,.089,white]]){
  box(p,0,y,.673,w,h,1.421,c)
 }
 for(let y of [7.404,8.156,8.279])box(p,0,y,1.249,2.938,.065,.086,whitewash)
 for(let j=-13;j<=13;j++)box(p,j*.11,7.831,1.251,.041,.958,.04,white)
 kentLight(p,0,8.021,9.788,1.039,1,2,0x383933)
 const door=group(0,4.813,.021,0,p)
 box(door,0,1.178,.042,1.192,2.454,.169,white)
 box(door,0,1.155,.142,.973,2.277,.081,0x67695e,'wood')
 for(let s of [-1,1])box(door,s*.206,.347,.187,.378,.553,.031,0x757469,'wood')
 box(door,0,1.319,.19,.894,1.201,.032,0x393735,'glass')
 box(door,0,2.099,.192,.896,.222,.036,0x36332d,'glass')
 post(door,-.404,1.044,.231,.023,.246,0xc4b48c)
 sign(door,0,1.56,.209,.773,.374,'rgba(0,0,0,0)',(g,t)=>{
  t('CENTRE FOR',.387,.071,.061,.678,'#f5e0c2')
  t('STUDENT WELLNESS',.387,.163,.068,.714,'#f5e0c2')
  t('AND ACADEMIC SUCCESS',.387,.252,.061,.746,'#f5e0c2')
 })
 post(door,0,1.243,.219,.096,.019,0xd5a350).rotation.x=pi/2
 box(door,0,1.116,.224,.167,.101,.021,0x336489)
}
