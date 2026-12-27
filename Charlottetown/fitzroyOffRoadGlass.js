// Street View source: Spare tire by the curb (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=162&pitch=-9&fov=58.06
// Long rear side windows and short front doors with exposed hinges,
// dark window channels, paired mirrors and blades against the windscreen.
{
 const windshield=group(0,1.531,.363,0,q)
 windshield.rotation.x=-.409
 box(windshield,0,.013,-.026,1.629,.768,.127,red,mat)
 box(windshield,0,.009,.029,1.542,.661,.066,ink)
 box(windshield,0,.006,.062,1.473,.606,.022,0x4b6674,'displayGlass')
 for(let s of [-1,1]){
  const side=group(s*.778,0,0,s*pi*.5,q)
  // Coordinates of the side wall run from rear to front on both doors.
  function panel(z,y,o,len,h,d,c,m='plain'){
   return box(side,-s*z,y,o,len,h,d,c,m)
  }
  function roundGlass(z,y,d,w,h,r,t,m){
   const pts=[]
   for(let j=0;j<4;j++){
    const u=(j===0||j===3?1:-1)*(w*.5-r),v=(j<2?1:-1)*(h*.5-r)
    for(let i=0;i<=5;i++){
     let a=(j+i/5)*pi*.5
     pts.push([-s*z+u+r*Math.cos(a),y+v+r*Math.sin(a),d])
    }
   }
   face(side,pts,t,m)
  }
  roundGlass(-1.165,1.486,.046,1.093,.562,.075,ink,'plain')
  roundGlass(-1.165,1.487,.053,1.044,.502,.056,0x192330,'displayGlass')
  const pt=(z,y,x)=>[-s*z,y,x]
  const trapezoid=(x,a,b,h,k,c,m)=>face(side,[pt(a,h,x),pt(b,h,x),pt(b-.272,k,x),pt(a-.004,k,x)],c,m)
  trapezoid(.018,-.604,.538,1.067,1.856,red,mat)
  trapezoid(.039,-.556,.497,1.118,1.804,ink)
  trapezoid(.046,-.527,.452,1.155,1.77,glass,'glass')
  panel(-.042,.839,.034,1.098,.611,.061,lip)
  panel(-.051,.843,.064,1.063,.568,.026,lit,mat)
  panel(-.355,1.107,.086,.264,.036,.053,ink)
  panel(-.471,1.109,.11,.029,.033,.014,alloy)
  post(side,.364*s,1.021,.085,.018,.037,alloy).rotation.x=pi*.5
  for(let y of [.708,1.041]){
   panel(.522,y,.067,.123,.064,.054,red)
   post(side,-.485*s,y,.112,.014,.092,gun)
   for(let z of [.488,.551])post(side,-s*z,y,.101,.009,.01,0x3b2929).rotation.x=pi*.5
  }
  // The mirror projects from a diagonal arm just behind the windscreen.
  beam(side,pt(.322,1.152,.056),pt(.277,1.349,.193),.023,ink)
  panel(.339,1.378,.235,.111,.16,.192,ink)
  panel(.278,1.379,.232,.016,.132,.157,0x5f7481,'glass')
  panel(.352,1.492,.235,.092,.051,.172,0x262830)
  panel(.346,1.267,.235,.087,.048,.147,ink)
  // The black window seal continues across the top of the panel.
  panel(-.031,1.824,.035,.712,.044,.026,lip)
  panel(-.576,1.482,.036,.027,.69,.024,gun)
  let a=s*.362
  beam(windshield,[a+.225,-.356,.099],[a-.037,-.182,.103],.011,ink)
  beam(windshield,[a-.306,-.147,.097],[a+.152,-.218,.093],.014,ink)
  post(windshield,a+.218,-.346,.104,.027,.026,ink).rotation.x=pi*.5
 }
 // The spare wheel hides most of the lower tailgate.
 span(0,1.468,-1.84,1.409,.603,.062,ink,'plain')
 span(0,1.503,-1.874,1.364,.519,.031,0x202431,'displayGlass')
 span(0,.841,-1.818,1.244,.606,.077,red)
 span(0,.721,-1.857,.623,.244,.109,shadow,'plain')
 span(0,1.25,-1.91,.388,.056,.069,0x872421)
 for(let s of [-1,1]){
  span(.713*s,.914,-1.832,.182,.266,.092,ink,'plain')
  span(.713*s,.927,-1.885,.148,.204,.035,0x8e121b)
  span(.714*s,.891,-1.911,.108,.051,.017,0xc08277)
  span(.798*s,.923,-1.795,.033,.158,.148,0x4a1a1b)
 }
}
