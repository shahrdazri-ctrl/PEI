// Street View source: Closed shipping door and service entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=-LUEBB1GSp-1-x9aREWPlQ&heading=223&pitch=8&fov=99.32
// The brick corner beyond the screened cabinets. Project the high
// windows onto the same wall as the loading door and louvers. Kent
// gives a much weaker baseline along this wall than across its front.
{
 const p=group(294.196,1.2,299.47,pi+.017,euston)
 const side=group(0,0,0,-pi*.5,p)
 const clay=0xb36e53,light=0xeeeae0,stone=0xc5b29b,shade=0x392d2b
 const w=12.07,d=19.26
 box(p,w/2,5.597,-d/2,w,13.596,d,clay,'redBlock')
 box(p,w/2,12.376,-d/2,w+.127,.208,d+.126,0xc7bcad,'sheet')
 box(p,w/2,12.481,-d/2,w-.226,.032,d-.249,0x736d6a,'roof')
 function course(q,x,n,width,y,h){
  for(let i=0;i<n;i++)box(q,x+width*(i+.5)/n,y,.031,width/n-.014,h,.116,i%5?stone:0xaf977e,'cement')
 }
 for(let [y,h] of [[7.082,.207],[2.717,.433]]){
  course(p,0,11,w,y,h)
  course(side,-d,17,d,y,h)
 }
 // The wide centre pane spans two of the narrow lights. The high
 // transom and blind leave a shorter row of clear glass at the sill.
 function glazing(q,x,y,w,h,draw){
  const a=group(x,y,0,0,q)
  box(a,0,h/2,.022,w+.106,h+.098,.071,shade)
  const bars=[-.5,-1/3,-1/6,1/6,1/3,.5]
  for(let i=0;i<5;i++){
   const width=(bars[i+1]-bars[i])*w,u=(bars[i]+bars[i+1])*w/2
   part(a,plane,u,h/2,.081,width,h,1,i===2?0x26333b:0x313f4b,'glass')
   const drop=draw[i]*h
   box(a,u,h-drop/2,.102,width-.034,drop,.019,i===2?0x7c8c8e:0x6b787d)
   const strips=Math.round(drop/.124)
   for(let j=1;j<strips;j++)box(a,u,h-j*drop/strips,.115,width-.038,.014,.009,0x716958)
   box(a,u,h-drop,.119,width-.017,.023,.018,0xc5bcab)
  }
  // Fine glazing bars in the tall upper panes, behind the white transoms.
  for(let i=1;i<12;i+=2)box(a,w*(i/12-.5),h*.697,.125,.014,h*.606,.016,0xb8b8a5)
  for(let i=1;i<3;i++)box(a,0,h*(.39+.202*i),.125,w,.014,.016,0xb7b7aa)
  for(let t of bars)box(a,t*w,h/2,.147,.076,h,.078,light)
  for(let v of [0,h*.392,h])box(a,0,v,.152,w+.046,.062,.082,light)
  box(a,0,-.063,.091,w+.227,.113,.213,0xc1b6a3,'cement')
  box(a,0,h+.068,.037,w+.147,.091,.088,stone,'cement')
 }
 for(let x of [3.847,9.902]){
  glazing(p,x,3.874,3.937,2.656,[.58,.61,.61,.58,.59])
  glazing(p,x,8.053,3.937,2.653,[.66,.57,.56,.63,.37])
 }
 for(let x of [-3.558,-15.742]){
  glazing(side,x,3.911,3.971,2.673,[.42,.32,.35,.6,.51])
  glazing(side,x,8.076,3.971,2.647,[.21,.26,.33,.22,.24])
 }
 for(let [q,x,y] of [[p,.587,6.511],[side,-15.818,3.122],[side,-6.823,2.362]]){
  box(q,x,y,.114,.235,.219,.215,0x4c4640)
  box(q,x,y-.048,.239,.19,.073,.06,0xd8cfb8)
  luminaire(q,x,y-.091,.247)
 }
 // Hood and pale sectional door below the far group of windows.
 const dock=group(-16.807,0,0,0,side)
 // Plinth, brick returns and flush white slide panel with overhead track.
 box(side,-9.64,-.367,.033,19.31,1.378,.171,0x9a8670,'cement')
 box(dock,0,.681,.104,3.251,3.418,.063,shade)
 box(dock,0,.695,.148,3.113,3.325,.063,0xebe8e1,'sheet')
 for(let i=1;i<5;i++)box(dock,0,-.939+i*.662,.182,3.109,.01,.012,0xcdcaca)
 for(let s of [-1,1])box(dock,s*1.597,.704,.163,.048,3.315,.114,light)
 box(dock,.991,2.396,.181,5.154,.134,.32,light,'sheet')
 box(dock,.991,2.324,.324,5.149,.037,.038,0x7d7671)
 for(let x of [.22,1.302])box(dock,x,-.903,.199,.062,.079,.039,iron)
 const door=group(-14.118,0,0,0,side)
 box(door,0,.211,.094,1.06,2.361,.125,shade)
 box(door,0,.147,.171,.927,2.188,.041,0x573930)
 for(let v of [.074,.577])post(door,-.363,v,.207,.043,.055,0x9b9384).rotation.x=pi/2
 box(door,-.293,.076,.243,.159,.036,.041,iron)
 for(let y of [-.523,.699])box(door,.463,y,.201,.039,.144,.031,0xbeb49a)
 box(door,-.82,.548,.117,.531,.295,.047,0x352a25)
 sign(door,-.82,.548,.145,.507,.261,'#2a201d',(g,t)=>{
  t('SHIPPING',.254,.077,.081,.441,'#e0c493','bold')
  t('RECEIVING',.254,.178,.082,.456,'#e0c493','bold')
 })
 box(door,.616,2.031,.113,.125,.314,.154,light)
 for(let x of [-10.585,-8.824]){
  box(side,x,1.355,.057,1.213,1.993,.097,shade)
  part(side,plane,x,1.35,.114,1.095,1.896,1,0x39444a,'glass')
  for(let s of [-1,1])box(side,x+s*.556,1.343,.141,.056,1.88,.059,light)
  for(let y of [.428,1.17,2.27])box(side,x,y,.135,1.18,.064,.055,light)
  for(let j of [-1,1])box(side,x+.201*j,1.335,.126,.014,1.816,.019,0xbdb7aa)
  for(let y of [.803,1.531,1.896])box(side,x,y,.128,1.115,.014,.016,0xcac1ad)
  box(side,x,.342,.135,1.298,.092,.221,light,'cement')
 }
 for(let x of [-2.007,-4.849]){
  box(side,x,1.319,.049,1.211,1.947,.103,0x332722)
  for(let j=0;j<18;j++)box(side,x,.418+j*.102,.137,1.088,.037,.068,0x5b4d43).rotation.x=.316
  for(let s of [-1,1])box(side,x+s*.575,1.308,.126,.068,1.931,.084,0x826c59)
 }
 box(side,-3.393,1.641,.081,.63,.682,.117,0x634e44,'sheet')
 // The freestanding condenser sits on steel rails between four short bollards.
 const unit=group(-6.167,0,1.181,0,side)
 box(unit,0,.654,0,1.608,1.218,.961,0xbcb4a5,'sheet')
 box(unit,0,.641,.489,1.458,1.091,.033,0x928d7d)
 for(let i=0;i<23;i++)box(unit,0,.123+.045*i,.515,1.435,.013,.016,0xa8a192)
 for(let s of [-1,1]){
  for(let x of [-.988,.988]){
   post(unit,x,-.756,.691*s,.322,.387,0xb8a18a,'cement')
   post(unit,x,.015,.691*s,.091,1.204,0x53504c)
   post(unit,x,.61,.691*s,.098,.042,0x79766d)
   recordParcel(unit,x,.691*s,.484,.483,false,2)
  }
  box(unit,s*.672,-.258,0,.081,.65,.095,iron)
  box(unit,0,-.023,s*.34,2.032,.082,.082,iron)
 }
 recordParcel(unit,0,0,1.618,1.048,false,2)
 box(side,-7.074,.959,.194,.493,.602,.235,light)
 for(let i=0;i<3;i++){
  const x=-7.917+.095*i,y=.353-.095*i
  beam(side,[x,2.32,.183],[x,y,.183],.035,iron)
  beam(side,[x,y,.183],[-6.162,y,.183],.035,iron)
  beam(side,[-6.162,y,.183],[-6.162,y,.826],.035,iron)
 }
 for(let y of [.656,1.544,2.276])box(side,-7.83,y,.243,.362,.045,.06,0x847158)
}
