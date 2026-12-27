// Street View source: Fitzroy • recessed balconies (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=1Wsdi1RD7yyL23joS7Iyyg&heading=317&pitch=0&fov=100
// 203 Fitzroy. The west office entrance, balcony wall and east lobby
// canopy have three distinct setbacks. Each loggia has a door in its return.
{
 const p=euston,q=group(64.818,0,106.511,0,p),save=seed
 seed=279471
 const ironwork=0x242832,metal=0x626f78,edge=0x434c54,cedar=0xb59e89,cream=0xecebe7
 const w=25.67,top=14.498,depth=13.995,recess=1.925
 const levels=[4.548,7.811,11.067],stacks=[-7.392,-.037,7.208],centres=[-10.877,-3.725,3.621,10.892]
 box(q,0,top*.5,-(depth+recess)*.5,w,top,depth-recess,metal,'tin')
 box(q,0,2.221,-recess*.5,w,4.442,recess+.013,metal,'tin')
 box(q,0,top-.317,-recess*.5,w,.634,recess,metal,'tin')
 box(q,0,top+.012,-depth*.5,w+.098,.097,depth+.114,edge)
 // Broad, uninterrupted vertical ribs on each pier. The paired downlights
 // on the soffits sit in front of the warmer horizontal wood lining.
 let prev=-w*.5
 for(let x of [...stacks,w*.5+1.568]){
  const right=x-1.568
  box(q,(prev+right)*.5,9.162,-recess*.5,right-prev,9.462,recess,metal,'tin')
  prev=x+1.568
 }
 function sconce(wall,x,y,z,h=.216){
  box(wall,x,y,z,.207,h,.116,0x1b1d21)
  box(wall,x,y,z+.062,.133,h*.495,.015,0x96958a)
  if(h>.4)luminaire(wall,x,y,z+.141)
 }
 function sash(wall,x,y,z,width,h,n,drop){
  box(wall,x,y,z,width+.094,h+.072,.064,0x3f454d)
  box(wall,x,y,z+.038,width,h,.072,cream)
  const step=width/n
  for(let i=0;i<n;i++){
   const u=x+(i-(n-1)*.5)*step
   box(wall,u,y,z+.085,step-.077,h-.108,.039,pick([0x6a7279,0x626b71,0x3b4951,0x606468]),'glass')
   const length=Math.min(h-.125,h*drop*range(.833,1.161))
   if(length>.076){
    box(wall,u,y+h*.5-.061-length*.5,z+.11,step-.087,length,.022,pick([0xd3d0c5,0xdeddd7,0xb8bbbe]))
    box(wall,u,y+h*.5-.061-length,z+.127,step-.092,.021,.014,0x8b8880)
   }
  }
  box(wall,x,y-.018,z+.129,width,.042,.03,cream)
  box(wall,x,y-h*.5,z+.052,width+.061,.046,.209,cream)
 }
 for(let j=0;j<3;j++){
  const y=levels[j],bed=y+1.387
  centres.forEach((x,i)=>{
   sash(q,x,bed,.016,i===3?1.539:2.304,1.582,i===3?2:3,[[.216,.699,.68,.35],[.175,.503,.58,.107],[.329,.342,.421,.107]][j][i])
   if(i===0||i===3)sconce(q,x+(i===3?1.224:-1.48),bed-.433,.057)
  })
  stacks.forEach((x,i)=>{
   const a=group(x,y,0,0,q),span=3.129,steel=0x343b40
   box(a,0,-.112,-recess*.5,span,.229,recess,edge)
   box(a,0,.001,-.94,span-.027,.018,1.875,0x918779,'cement')
   box(a,0,2.905,-recess*.5,span,.229,recess,0x403c33,'wood')
   box(a,0,3.063,-recess*.5,span,.304,recess,metal,'tin')
   box(a,0,1.432,-recess+.062,span,2.863,.126,cedar,'side')
   for(let s of [-1,1])post(a,s*.653,2.776,-.764,.089,.025,0xdcd8c3)
   sash(a,.131,1.038,-1.781,1.613,1.825,2,j===0&&i===2?.06:.46+.23*r())
   const flank=group(-1.552,0,-.945,pi*.5,a)
   box(flank,0,1.109,0,.994,2.219,.065,cream)
   box(flank,0,1.23,.054,.806,1.774,.062,0x576568,'glass')
   post(flank,.387,1.128,.119,.038,.087,ironwork).rotation.x=pi*.5
   // A thin panel of reflective glass leaves the furniture visible.
   for(let s of [-1,1]){
    part(a,plane,.766*s,.588,-.081,1.49,.908,1,0x8b9ba0,'displayGlass')
    box(a,s*1.51,.582,-.086,.066,1.096,.064,steel)
   }
   box(a,0,.559,-.082,.059,1.122,.074,steel)
   for(let v of [.091,1.096])box(a,0,v,-.077,3.073,.071,.083,steel)
   if(i===2){
    const evergreen=j===0?0x869d4a:0x6e774b
    box(a,0,.552,-.137,3.01,.964,.032,evergreen,'grass')
    const gardenSeed=seed
    for(let k=0;k<6;k++)gardenFringe(a,[-1.468,-.106],[1.468,-.106],.029,.193,116,[evergreen,0xacaf78,0x6b8c41,0x567638,0x324729],()=>.091+.141*k)
    seed=gardenSeed
    gardenFringe(a,[-1.46,-.156],[1.46,-.156],.107,.296,156,[evergreen,0x748647,0x4c6433],()=>.857)
   }else if(i===0||j===0){
    const chair=group(.785,.022,-.767,-.419,a)
    porchSeat(chair,0,0,.73,ironwork,j?0x524c47:0x896e5a)
    if(i===1){
     for(let dx of [-.985,-.438]){
      post(a,dx,.262,-.366,.195,.498,0x793f33)
      box(a,dx,.557,-.366,.441,.177,.401,0x385533,'grass')
      for(let k=0;k<5;k++)post(a,dx+range(-.138,.138),range(.651,.838),-.315,.065,.108,pick([0x9e292c,0xe6bf63,white]))
     }
    }
   }
   sconce(q,x+1.852,bed-.417,.052)
  })
 }
 for(let i=0;i<3;i++){
  sash(q,[3.621,7.208,10.892][i],2.465,.023,i===0?2.31:1.587,1.617,i?2:3,[.42,.398,.147][i])
 }
 sconce(q,9.354,1.16,.077)
 // Secondary side elevations step back behind the dark central face.
 for(let s of [-1,1]){
  const x=s<0?-15.68:16.012,d=s<0?11.86:11.532,z=-2.417
  const width=Math.abs(x)-w*.5
  const r=group(x,0,z,s*pi*.5,q)
  box(q,x-s*width*.5,7.377,z-d*.5,width+.033,14.754,d,cedar,'side')
  box(q,x-s*width*.5,14.743,z-d*.5,width+.094,.104,d+.073,edge)
  box(q,x-s*width*.5,2.14,z-d*.5,width+.067,4.284,d+.053,metal,'tin')
  box(q,x-s*width*.5,8.547,z+.075,.218,.252,.139,edge)
  for(let level=0;level<3;level++){
   const y=levels[level]+1.39
   for(let dx of [5.128,6.657])sash(r,s*dx,y,.032,.786,1.47,1,.475)
   sconce(r,1.857*s,y-.172,.124)
  }
  for(let dx of [5.724,6.795]){
   box(r,dx*s,1.55,.051,1.068,2.827,.154,ironwork)
   box(r,dx*s,1.564,.15,.971,2.652,.092,0x45494f,'glass')
   beam(r,[dx*s+.421,.972,.229],[dx*s+.421,1.518,.229],.026,cream)
  }
  box(r,3.378*s,4.172,.467,6.882,.276,1.593,0x33383d)
  for(let u of [1.257,5.967])beam(r,[u*s,4.928,.046],[u*s,4.231,1.221],.039,ironwork)
 }
 // The east number projects over a recessed entrance. The west canopy
 // runs across four tall office lights and a walk-through corner.
 box(q,14.916,4.198,-2.085,4.212,.314,1.268,ironwork)
 decal(q,14.704,4.494,-1.431,3.202,.471,'203 FITZROY','rgba(0,0,0,0)','#f6f4eb')
 for(let x of [13.163,15.876]){
  beam(q,[x,5.256,-2.371],[x,4.291,-1.445],.038,ironwork)
  sconce(q,x,3.741,-2.349)
 }
 box(q,-7.051,4.127,-.893,17.737,.388,2.478,ironwork)
 box(q,-7.052,3.905,-.871,17.734,.068,2.407,0x655648,'wood')
 box(q,-15.754,2.026,.084,.191,3.966,.248,ironwork)
 const entry=group(-14.201,0,-1.454,0,q)
 box(entry,0,2.014,-.336,2.739,3.91,1.044,cedar,'side')
 box(entry,0,1.929,.211,1.943,3.567,.239,ironwork)
 for(let dx of [-.445,.445]){
  box(entry,dx,1.602,.36,.838,2.752,.102,0x292e32,'glass')
  box(entry,dx,3.346,.36,.839,.535,.096,0x353b40,'glass')
  beam(entry,[dx+.258,.96,.468],[dx+.258,1.558,.468],.022,cream)
 }
 decal(entry,-.464,1.971,.427,.685,.159,'HOUSING UNIT','#27292a','#ebe8db')
 decal(entry,-1.198,1.749,.211,.392,.223,'CMHA','#203651')
 const lights=[-10.883,-7.394,-3.746,-.117]
 for(let x of lights){
  box(q,x,2.065,.126,1.587,3.474,.244,0x23272b)
  for(let dx of [-.359,.359]){
   box(q,x+dx,1.593,.261,.647,2.418,.064,0x2c333d,'glass')
   box(q,x+dx,3.285,.261,.65,.873,.064,0x3c454e,'glass')
  }
  for(let i=0;i<4;i++)box(q,x-.459+i*.306,2.393,.304,.009,2.692,.012,0x4a555f)
  box(q,x,.334,.275,1.707,.087,.228,edge)
 }
 for(let [x,len] of [[-12.34,1.173],[-9.141,1.934],[-5.561,2.04],[-1.947,2.072],[.997,.754]]){
  box(q,x,2.052,.121,len,3.693,.179,0x604533,'wood')
  for(let s of [-1,1])box(q,x+s*len*.368,2.054,.245,.05,3.676,.095,0x87593f,'wood')
  for(let n=0;n<34;n++)box(q,x,.297+n*.107,.312,len,.066,.071,pick([0xad724b,0xc48257,0xb77852,0xb47450]),'wood')
  if(x>-12)sconce(q,x,2.534,.409,.578)
 }
 const plate=group(-12.294,0,.457,0,q)
 box(plate,0,2.621,0,1.653,.833,.116,0x222427)
 sign(plate,0,2.618,.066,1.629,.798,'#222531',(g,t)=>{
  g.fillStyle='#4c97a6';g.fillRect(.058,.112,.504,.537)
  g.strokeStyle='#d2e8df';g.lineWidth=.012;g.beginPath()
  g.moveTo(.106,.153);g.lineTo(.51,.606);g.moveTo(.272,.273);g.lineTo(.443,.172);g.stroke()
  g.fillStyle='#d8c275';g.beginPath();g.moveTo(.075,.625);g.lineTo(.301,.35);g.lineTo(.47,.625);g.fill()
  t('Canadian Mental',1.078,.296,.113,.965)
  t('Health Association',1.1,.453,.108,.983)
 })
 box(plate,-.432,3.421,.124,.193,.152,.327,0xefece6).rotation.x=.294
 // Paired pavers on the west lawn, beside the walk to the glass doors.
 const grass=(x,z)=>.129+.163*softstep(114.949,108.297,z)*softstep(49.889,56.024,x)*softstep(80.34,73.882,x)
 gardenSurface(p,45.259,81.523,100.241,114.927,(x,z)=>[grass(x,z),.061+.093*Math.sin(1.25*x+z),0,.038])
 for(let i=0;i<13;i++)for(let x of [46.174,48.206]){
  box(p,x+range(-.066,.066),.127,114.346-.704*i,.476,.085,.327,0xd1cdbf,'cement').rotation.y=range(-.12,.066)
 }
 apronLot(p,49.235,50.766,104.286,114.981,0xd8d9d2,'cement',.165)
 apronLot(p,47.873,50.993,98.146,104.286,0xd1cec5,'cement',.167)
 for(let i=0;i<6;i++)box(p,50.025,.164,105.667+i*1.448,1.479,.015,.015,0x9a958c)
 privacyPanels(p,44.984,98.216,0,4.11,2.163,0xad9478)
 const palette=[0x927038,0x877144,0xb89c62,0xccb370,0xa9834c]
 for(let j=0;j<12;j++)fountainGrass(p,49.045,106.75+j*.647,range(1.067,1.581),.527,palette,206)
 gardenFringe(p,[49.021,106.835],[49.021,113.923],.277,.364,265,[0x485025,0x80793a,0xa8a55e],grass)
 for(let [x,z,w,h,c] of [[54.083,109.275,.721,3.454,0x495923],[61.677,110.39,.552,2.975,0x526128],[76.964,109.195,.921,2.974,0x344925]]){
  post(p,x,grass(x,z)+.003,z,.628,.041,0x46372d,'wood')
  onSite(p,x,z,(u,s)=>tree(u,s,h,w,c,19,.472))
 }
 for(let x of [58.389,71.564])stackCones(p,x,110.354,.677,1.822,0x526e68)
 for(let x of [52.373,55.789,56.581,59.282,60.039,63.847,65.964,66.648,78.051,78.646,79.387]){
  fountainGrass(p,x,x<70?107.822:106.416,1.462,.585,palette,148)
 }
 for(let x of [54.161,62.123,79.557])hydrangea(p,x,x<70?108.052:106.848,.814,.57,0x43512b,[0xb66666,0xd87970,0x9d595b])
 for(let x of [57.968,64.798,77.419])plant(p,x,107.924,.672,1.723,0x392834)
 gardenFringe(p,[51.53,108.129],[66.487,108.204],.541,.416,425,[0x627526,0x72632b,0x8a8546],grass)
 for(let x of [52.691,55.671,56.184,58.633,59.942,60.497,63.423,64.123,65.267,66.004,66.762,78.477,79.196,80.443]){
  fountainGrass(p,x,x<70?107.326:105.872,range(1.44,1.838),.581,palette,217)
 }
 for(let x of [78.512,79.231,79.914])hydrangea(p,x,105.816,.614,.527,0x454123,[0xbd764e,0xc4897b])
 // Narrow path runs around the return, then follows the side wall.
 const bend=[[75.986,114.965],[77.016,113.356],[79.613,111.403],[80.536,110.456],[80.994,109.087],[81.427,106.932],[81.589,104.442],[81.675,98.427],[81.614,96.811]]
 for(let i=1;i<bend.length;i++){
  const [x,z]=bend[i-1],[u,t]=bend[i]
  face(p,[[x-.839,.157,z],[x+.839,.157,z],[u+.839,.157,t],[u-.839,.157,t]],0xd3d4d3,'cement')
 }
 apronLot(p,81.588,90.237,76.809,114.981,0x918e8c,'road',.049)
 apronLot(p,63.607,81.594,76.803,92.619,0x898685,'road',.048)
 privacyPanels(p,90.218,110.977,pi*.5+.019,34.057,1.644,0x998d80)
 privacyPanels(p,63.678,76.83,0,25.823,1.804,0x998165)
 for(let i=0;i<8;i++)box(p,66.461+i*2.879,.062,79.382,.079,.015,5.082,0xd3ccb8)
 park(p,83.419,82.228,.115,0xe9eae6,1)
 park(p,80.036,80.373,-.072,0x313b46,3)
 walkLot(p,45.353,89.45,77.07,115.184)
 seed=save
}
