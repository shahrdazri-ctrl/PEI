// Street View source: Ochre terrace (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=2ZjCMGicLt4i3l_Yfx7VZQ&heading=155&pitch=0&fov=100
// Both groups have four front doors, but different panel widths and offsets.
{
 for(let kind=0;kind<2;kind++){
  let w=kind===0?8.497:6.291,d=kind===0?9.035:10.187
  for(let i=0;i<4;i++){
   const which=kind===0?(i%2===0?1:-1):i%2===0?1:-1
   const s=(kind===0?27.778:77.533)+w*i
   const x=(kind===0?-2.131:-2.917)-(kind?.348:.427)*i
   const p=home(s,x,-1,kind?.054:.046)
   let b=(kind===0?[.177,.427,.431,.621]:[.124,.263,.442,.62])[i]
   const height=(kind===0?5.707:5.763)+b
   const col=kind?0xf4ebdb:i===0?0xe0c295:i===1?0xd7b785:0xe4be85
   house(p,w+.031,d,height,1.764,col,true,0x89847e,Math.max(.029,b-.147))
   const doorX=(w*.5-(kind?1.565:.805))*which
   door(p,doorX,b,.007,0xf6f3e8)
   const q=group(doorX,b,0,0,p)
   for(let j of [-1,1])box(q,j*.512,1.056,.108,.061,2.179,.161,white)
   for(let j of [-1,1]){
    box(q,j*.107,1.329,.139,.021,.976,.017,white)
    box(q,0,1.329+j*.239,.139,.66,.018,.017,white)
    box(q,j*.167,.407,.123,.269,.516,.014,0xe4e1d6)
    box(q,j*.167,.407,.13,.221,.466,.019,white)
   }
   let xx=-.816*which
   box(q,xx,1.891,.132,.119,.188,.192,0x454244)
   post(q,xx,1.859,.217,.071,.134,0xceb395,'lamp')
   post(q,xx,1.941,.216,.096,.034,0x373538)
   luminaire(q,xx,1.885,.338)
   if(kind===0){
    label(q,0,2.195,.066,.105,.113,String(1+i*2),'#e1bb83','#2a2721')
    box(q,xx,1.088,.158,.436,.204,.158,0x454441)
    box(q,xx,1.211,.179,.485,.037,.221,0x2e3033).rotation.x=.23
    for(let a=0;a<2;a++)for(let y of [1.429,4.22])pane(p,which*(-w*.5+1.572+3.137*a),b+y-0.092,.036,1.768,1.361,2,white,true)
    const depth=i===3?1.038:.718
    for(let j=0;j<6;j++)box(p,doorX,b-.064,.077+j*depth/6,1.692,.089,depth/6-.008,0x998b73,'wood')
    for(let k=0;k<(i===3?3:1);k++){
     box(p,doorX,b-.242-.151*k,depth+.123+k*.245,1.659,.133,.25,0x918272,'wood')
    }
    for(let dir of [-1,1])box(p,doorX+dir*.699,b*.5,.332,.147,b,.662,0x6d5848,'wood')
    box(p,-which*1.453,.078,.664,5.501,.164,.162,0x87654c,'wood')
    if(i===0){
     let q=group(-w*.5,0,-d*.5,-pi/2,p)
     pane(q,.236,1.896,.043,1.008,1.382,1,white,true)
     drain(p,-w*.5+.087,height)
    }
    if(i>=2)for(let k=0;k<6;k++)patch(p,doorX,.957+k*.646,.527,.524,0x918875,'cement',.031)
   }else{
    for(let y of [1.391,4.257])pane(p,-which*w*.248,b+y,.021,.918,1.392,1,white,true)
    pane(p,doorX,b+4.257,.021,.942,1.392,1,white,true)
    for(let k=0;k<9;k++)patch(p,doorX+range(-.04,.04),.421+k*.597,.501,.487,0xb7aea3,'cement',.041+k*.00012)
    for(let k=0;k<3;k++)box(p,doorX,b*.82-.143*k,.122+.176*k,1.107,.158,.212,0x948e83)
    if(i===0||i===3)drain(p,(i===0?-1:1)*(w/2-.082),height)
    box(p,0,.152,.112,w-.312,.153,.138,0xa69376)
   }
  }
 }
 let entrance=home(59.213,-5.641,-1,-.053)
 house(entrance,2.528,5.97,2.587,.653,0xdbbc86,true,0x786b56)
 door(entrance,-.511,.298,.021,white)
 box(entrance,-.511,1.327,.168,.9,2.016,.047,white)
 lightFixture(entrance,.084,2.36)
 patch(root,-4,-59.493,14.113,3.575,0xced2bf,'lot',.023)
 patch(root,-4.173,-71.427,14.473,5.651,0xc7bcb5,'lane',.034)
 patch(root,-4.726,-102.873,14.317,6.215,0xb1a89d,'lane',.023)
 for(let k=0;k<3;k++)box(root,-11.292,.172,-100.513-k*1.967,.185,.316,1.811,0x978c7c)
 // Blue three-storey apartment block set behind entrance parking.
 const p=home(27.889,-18.277,-1,-.052)
 house(p,25.334,15.027,9.277,1.596,0x9bbbd3,true,0x70727a)
 for(let level=0;level<3;level++)for(let x of [-5.183,1.127,7.061]){
   for(let t of [-.613,.613])pane(p,x+t,1.576+level*2.886,.034,.72,1.496,1)
   for(let i of [-2.23,1.888])box(p,i+x,2.591+level*2.923,.089,.256,.131,.102,iron)
 }
 const left=group(-12.674,0,-7.513,-pi/2,p)
 // Queen Street side. The light stair tower intersects both gables.
 for(let y of [1.576,4.462,7.349])for(let u of [1.113,5.741])pane(left,u,y,0,1.602,1.472,2)
 {
  const save=seed
  const tower=group(-2.526,0,.737,0,left)
  box(tower,0,4.623,-.526,4.97,9.25,1.066,0xe2e1d9,'side')
  for(let a of [-1,1])box(tower,a*2.492,4.663,-.354,.113,9.307,.831,white)
  gable(tower,4.97,2.064,9.254,1.68,0xe2e1d9,0x626b71,[[-2.485,0],[2.485,1.68],[2.485,0]])
  box(tower,1.396,5.211,.091,.424,.22,.128,iron)
  for(let y of [4.55,7.268])pane(left,-6.183,y,.018,1.424,1.398,2)
  door(left,-5.956,.144,.087)
  for(let x of [-6.852,-5.098])post(left,x,.192,.593,.071,.433,stone)
  drain(left,-.131,9.26)
  const laneSide=group(0,0,-15.031,pi,p)
  for(let y of [1.606,4.482,7.346])for(let x of [-9.41,-3.142,3.03,9.52])pane(laneSide,x,y,.019,1.473,1.492,2)
  seed=save
 }
 for(let x of [-11.646,-8.466]){
  post(p,x,1.031,1.013,.036,2.062,white)
  box(p,x,2.018,1.042,.081,.048,2.141,white)
 }
 box(p,-10.047,2.039,1.011,3.193,.091,.073,white)
 fence(p,-10.147,3.256,2.339,3.256,.924,0x77634c)
 // Red building across the strip of grass by the poplars
 let red=home(90.728,-23.287,-1,-.036)
 // The driveway rises behind the blue apartment. The planted bank
 // and paths up to this foundation are in queenApartmentLane.js.
 red.position.y=2.181
 box(red,0,-1.088,-17.353,18.334,2.192,34.712,0x98948c,'cement')
 house(red,18.337,34.715,8.167,4.805,0x953835,false,0x42564a)
 for(let a of [-1,1]){
   let end=group(9.162*a,0,-17.35,pi*.5*a,red)
   if(a===-1){
    // INCLUDE queenApartmentEntry
    for(let j=0;j<84;j++)r()
    continue
   }
   for(let j=0;j<7;j++){
    for(let y of [1.554,4.307,6.998])pane(end,-14.25+j*4.788,y,.039,1.654,1.218,2)
    if(j===3){door(end,.117,.182,.103);porchRoof(end,0,2.64,3.723,2.096,.49)}
   }
 }
 for(let x of [-6.387,-2.571,2.571,6.387])for(let y of [1.554,4.307,6.998])pane(red,x,y,.039,1.515,1.218,2)
 pane(red,0,8.849,.04,1.462,.8,2)
}
