// Street View source: 168 Weymouth Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=W2CLgKaMtSiojIuMzPCAVg&heading=49&pitch=2&fov=96.95
// The peak and the porch have different axes. The front gable belongs to
// the bay side of the house, with a straight eave behind the tower.
{
 const p=weymouth,save=seed
 seed=395110
 const q=group(-185.909,0,16.133,pi,p)
 const ivory=0xeae8e4,blue=0xa5b7c1,pale=0xd3d8da,shale=0x393b43,ink=0x26252a
 const left=-1.566,right=8.135,mid=(left+right)*.5,w=right-left,depth=12.08
 const front=group(mid,0,0,0,q)
 walls(front,w,depth,8.107,ivory,1.069)
 box(front,0,.503,-depth*.5+.003,w+.034,1.079,depth+.016,0x765047,'redBlock')
 box(front,0,1.033,.023,w+.056,.076,.083,pale)
 const frame=group(4.35,0,-.013,0,q)
 gable(frame,7.574,depth,8.107,3.427,ivory,shale)
 const ridge=group(-.64,0,-depth*.5,0,q)
 box(ridge,0,8.115,0,2.522,.151,depth+.27,shale,'roof')
 box(ridge,0,8.077,depth*.5+.071,2.453,.174,.127,blue)
 for(let s of [-1,1]){
  const side=group(mid+s*w*.5,0,-depth*.5,s*pi*.5,q)
  box(side,0,8.039,.092,depth+.3,.176,.214,blue)
  box(side,0,8.144,.184,depth+.43,.086,.158,pale)
  box(side,0,1.042,.021,depth,.097,.067,pale)
  box(side,s*5.972,4.539,.029,.158,6.947,.152,blue)
  // Sloped rake, white crown and blue-grey fascia
  const rake=group(4.35+1.894*s,9.821,.253,0,q)
  rake.rotation.z=-s*.7354
  box(rake,0,-.083,0,5.403,.309,.131,blue)
  box(rake,0,.077,.06,5.479,.083,.112,pale)
  box(rake,0,-.233,.039,5.395,.054,.076,0x97a9b4)
 }
 chimneypot(q,3.431,10.786,-2.204,.594,1.416,0x815149)
 for(let x of [left+.032,right-.021])box(q,x,4.537,.042,.147,6.95,.128,blue)
 // Rounded bottoms of the individual fish-scale shingles. The alternate
 // courses have half-width end pieces at the corners and on the bay.
 function courses(a,width){
  const H=.105,count=Math.round(width/.136),dx=width/count
  box(a,0,4.588,.035,width,.832,.093,0x9facb2)
  for(let row=0;row<8;row++){
   const z=.091+.004*row, y=4.181+row*H
   const shift=(row%2)*.5
   for(let k=0;k<count+shift;k++){
    const u=(Math.max(0,k-shift)-count/2)*dx+.002,t=(Math.min(count,k-shift+1)-count/2)*dx-.002
    const edge=(x,h)=>[u+x*(t-u),y+h,z]
    face(a,[edge(0,.013),edge(.19,-.006),edge(.525,-.013),edge(.829,-.006),edge(1,.015),edge(1,.08),edge(0,.08)],
     pick([0xd9dfe2,0xdce1e4,0xd7dde1,0xd4dadd]))
   }
  }
  box(a,0,4.12,.063,width+.036,.087,.166,blue)
  box(a,0,4.19,.084,width+.058,.039,.174,pale)
  box(a,0,5.034,.046,width+.035,.075,.151,blue)
 }
 function sash(a,x,y,b,h,draped=true){
  const r=group(x,y,.019,0,a)
  box(r,0,0,.032,b+.275,h+.256,.111,blue)
  box(r,0,0,.085,b+.071,h+.064,.076,ink)
  box(r,0,-h*.242,.129,b-.042,h*.479,.024,0x2f353d,'glass')
  box(r,0,h*.239,.128,b-.035,h*.478,.023,0x687580,'glass')
  if(draped){
   for(let j=0;j<14;j++){
    const col=(j%3===0?0xaab2b7:j%3===1?0xb7c0c3:0xb2bbbf)
    const drop=h*(.418+.027*Math.sin(j*2.417))
    box(r,(b-.097)*((j+.5)/14-.5),h*.465-drop/2,.143,(b-.097)/14+.002,drop,.007,col)
   }
   drape(r,0,-h*.243,b-.033,h*.535,.063,0x484753,.476)
   box(r,0,h*.246,.161,b-.068,.018,.009,0x797e83)
  }
  box(r,0,.012,.174,b+.047,.048,.053,ink)
  if(draped)box(r,0,h*.244,.166,.021,h*.462,.036,0x373a3e)
  box(r,0,h*.5+.128,.088,b+.361,.061,.179,blue)
  box(r,0,-h*.5-.093,.133,b+.342,.084,.206,blue)
 }
 const lower=(a,x,b,curtain)=>sash(a,x,2.895,b,1.716,curtain)
 const upper=(a,x,b,curtain)=>sash(a,x,5.972,b,1.788,curtain)
 lower(q,2.062,1.009,false)
 upper(q,2.062,1.012,true)
 const lo=1.012,hi=4.34
 courses(group((hi+lo)/2,0,0,0,q),hi-lo)
 const bx=5.941
 const plan=[[-1.605,-.017],[-.79,.919],[.79,.919],[1.605,-.017]]
 const eaves=plan.map(([x,z])=>[x*1.132,7.238,z+.154])
 const peak=[0,7.779,-.108]
 const bay=group(bx,0,0,0,q)
 for(let j=1;j<=3;j++){
  const [l,v]=plan[j-1],[r,t]=plan[j],L=Math.hypot(r-l,t-v)
  const wall=group((l+r)*.5,0,(t+v)*.5,Math.atan2(v-t,r-l),bay)
  box(wall,0,.521,-.053,L+.016,1.056,.128,0x744a3f,'redBlock')
  box(wall,0,4.09,-.061,L+.019,6.116,.118,ivory,'side')
  box(wall,0,1.024,.026,L,.083,.118,blue)
  courses(wall,L)
  lower(wall,0,j===2?1.154:.649,true)
  upper(wall,0,j===2?1.138:.635,true)
  for(let s of [-1,1]){
   for(let [y,h] of [[2.569,3.079],[6.069,1.992]])box(wall,s*(L*.5-.053),y,.017,.113,h,.12,blue)
  }
  box(wall,0,7.072,.063,L+.093,.197,.183,blue)
  box(wall,0,7.179,.124,L+.203,.069,.139,pale)
  box(wall,0,7.231,.173,L+.283,.059,.108,0x333740)
  face(bay,[eaves[j-1],eaves[j],peak],shale,'roof')
  beam(bay,eaves[j],peak,.019,0x42454c)
 }
 courses(group((right+7.546)*.5,0,0,0,q),right-7.546)
 box(bay,0,.829,.939,.547,.294,.047,0x3a332e)
 for(let j=0;j<6;j++)box(bay,0,.716+j*.045,.969,.494,.016,.025,0x726258)
 recordParcel(bay,0,.46,2.388,.922,false)
 // A central round-headed sash between two square-headed lights.
 const a=group(4.35,0,.056,0,q)
 for(let s of [-1,1]){
  box(a,.711*s,8.785,.05,.531,.896,.1,blue)
  box(a,.711*s,8.765,.114,.332,.733,.069,ink)
  box(a,.711*s,8.765,.154,.286,.696,.021,0x35434a,'glass')
  box(a,.711*s,8.745,.176,.338,.023,.032,ink)
 }
 box(a,0,8.828,.059,1.047,1.016,.11,blue)
 box(a,0,8.846,.122,.822,.941,.066,ink)
 box(a,0,8.844,.162,.753,.865,.023,0x495961,'glass')
 box(a,0,8.816,.181,.802,.043,.046,ink)
 const rim=(k,r,z)=>[r*Math.cos(k*pi/18),9.316+r*Math.sin(k*pi/18),z]
 for(let j=0;j<18;j++){
  face(a,[rim(j,.406,.162),rim(j+1,.406,.162),[0,9.316,.162]],0x687980,'glass')
  face(a,[rim(j,.405,.116),rim(j,.539,.116),rim(j+1,.539,.116),rim(j+1,.405,.116)],blue)
  beam(a,rim(j,.397,.179),rim(j+1,.397,.179),.018,ink)
  beam(a,rim(j,.53,.117),rim(j+1,.53,.117),.036,pale)
 }
 box(a,0,9.494,.182,.023,.394,.034,ink)
 box(a,0,9.314,.186,.814,.033,.036,ink)
 box(a,0,8.313,.113,2.089,.109,.248,blue)
 seed=save
}
