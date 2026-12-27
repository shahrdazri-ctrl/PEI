// Street View source: Hillsborough • ochre north entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=00K9XOr-sexFSCO9iN26Cg&heading=205&pitch=4&fov=62.03
// The yellow house opposite the crossing. The south entrance belongs to
// the long single-storey addition. Its roof rises against the gable end.
// Leaves obscure the ridge and parts of the upper wall. Their heights
// are estimated from the exposed verge, chimney and two upstairs sashes.
{
 const p=hillsborough,save=seed
 seed=498271
 const ochre=0xcda367,butter=0xd7b37b,trim=0xe3dfd5,steel=0x414143,coal=0x343436,chim=0x914c35
 const front=-14.672,main=group(-185.684,0,front,0,p)
 const w=6.702,d=9.488
 box(main,0,.689,-d*.5,w,1.39,d,0x60574f,'cement')
 box(main,0,4.628,-d*.5,w,6.518,d,ochre,'side')
 gable(main,w,d,7.913,2.902,ochre,0x494949)
 shade(main,0,-d*.5,11.497,14.709)
 for(let a of [-1,1]){
  box(main,a*w*.5,4.646,.003,.096,6.547,.117,trim)
  box(main,a*(w/2+.069),7.894,-d*.5,.143,.175,d+.527,0xb8b6ab)
 }
 box(main,-1.941,9.742,-7.937,.498,2.265,.583,chim,'brick')
 box(main,-1.941,10.856,-7.937,.576,.204,.656,0x90533d,'brick')
 post(main,-1.973,11.094,-7.937,.171,.331,0x876149)
 // Exposed extension below the second-storey eaves at the rear.
 const back=group(-185.636,0,front-d+.022,0,p)
 house(back,6.204,4.373,6.021,1.515,butter,false,0x444447,.784)
 const upperSide=group(-188.748,0,-26.309,-pi*.5,p)
 pane(upperSide,0,5.018,0,.781,1.326)
 // Boarded base and a continuous shed roof over both the entry and
 // the side windows. The upper edge tucks behind the vertical trim.
 const wing=group(-191.073,0,-14.759,0,p)
 box(wing,0,.701,-6.824,4.126,1.405,13.648,0x625852,'cement')
 box(wing,0,2.929,-6.824,4.126,3.136,13.648,butter,'side')
 for(let z of [0,-13.648]){
  face(wing,[[-2.063,4.473,z],[2.063,5.684,z],[2.063,4.473,z]],butter,'side')
  box(wing,-2.066,2.497,z,.106,4.283,.12,trim)
 }
 const pitch=group(-.063,5.063,-6.789,.0,wing)
 pitch.rotation.z=.277
 box(pitch,0,.109,0,4.662,.186,14.184,0x454442,'roof')
 box(pitch,0,.023,7.104,4.668,.192,.09,trim)
 box(pitch,0,-.066,6.967,4.662,.074,.316,0xd2d2c7)
 box(wing,-2.336,4.438,-6.806,.111,.185,14.14,trim)
 box(wing,-2.39,4.486,-6.702,.065,.085,14.001,0xc5c1b8)
 const wingSide=group(-2.074,0,0,-pi*.5,wing)
 pane(wingSide,-5.108,3.528,0,1.677,1.616,3,trim)
 pane(wingSide,-8.682,3.739,0,.653,.962,1,trim)
 for(let z of [-19.017,-20.786,-23.063]){
  box(p,-193.171,2.654,z,.139,.129,.229,trim)
 }
 // Corner downspout and the dish above it, including the offset arm.
 beam(wing,[-2.299,4.488,.09],[-2.134,4.047,.085],.043,trim)
 post(wing,-2.133,2.333,.09,.044,3.571,trim)
 beam(wing,[-2.133,.563,.09],[-2.237,.342,.402],.043,trim)
 const dish=group(-2.108,4.974,.184,-.281,wing)
 beam(dish,[0,-.466,-.139],[0,0,0],.026,steel)
 post(dish,0,0,0,.303,.059,0x666566).rotation.x=1.048
 beam(dish,[0,-.209,.05],[0,-.037,.367],.012,0x696965)
 box(dish,0,-.032,.375,.077,.083,.095,0x85817e)
 pane(wing,-.621,3.356,.012,1.824,1.168,2,trim)
 pane(main,-1.012,3.335,.014,2.471,1.313,3,trim)
 pane(main,-.956,6.647,.012,.917,1.277,2,trim)
 pane(main,2.038,6.566,.011,.808,1.299,1,trim)
 for(let a of [-191.728,-186.701,-186.663,-183.625]){
  const y=a===-186.663||a===-183.625?6.039:2.708
  box(p,a,y,-14.573,a===-186.701?2.597:a===-191.728?1.917:.988,.072,.13,trim)
 }
 // Both storm doors are glazed across their full height. The pale metal
 // brackets meet a narrow fascia and small triangular pediment above.
 function entrance(x,z,h,c){
  const a=group(x,0,z,0,p)
  box(a,0,h+1.099,.049,1.024,2.208,.108,trim)
  box(a,0,h+1.089,.117,.858,2.057,.046,0x514b45)
  box(a,0,h+1.091,.15,.782,1.936,.042,c,'glass')
  for(let t of [.126,1.188,2.063])box(a,0,h+t,.189,.841,.051,.039,trim)
  box(a,.397,h+1.076,.206,.035,.191,.063,0x816d57)
  box(a,0,h,.189,1.079,.093,.398,0x837766)
  pediment(a,0,h+2.414,.727,1.614,.323,.769,butter,trim,0x474544,'side',.125)
  box(a,0,h+2.355,.905,1.856,.095,.121,trim)
  for(let k of [-1,1]){
   beam(a,[k*.771,h+1.726,.076],[k*.771,h+2.328,.787],.032,trim)
   box(a,k*.774,h+2.306,.453,.069,.079,.872,trim)
  }
  box(a,-.678,h+1.918,.15,.144,.203,.19,0x654b3b)
  box(a,-.678,h+1.91,.198,.112,.127,.133,0xe1d8a2,'lamp')
  const landing=h-.106
  box(a,0,landing*.5,.545,1.903,landing,1.112,0x968877,'cement')
  for(let j=0;j<5;j++){
   const y=landing-.203*(j+1),b=1.235+j*.293
   box(a,0,.5*y,b,1.943,y,.299,0x998976,'cement')
   box(a,0,y,b+.006,1.963,.054,.324,0xbab0a1,'cement')
  }
  for(let k of [-1,1]){
   const x=k*.887
   for(let u of [.073,1.047,2.39])post(a,x,landing+.423-(u>1.5?1.022:0),u,.022,.939,steel)
   for(let y of [.104,.865]){
    beam(a,[x,landing+y,.064],[x,landing+y,1.05],.022,steel)
    beam(a,[x,landing+y,1.05],[x,landing+y-1.015,2.397],.023,steel)
   }
   for(let j=1;j<=13;j++){
    let u=.079+.165*j
    post(a,x,landing+.484-.754*Math.max(0,u-1.05),u,.011,.769,steel)
   }
  }
 }
 entrance(-189.943,-14.759,1.769,0x4a4542)
 entrance(-183.631,-14.672,1.738,0x423f41)
 // Two service loops under the gable are above the small canopy.
 for(let y of [6.81,7.105]){
  serviceLine(p,[-197.09,y-.86,-8.321],[-188.583,y,-14.475],.291)
  box(p,-188.596,y,-14.572,.149,.141,.153,0x5a5444)
 }
 box(p,-188.433,3.837,-14.541,.046,6.201,.071,0x9f865a)
 post(p,-188.425,2.031,-14.458,.143,.191,0xb7b4a8).rotation.x=pi*.5
 seed=save
}
