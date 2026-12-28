// Street View source: Rear light strips by the crossing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=187.5&pitch=-6&fov=35.38
// The two vertical red units turn the corner of the back wing. A narrow
// return light climbs the inner edge. A second pair sits down in the skirt.
{
 function pair(e,rows,col,mat='plain',d=.024){
  stripe(e,rows,col,mat,d)
  stripe(e,rows.map(([u,a,b])=>[-u,a,b]).reverse(),col,mat,d)
 }
 pair(-1,[[.678,.636,.933],[.73,.597,.982],[.914,.581,.987],[1,.653,.975]],0x6d1e2c,'clearcoat')
 pair(-1,[[.699,.666,.896],[.767,.633,.953],[.928,.602,.951],[1,.697,.926]],red,'clearcoat',.03)
 pair(-1,[[.663,.697,.907],[.694,.649,.971],[.724,.704,.949]],bright,'sheet',.036)
 for(let y of [.716,.836,.912])pair(-1,[[.748,y,y+.041],[.907,y-.016,y+.028],[.955,y-.026,y+.014]],lamp,'sheet',.039)
 pair(-1,[[.562,.128,.214],[.72,.099,.214],[.974,.111,.236],[1,.151,.216]],black)
 pair(-1,[[.604,.143,.189],[.861,.143,.221],[.97,.168,.212]],red,'sheet',.041)
 stripe(-1,[[-.994,.356,.406],[-.624,.299,.338],[.624,.299,.338],[.994,.356,.406]],glint,'clearcoat',.016)
 stripe(-1,[[-.972,.003,.055],[-.668,.051,.127],[-.466,.013,.09],[.471,.013,.09],[.667,.052,.122],[.951,0,.056]],silver,'sheet',.038)
 stripe(-1,[[-.886,.012,.055],[-.79,.006,.083],[-.611,.004,.07],[-.547,.013,.055]],seal,'plain',.049)
 stripe(-1,[[-.456,.519,.687],[-.321,.493,.722],[.321,.493,.722],[.456,.519,.687]],low)
 stripe(-1,[[-.176,.536,.684],[.176,.536,.684]],0x9199a2,'plain',.034)
 // Use blank inserts throughout the street model.
 for(let s of [-1,1]){
  for(let j=1;j<=4;j++)box(park,...end(-1,s*(j*.086+.068),.789,.033),.031,.018,.015,silver,'sheet')
  panel(6,6,(u,t)=>{
   const z=-2.217+.184*u
   return side(s,z,blend(.824+.332*u,1.178-.013*u,t),.018)
  },red,'clearcoat',s>0)
  cord(t=>side(s,-2.219+.265*t,1.148+.03*t,.023),10,.016,lamp)
 }
 const badge=new T.TorusGeometry(.049,.009,5,19)
 part(park,badge,...end(-1,0,.945,.024),1.32,.69,1,bright,'sheet')
 bead(-1,[[-.636,.984],[-.606,.72],[-.644,.403],[-.489,.337],[.489,.337],[.644,.403],[.606,.72],[.636,.984]],.007,low)
 // Split daytime light, rectangular running lamp, low amber marker.
 stripe(1,[[-.713,.381,.914],[-.562,.192,.972],[.562,.192,.972],[.713,.381,.914]],silver,'sheet')
 stripe(1,[[-.666,.42,.891],[-.546,.254,.935],[.546,.254,.935],[.666,.42,.891]],black,'plain',.033)
 for(let j=0;j<6;j++){
  const y=.299+j*.108,w=.511+.104*j/5
  bead(1,[[-w,y],[-.173,y-.015],[.173,y-.015],[w,y]],.012,0x555f63,.047)
 }
 for(let j=-4;j<=4;j++)bead(1,[[j*.128,.28],[j*.137,.908]],.009,low,.047)
 part(park,badge,...end(1,0,.632,.072),1.53,.887,1,bright,'sheet')
 pair(1,[[.681,.762,.871],[.827,.816,.961],[1,.854,.919]],silver,'sheet')
 pair(1,[[.742,.337,.643],[.805,.293,.707],[.964,.319,.613]],black)
 pair(1,[[.782,.374,.604],[.852,.362,.648],[.924,.422,.605]],bright,'autoGlass',.047)
 for(let s of [-1,1]){
  cord(t=>side(s,2.218-.354*t,.936+.038*t,.019),10,.027,bright)
  cord(t=>side(s,1.782+.087*t,.7-.097*t,.029),9,.023,0xe49a51)
  bead(1,[[s*.707,.772],[s*.717,.341],[s*.877,.226]],.015,bright)
 }
}
