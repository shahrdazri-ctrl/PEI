// Street View source: Lattice beside 249 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=7.5&pitch=-2.5&fov=26.35
// Narrow covered way at 249. The lattice ends at the peeling post,
// leaving the outer tread and the apron clear of the door swing.
{
 const p=group(289.338,0,111.038,-.014,euston)
 const cream=0xe4dfd5,bleach=0xaaa19a,board=0x8e8278
 // Return siding and three separate runs of tread boards.
 box(p,.628,1.678,.623,.137,2.396,1.379,0xbfc3c6,'side')
 box(p,.541,1.714,.635,.053,.051,1.36,0x82786e,'wood')
 for(let z of [.236,1.054])box(p,.544,1.226,z,.058,.947,.097,cream,'wood')
 for(let s of [-1,1]){
  box(p,s*.483,.614,.656,.084,.223,1.395,board,'wood')
  box(p,s*.473,.574,1.616,.093,.103,.604,0x745f51,'wood')
  box(p,s*.496,1.754,1.245,.093,2.134,.11,cream,'wood')
  box(p,s*.495,2.72,1.244,.111,.091,.12,aluminium)
 }
 for(let j=0;j<11;j++)box(p,0,.696,.059+j*.124,1.083,.048,.122,pick([bleach,0x999086,0x93877d]),'wood')
 box(p,.002,.654,1.386,1.105,.126,.047,0xb6aaa1,'wood')
 for(let i=0;i<4;i++){
  const z=1.466+.123*i
  for(let s of [-1,1])post(p,s*.465,.611,z,.005,.006,iron)
  box(p,.01,.589,z,1.092,.041,.119,pick([bleach,0xaca49b,0xb4aca6]),'wood')
 }
 // Screen door, blue sticker on the lower light and brass latch.
 const door=group(.101,.761,.001,0,p)
 box(door,0,.993,-.039,.966,2.025,.146,0x413b37)
 box(door,0,1.007,.039,.861,1.978,.041,0xd6d3c9)
 for(let s of [-1,1]){
  box(door,s*.466,1,.073,.074,2.037,.118,cream,'wood')
  box(door,s*.417,1,.079,.019,1.992,.053,0xb5b1a8)
 }
 for(let [y,h,col] of [[.761,.612,0x283232],[1.482,.748,0x192631]]){
  box(door,0,y,.072,.693,h,.025,col,'plain')
  for(let a of [-1,1])box(door,a*.351,y,.092,.014,h,.013,0xb0ac9f)
 }
 box(door,0,1.086,.08,.733,.053,.042,cream)
 box(door,0,.238,.079,.754,.349,.042,0xc4c2b7)
 box(door,0,.036,.109,.848,.039,.068,aluminium)
 box(door,-.31,1.007,.098,.073,.082,.008,0x1d477e)
 box(door,-.31,1.031,.105,.072,.027,.006,white)
 box(door,-.402,.864,.127,.034,.196,.038,brass)
 box(door,-.427,.887,.167,.102,.02,.035,brass)
 // Lattice cut off on the diagonal rows at the top and bottom.
 const panel=group(-.584,0,.002,-pi/2+.022,p)
 shopLattice(panel,0,1.207,.637,2.159,0,0xb8b6aa,.179)
 box(panel,.615,1.534,-.02,1.227,.062,.041,0x8b857e)
 box(panel,.61,2.778,0,1.252,.075,.068,cream)
 box(panel,.009,1.712,0,.084,2.205,.086,zinc)
 box(panel,1.232,1.711,0,.109,2.203,.103,bleach,'wood')
 for(let j=0;j<58;j++){
  const h=range(.846,2.657)
  box(panel,1.287,h,range(-.04,.041),.006,range(.014,.123),range(.006,.033),
   pick([0x716059,0x868081,0x70675d,0xd8d2cc]))
 }
 // Shallow pitched cap, number and narrow fascia.
 const canopy=group(-.118,2.99,.669,0,p)
 canopy.rotation.x=.11
 box(canopy,0,0,0,1.347,.072,1.56,0x474a50,'roof')
 box(canopy,0,-.106,0,1.324,.136,1.533,0x756f69,'wood')
 for(let a of [-1,1])box(canopy,.653*a,-.107,.01,.052,.139,1.551,white)
 box(canopy,0,-.117,.768,1.364,.152,.066,cream)
 box(canopy,0,-.079,.809,1.368,.051,.035,aluminium)
 box(canopy,0,-.056,.812,1.371,.019,.045,white)
 box(p,-.565,2.668,1.354,.263,.134,.044,0x686662)
 decal(p,-.565,2.668,1.381,.252,.128,'249','#69665f','#f4f2e9')
 // Loose boards and a folded blue object by the jamb.
 for(let j=0;j<3;j++){
  const x=-.266-.039*j
  entranceBoard(p,[x,.719,.632+j*.045],[-.548,2.181-j*.081,.181+j*.153],
   .052,.03,pick([0x886241,0x765236,0xab9274]))
 }
 for(let i=0;i<3;i++)box(p,.327,.744+.039*i,.571,.319,.043,.307,
  pick([0x1b2542,0x1c2b48,0x152135])).rotation.y=.172*i
 recordParcel(p,0,.951,1.257,1.933,false,1)
}
