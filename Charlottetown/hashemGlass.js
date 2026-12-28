// Street View source: Meter bank and blue foundation (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=346.5&pitch=7&fov=85.7
// Shop window casing. Three equal pairs of display lights separated
// by broader posts. Smaller sliding transoms sit above each pair.
// The front glazing is transparent, with a second plane for the stock.
{
 const w=1.663,y0=1.715,y1=3.158,bar=2.693
 box(q,-.083,2.425,-.333,5.722,1.596,.038,0x272623,'wood')
 box(q,-.08,3.215,-.108,5.721,.047,.352,0x575853)
 box(q,-.08,3.234,.038,5.784,.041,.114,pearl)
 box(q,-.08,3.187,.019,5.719,.032,.07,0x404340)
 box(q,-.08,1.667,-.118,5.733,.056,.402,pearl)
 box(q,-.08,1.631,.073,5.803,.021,.068,aluminium)
 box(q,-.08,1.646,.098,5.774,.035,.037,pearl)
 box(q,-.08,1.692,-.069,5.633,.063,.281,0xc4c0b9)
 for(let s of [-1,1]){
  box(q,-.08+s*2.815,2.427,-.104,.063,1.566,.376,pearl)
  box(q,-.08+s*2.855,2.419,.024,.037,1.607,.109,white)
  box(q,-.08+s*.962,2.432,-.136,.283,1.528,.282,0xc4c4bf)
  box(q,-.08+s*.962,2.422,.014,.216,1.508,.039,0xd2d3cf)
  box(q,-.08+s*.862,2.421,.018,.026,1.471,.069,gutter)
 }
 for(let [i,x] of [-2.004,-.075,1.844].entries()){
  const frame=group(x,0,0,0,q)
  for(let s of [-1,1]){
   box(frame,s*(w*.5-.024),2.434,.029,.056,1.448,.052,snow)
   box(frame,s*(w*.5-.045),2.441,.058,.024,1.449,.065,gutter)
   box(frame,s*(w*.5-.079),2.436,.013,.051,1.395,.092,white)
   box(frame,s*(w*.5-.097),2.439,.018,.018,1.361,.019,slate)
   for(let h of [1.781,2.31,2.625,2.769,3.094]){
    box(frame,s*(w*.5-.036),h,.092,.01,.013,.004,zinc)
   }
  }
  for(let [y,height] of [[y0+.028,.068],[bar,.103],[y1-.018,.055]]){
   box(frame,0,y,.012,w-.052,height,.081,white)
   box(frame,0,y+height*.5,.062,w-.018,.017,.039,pearl)
   box(frame,0,y-height*.5,.061,w-.073,.024,.028,aluminium)
  }
  box(frame,0,2.199,.012,.105,.954,.12,white)
  for(let s of [-1,1]){
   box(frame,s*.055,2.197,.064,.031,.939,.043,gutter)
   box(frame,s*.395,2.609,.037,.716,.046,.069,pearl)
   box(frame,s*.409,1.782,.031,.716,.049,.078,pearl)
   box(frame,s*.411,3.097,.028,.747,.038,.058,gutter)
   box(frame,s*.404,2.777,.046,.746,.043,.038,pearl)
   // Each pane is set back behind its stop.
   box(frame,s*.409,2.195,.012,.707,.834,.012,0x25353c,'displayGlass')
   box(frame,s*.394,2.932,.001-s*.021,.753,.332,.01,0x2b3c4a,'displayGlass')
  }
  const split=i===2?-.041:0
  box(frame,split,2.931,.026,.046,.361,.079,gutter)
  box(frame,split+.031,2.923,.035,.014,.353,.047,slate)
  box(frame,split+.051,2.923,.041,.022,.344,.026,white)
  if(i===2)box(frame,-.095,2.937,-.023,.044,.305,.022,0x132121)
  for(let a of [-1,1])box(frame,a*.714,2.735,.077,.031,.014,.016,iron)
  for(let i=0;i<14;i++){
   box(frame,range(-w*.5,w*.5),range(1.674,1.693),.073,range(.005,.049),.008,.005,pick([slate,aluminium,zinc]))
  }
 }
 // Thin upright immediately in front of the east display.
 const stake=group(1.681,.489,.335,.06,q)
 stake.rotation.z=-.017
 post(stake,0,.412,0,.014,.855,0x333436)
 post(stake,0,.841,0,.016,.015,zinc)
}
