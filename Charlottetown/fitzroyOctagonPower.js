// Street View source: Meter loop under the gutter (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=130&pitch=15&fov=42.92
// Junction box and pale weatherhead directly under the left side
// of the gutter. Black cable turns back on itself under the eave.
{
 const meter=group(-1.312,0,.107,0,q)
 post(meter,0,3.327,.027,.034,5.246,lead)
 post(meter,0,4.189,.033,.039,3.129,zinc)
 for(let y of [1.16,2.056,3.521,4.79,5.604])post(meter,0,y,.032,.048,.043,steel)
 box(meter,-.003,2.453,.042,.237,.406,.169,steel)
 box(meter,-.004,2.449,.128,.221,.381,.037,0xa2acaf,'sheet')
 box(meter,.021,2.294,.15,.08,.079,.039,zinc)
 post(meter,.016,2.307,.186,.009,.014,dark).rotation.x=pi*.5
 for(let [r,d,z,c] of [[.101,.059,.144,ash],[.089,.106,.21,grey],[.076,.024,.272,0xb6bfb6]]){
  post(meter,0,2.456,z,r,d,c,'glass').rotation.x=pi*.5
 }
 box(meter,0,2.474,.293,.063,.023,.009,shadow)
 for(let i=-1;i<=1;i++)post(meter,.027*i,2.429,.293,.009,.012,ash).rotation.x=pi*.5
 box(meter,-.247,2.508,-.001,.132,.242,.143,shadow)
 box(meter,-.257,2.516,.073,.119,.232,.046,0xa8b1b4)
 post(meter,-.248,2.442,.101,.012,.015,dark).rotation.x=pi*.5
 const bottom=[[-.284,2.398,.039],[-.298,2.287,.025],[-.252,2.232,.017],
  [-.164,2.233,.03],[-.115,2.291,.035],[-.121,2.584,.035],[0,2.724,.029],
  [.113,2.644,.011],[.199,2.512,-.036],[.211,2.36,-.041],[.144,1.652,-.059]]
 for(let i=0;i+1<bottom.length;i++)beam(meter,bottom[i],bottom[i+1],.009,ash)
 for(let y of [5.384,5.574]){
  box(meter,-.192,y,-.022,.051,.079,.171,dark)
  post(meter,-.188,y,.08,.027,.129,lead).rotation.x=pi*.5
 }
 const coil=group(.078,5.732,.168,0,meter)
 for(let j=0;j<3;j++){
  const at=k=>{
   const a=tau*k/21
   return [.188*Math.cos(a)+.031*j,.081*Math.sin(a)-.07*Math.cos(a)-.017*j,
    .022*j+.028*Math.sin(a)]
  }
  for(let k=0;k<21;k++)beam(coil,at(k),at(k+1),.011,j===2?ash:dark)
 }
 beam(meter,[.007,5.744,.028],[.074,5.883,.122],.026,lead)
 beam(meter,[.074,5.883,.122],[.193,5.784,.19],.019,ash)
 // The main connection aims down the span towards the timber pole.
 serviceLine(euston,[277.734,5.679,135.622],[272.807,6.636,128.812],.291,.014,0x272a2c)
 serviceLine(euston,[278.204,5.416,135.707],[272.829,6.316,128.839],.229,.008,0x393d41)
 box(q,-4.147,4.845,.071,.083,.063,.167,ash)
 serviceLine(q,[-4.124,4.851,.153],[-1.479,5.55,.244],.057,.006,dark)
}
