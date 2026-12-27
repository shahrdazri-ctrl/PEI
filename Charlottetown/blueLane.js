// Street View source: Queen blue gable (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lgF838f8Mlw4eiS6FPN83A&heading=65&pitch=0&fov=100
  {
   // The same dark blue siding turns twice around this block. Match the
   // service gable and the brick courtyard back to their Pond elevations.
   const blue=0x486981,roofBlue=0x98a5af,iron=0x333338
   const barn=group(-209.027,0,8.848,pi+.016,p)
   house(barn,9.101,15.495,6.488,3.027,blue,false,roofBlue,.129,'tin')
   box(barn,0,.132,-7.75,9.21,.251,15.553,0xaaa296,'cement')
   serviceBay(barn,-2.521,.188,.038,2.896,2.831,0xe2e4e4,0)
   for(let u of [-3.364,-2.512,-1.646])box(barn,u,1.683,.231,.517,.23,.041,0x2f3134,'glass')
   for(let u of [.212,3.701]){
    let g=plazaDoor(barn,u,.106,.201,white)
    box(g,0,1.081,.124,.663,1.51,.027,0x33464a,'glass')
    box(g,0,1.564,.169,.741,.086,.049,white)
    box(g,0,.218,.143,.659,.312,.072,white)
   }
   for(let u of [-2.438,3.648])lightFixture(barn,u,3.47,.068)
   heatPump(barn,1.866,.488,.115)
   box(barn,2.209,1.883,.112,.093,2.029,.136,white)
   box(barn,1.172,2.92,.092,2.03,.092,.107,white)
   for(let s of [-1,1]){
    const end=group(4.555*s,0,-7.691,s*pi*.5,barn)
    for(let [x,w] of [[-5.38,1.718],[-1.791,.712],[1.413,.724],[5.27,1.939]])pane(end,x*s,5.121,.03,w,1.164,w>1?2:1)
    pane(end,.582*s,2.79,.047,2.931,.622,3)
    drain(end,-s*7.467,6.487)
    drain(end,s*7.213,6.496)
   }
   apronLot(p,-213.927,-201.628,3.306,10.067,0xab9785,'lot',.0227)
   borderPath(p,-212.712,8.863,-212.763,3.155,1.226,0xe3d0b8,.033)
   patch(p,-211.258,5.963,1.682,5.782,0xf9ebe0,'paving',.029)
   for(let [x,z,yaw,col,k] of [[-203.146,6.312,.052,0x23262f,4],[-205.777,5.999,-.076,0x292c33,0],[-208.679,6.079,.031,0x1e2428,3],[-215.927,6.416,.14,0xb4b8b7,4],[-218.412,8.713,pi+.11,0x234268,1],[-225.547,9.571,pi-.304,0x4d5a6e,1],[-227.009,12.854,1.349,0xa02a36,1],[-226.387,5.49,-1.405,0x1f2426,3]]){
    let c=park(p,x,z,yaw,col,k)
    if(x===-215.927||x===-205.777){
     let tail=group(0,0,k===4?-2.693:-2.459,0,c)
     box(tail,0,.79,.112,.067,1.137,.072,0x22272b)
     box(tail,0,.286,.193,.079,.073,.536,0x222223)
     for(let s of [-1,1]){
      box(tail,s*.363,1.339,-.217,.091,.079,.726,iron)
      for(let k=0;k<3;k++)box(tail,s*.364,1.412,-.447+.181*k,.081,.144,.074,0x343234)
     }
     box(tail,0,1.339,.066,.788,.078,.092,iron)
    }
   }
   apronLot(p,-229.353,-213.66,2.482,16.693,0xdac2a4,'washed',.02)
   apronLot(p,-221.531,-213.633,16.571,21.344,0xc9b195,'washed',.021)
   apronLot(p,-217.036,-213.614,16.239,24.981,0xbfaa93,'washed',.022)
   for(let j=0;j<6;j++)container(p,-215.021+range(-.145,.157),15.166+1.277*j,j%2?0x3a6177:0x29302b)
   let trailer=group(-221.39,0,16.558,.046,p)
   box(trailer,0,.593,0,2.101,.204,3.431,0x9e8e77,'wood')
   for(let s of [-1,1]){
    box(trailer,1.015*s,.652,0,.096,.241,3.447,0x93918a)
    post(trailer,1.044*s,.36,.339,.361,.196,0x222326).rotation.z=pi/2
    beam(trailer,[s*.983,.586,-1.711],[0,.552,-3.421],.067,0xa3a197)
   }
   for(let i=-2;i<=2;i++)box(trailer,i*.503,1.174,1.609,.062,1.139,.09,0x898579)
   for(let y of [1.162,1.66])box(trailer,0,y,1.616,2.118,.056,.081,0xaaa196)
   post(trailer,0,.351,-3.131,.043,.626,iron)
   let shed=frontage(p,-229.063,17.014,3.886,4.08,2.591,.602,0xd3d0c2,true,0x858790,.071,'tin')
   door(shed,-.925,.118,.023,0x963e2f)
   pane(shed,.797,1.424,.04,1.283,.798,2)
   pane(shed,.171,2.421,.017,2.483,.327,5)
   privacyPanels(p,-223.749,13.811,-pi*.5,9.861,1.762,0x957e68)
   for(let j=0;j<9;j++)plant(p,-217.443-.84*j,20.798+range(-.6,.46),.674,range(.631,1.361),pick([0x446328,0x6e832f,0x555925]))
   for(let j=0;j<4;j++)plant(p,-225.261-.856*j,16.422,1.07,range(1.481,2.564),0x596932)
   // Bin cage. Open shade, three pairs of green bins and a second row.
   let binYard=group(-198.833,0,6.254,-.033,p)
   for(let [x,z,r,l] of [[-2.026,0,0,4.145],[-2.025,.01,-pi*.5,4.488],[2.119,0,-pi*.5,4.48],[-2.021,4.469,0,4.149]]){
    cycloneFence(binYard,x,z,r,l,1.837)
    for(let u of [0,l])post(group(x,0,z,r,binYard),u,.966,0,.045,1.933,iron)
   }
   for(let j=0;j<6;j++)for(let k of [0,1]){
    const pt=binYard.localToWorld(v(-1.614+j*.658,.029,.432+k*2.729))
    bin(pt.x,-pt.z,k?0x252833:0x47673e,pt.y,summerW.rotation.y+university.rotation.y+.048)
   }
   for(let i=0;i<3;i++){
    let f=group(-1.694,.413,1.391+i*.643,0,binYard)
    box(f,0,0,0,.854,.799,.593,0x939790)
    box(f,0,.477,.023,.879,.127,.619,0xc6c7b5).rotation.z=-.179
   }
   // INCLUDE macqueens
   // INCLUDE pondGarden
  }
