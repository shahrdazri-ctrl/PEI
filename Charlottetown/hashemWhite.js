// Street View source: White hatchback at the shop (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=C0iPH-HJL9LmnEvwVtqcbg&heading=271&pitch=-4&fov=25.67
// The short white car ahead of the grey SUV is closer to the kerb.
// Its back side window rises steeply and the high rear handle is set
// into the dark trim. Each red light projects over the sculpted wing.
{
 const park=group(292.956,.035,118.259,-1.581,euston)
 const paint=0xecece8,glint=0xf3f1ec,low=0x878990
 const belt=z=>1.033-.057*z-.152*softstep(.583,1.976,z)+.026*softstep(-.61,-1.52,z)
 const spec={
  paint,low,glint,belt,glass:0x212a36,
  tail:[-1.702,-1.986],toe:[1.769,2.084],sill:.243,rocker:.328,
  half:z=>.839-.016*z-.095*softstep(1.493,1.91,Math.abs(z))+.029*softstep(.603,.104,Math.abs(z+1.187)),
  flank:(y,z,d)=>-.021*softstep(.641,.36,y)+.036*Math.exp(-((d-.151)**2)/.013)
   -.042*Math.exp(-((y-.421)**2)/.014)+.036*softstep(.861,.312,Math.abs(Math.abs(z)-1.227))*softstep(.359,.79,y),
  radius:.333,axles:[-1.217,1.226],track:.753,alloy:.213,rim:.049,wheelWidth:.216,
  metal:0x656774,spokes:Array.from({length:5},()=>[-.016,.041,.017,true]),
  nose:.648,top:[-1.302,.069],roofWidth:u=>.618+.062*Math.sin(pi*u),
  archTop:u=>1.491+.061*Math.sin(pi*u)-.029*u,crown:.037,
  glassEdge:[.046,.918,.033,.941],backSweep:.047,spoiler:.172
 }
 parkCustom(park,'White hatchback behind the loading sign',1.782,4.07,1.894,paint)
 shade(park,0,0,2.656,5.119)
 shade(park,0,0,2.006,4.957)
 const kit=shopCoachwork(park,spec)
 const {panel,cord,blend,side,end,stripe,bead,seal,black,silver,bright,lamp,red}=kit
 const {pane,contour,aerial,mirror,handle,cut,bonnet}=shopCanopy(park,spec,kit)
 aerial(.201,.288)
 for(let s of [-1,1]){
  pane(s,[[-1.168,.551,.609],[-1.12,.167,.741],[-1.029,.066,.887],[-.421,.113,.883],
    [-.027,.154,.864],[.179,.165,.651],[.541,.174,.203]],seal,'plain',.009)
  pane(s,[[-1.084,.353,.534],[-1.038,.194,.718],[-.927,.113,.851],[-.489,.137,.854],
   [-.38,.177,.817],[-.317,.193,.216]],0x293444)
  pane(s,[[-.306,.185,.247],[-.239,.178,.858],[-.017,.18,.815],[.071,.177,.745],
   [.367,.188,.446],[.512,.201,.213]],0x384551)
  contour(s,[[-.319,.188],[-.369,.848]],.036,black)
  contour(s,[[-1.113,.262],[-1.048,.656]],.026,black)
  mirror(s,.484,black)
  handle(s,-.163,.941,glint)
  cut(s,[[.548,belt(.548)],[.569,.791],[.581,.435],[.511,.337],[-.782,.343]])
  cut(s,[[-.286,belt(-.286)],[-.271,.739],[-.243,.342]])
  cut(s,[[-1.128,1.137],[-1.101,.872],[-.836,.61],[-.739,.342]])
  cord(u=>side(s,-.751+1.513*u,.33+.015*Math.sin(pi*u),.023),19,.019,low)
  cord(u=>side(s,-.766+1.532*u,.259+.011*Math.sin(pi*u),.019),17,.034,black)
  // Two tapered arms of the lamp meet over the boot seam.
  const wing=(z,y,h)=>side(s,z,y,h)
  const tag=[
   [-1.702,.976,1.149],[-1.632,.969,1.171],[-1.573,.936,1.13],
   [-1.488,.944,1.018],[-1.392,1.006,1.009]]
  for(let j=1;j<tag.length;j++){
   const [a,b,c]=tag[j-1],[d,e,f]=tag[j]
   panel(5,3,(u,t)=>wing(blend(a,d,u),blend(blend(b,e,u),blend(c,f,u),t),.025),red,'clearcoat',s>0)
  }
  // Bridge the convex edge where the lens passes onto the boot.
  panel(4,4,(u,t)=>{
   const a=wing(-1.702,.976+t*.173,.025)
   const b=end(-1,s*.983,.763+t*.19,.034)
   return a.map((v,i)=>blend(v,b[i],u))
  },red,'clearcoat',s<0)
  cord(t=>wing(-1.641+.016*t,1.054+.149*t,.027),6,.026,red)
  // The upper stalk follows the slope of the sail panel.
  contour(s,[[-1.666,.025],[-1.621,.154],[-1.466,.289]],.041,red,.037)
  contour(s,[[-1.652,.039],[-1.609,.154],[-1.473,.279]],.021,lamp,.064)
  cord(t=>wing(-1.686+.212*t,.995+.013*t,.049),9,.015,lamp)
  // Upper lamps follow the sides of the bonnet and point back to the
  // arches. The round lights sit much lower, beside the central grille.
  panel(5,9,(u,t)=>{
   const x=.81+.073*t+(.148-.137*t)*u
   return bonnet(s*x,1-t*.601,.014+.027*Math.sin(pi*t)*Math.sin(pi*u))
  },0xc6cacc,'sheet',s>0)
  const [x,y,z]=end(1,.737*s,.562,.019)
  const light=group(x,y,z,s*.482,park)
  part(light,new T.SphereGeometry(1,17,8),0,0,0,.131,.131,.034,0x9da4ad,'autoGlass')
  part(light,new T.TorusGeometry(.129,.019,6,25),0,0,.019,1,1,1,silver,'sheet')
  part(light,new T.TorusGeometry(.081,.008,6,21),0,0,.034,1,1,1,bright,'sheet')
 }
 stripe(1,[[-.642,.19,.391],[-.509,.109,.726],[-.32,.096,.757],[.32,.096,.757],[.509,.109,.726],[.642,.19,.391]],black)
 bead(1,[[-.393,.771],[-.216,.421],[.216,.421],[.393,.771]],.024,bright)
 for(let y of [.169,.254,.343])bead(1,[[-.548,y],[.548,y]],.014,0x404144)
 stripe(-1,[[-.587,.457,.711],[-.383,.326,.739],[.383,.326,.739],[.587,.457,.711]],0xc9cac9)
 stripe(-1,[[-.188,.412,.621],[.188,.412,.621]],0xb2b9bd,'plain',.032)
 stripe(-1,[[-1,.006,.121],[-.729,.013,.22],[.729,.013,.22],[1,.006,.121]],black)
 bead(-1,[[-.651,.755],[-.519,.323],[-.264,.316],[.264,.316],[.519,.323],[.651,.755]],.008,low)
 for(let s of [-1,1]){
  const rows=[[.656,.749,.88],[.798,.692,.916],[.957,.761,.972],[1,.781,.954]]
  stripe(-1,s>0?rows:rows.reverse().map(([x,l,h])=>[-x,l,h]),red,'clearcoat',.031)
  bead(-1,[[s*.739,.774],[s*.881,.766],[s*.998,.821]],.02,lamp,.049)
  bead(-1,[[s*.606,.152],[s*.84,.143]],.02,red,.043)
  part(park,new T.TorusGeometry(.059,.009,5,21),...end(s,0,s>0?.593:.824,.049),1,1,1,silver,'sheet')
 }
}
