// Street View source: Green dormer at 161 Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=vV053zMYi0DSmRivHeqxvw&heading=227&pitch=6&fov=80.73
// Low green cedar gable. Louver-like side boards on both lights,
// the dormer and the window over the gravel are open between slats.
{
 const p=group(296.705,1.2,162.662,pi/2-.012,euston)
 const w=9.516,d=5.937,trim=0xe6e4db,slate=0x5b5752,green=0x304339
 box(p,0,1.025,-d/2,w+.021,4.568,d+.018,0x53443a,'redBlock')
 box(p,0,4.998,-d/2,w,3.435,d,green,'cedar')
 const side=group(-w/2,0,-d/2,-pi/2,p),north=group(w/2,0,-d/2,pi/2,p)
 cumberlandRoof(p,w,d,6.778,2.986,green,slate,-1.132,.752)
 for(let s of [-1,1]){
  box(p,s*(w/2-.052),5.007,.026,.103,3.424,.103,trim)
  post(p,s*(w/2-.046),5.005,.112,.047,3.452,trim)
  box(p,s*(w/2-.062),4.913,-d+.044,.121,3.481,.134,trim)
 }
 function slats(q,x,y,w,h,n=3){
  cumberlandLight(q,x,y,w,h,2)
  for(let s of [-1,1]){
   const a=x+s*(w/2+.174)
   for(let j=0;j<n;j++)box(q,a+(j-(n-1)*.5)*.105,y,.047,.084,h,.082,trim,'wood')
   for(let j of [-1,1])box(q,a,y+j*h*.287,.046,n*.104,.04,.041,0xb9bcb9)
  }
 }
 slats(p,-3.286,4.908,1.116,1.202)
 slats(p,3.286,4.922,1.096,1.197)
 const q=group(-.19,0,.213,0,p)
 box(q,0,7.568,-.814,1.883,1.855,1.628,green,'cedar')
 gable(q,2.022,2.292,8.269,.911,green,0x545451)
 slats(q,0,7.635,.846,.946,2)
 box(q,0,8.603,.026,.79,.17,.054,green,'cedar')
 cumberlandLight(side,.198,7.364,.747,1.014)
 cumberlandLight(side,-1.904,5.018,.742,1.053)
 slats(side,1.275,5.228,1.111,.821,2)
 cumberlandLight(north,-.075,7.511,.775,1.022)
 box(p,-2.55,9.721,-3.312,.484,1.326,.49,0x854130,'redBlock')
 box(p,-2.55,10.395,-3.312,.535,.051,.544,0x683524)
 post(p,-2.55,10.491,-3.312,.164,.168,iron)
 // Two white cylinders on the lane with the utility elbows forward.
 for(let [x,h] of [[-1.77,.55],[-1.242,.863]]){
  post(north,x,3.547+h/2,.162,.067,h,trim)
  beam(north,[x,3.547+h,.162],[x-.183,3.547+h,.164],.071,trim)
 }
 for(let x of [1.923,2.535]){
  post(north,x,3.958,.366,.292,1.177,trim)
  post(north,x,4.577,.366,.208,.104,0xc0bba8)
  post(north,x,4.682,.366,.084,.113,iron)
  box(north,x,4.211,.662,.149,.119,.013,0xe7b851)
  post(north,x,4.595,.366,.081,.201,0x675f55)
  post(north,x,4.588,.366,.181,.046,iron)
  recordParcel(north,x,.362,.591,.607,false,2)
 }
 const front=group(.13,0,0,0,p)
 box(front,0,4.528,.045,1.012,2.169,.115,trim)
 box(front,0,4.529,.129,.861,2.03,.067,0xe5e2db)
 box(front,0,4.828,.168,.684,1.387,.03,0x683825)
 part(front,plane,0,4.828,.19,.621,1.313,1,0x3c2e29,'glass')
 for(let j of [-1,1])box(front,j*.116,5.134,.203,.017,.637,.019,0x703b28)
 box(front,0,4.887,.211,.664,.058,.029,trim)
 post(front,0,4.311,.227,.07,.028,0x8b6e3d).rotation.x=pi/2
 box(front,.711,4.988,.063,.464,.222,.051,trim)
 decal(front,.711,4.988,.093,.423,.196,'161','#eeeade','#222428')
 post(front,0,5.873,.158,.077,.121,0xe69c46)
 post(front,0,5.958,.158,.096,.06,iron)
 box(front,0,3.364,.377,1.599,.207,.756,0x705644,'wood')
 box(front,0,3.189,.883,1.618,.171,.294,0x6c523f,'wood')
}
