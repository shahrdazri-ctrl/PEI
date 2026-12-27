// Street View source: Pond garden (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ivDH_gYYyrv-45NDYt8oQw&heading=335&pitch=-2&fov=91.88
   {
    // Paving fans out from the gate by the vines. The lane to the east
    // narrows at the planted island and widens onto Pond.
    apronLot(p,-243.313,-222.396,32.214,57.883,0xd1b89d,'washed',.026)
    apronLot(p,-241.934,-221.761,30.177,43.698,0xded7c5,'paving',.034)
    apronLot(p,-244.755,-240.451,25.432,46.917,0xe7d3c9,'paving',.036)
    apronLot(p,-224.191,-201.242,40.21,54.414,0xd5b89d,'washed',.0247)
    apronLot(p,-222.671,-216.903,47.838,57.724,0xd7b8a0,'washed',.024)
    apronLot(p,-216.882,-201.053,47.686,64.837,0xbda68e,'washed',.0216)
    gardenSurface(p,-224.113,-201.917,50.372,66.67,(x,z)=>{
     let t=T.MathUtils.smoothstep(z,50.753,63.867),ctr=-218.218+11.114*t
     let radius=4.886-1.861*t
     let edge=1-T.MathUtils.smoothstep(Math.abs(x-ctr),radius,radius+1.991)
     let meadow=T.MathUtils.smoothstep(z,54.31,58.426)*(1-T.MathUtils.smoothstep(x,-215.268,-211.448))
     return [.029+.013*meadow,Math.max(edge,.963-meadow),edge*1.024,.801]
    },.426)
    for(let x of [-242.968,-240.116,-236.674]){
     let z=x===-242.968?32.313:38.744
     for(let k=0;k<17;k++){
      let a=range(-1.056,1.013)
      patch(p,x+a,z+range(-3.828,3.733),range(.093,.391),range(.117,.361),0xaa8564,'lot',.0384+k*.0001)
     }
    }
    // Small scattered weeds and exposed pale patches in the gravel.
    for(let j=0;j<14;j++){
     let x=range(-241.826,-226.718),z=range(44.873,57.381)
     let pt=k=>[x+range(.633,1.22)*Math.cos(k*pi/4),.028+.00006*j,z+range(.267,.794)*Math.sin(k*pi/4)]
     face(p,Array.from({length:8},(_,i)=>pt(i)),pick([0xedddc8,0xe0c9b2,0xd5b192]),'washed')
    }
    // Move the cable line at the crossing out to the edge of the grass.
    powerRun(p,[[-241.779,60.671,9.943,null],[-244.08,44.68,10.834],[-246.523,15.98,10.81,null]],[6.119,6.77,7.357,8.022],.497)
    for(let u of [-242.867,-243.778]){
     beam(p,[-244.052,6.547,44.751],[u,.031,48.337],.014,0x514d43)
     beam(p,[u,.045,48.337],[-244.072*.247+u*.753,1.612,47.448],.037,0xf3d174)
    }
    let planted=group(-216.118,0,59.113,.288,p)
    for(let k=0;k<4;k++){
     let len=5.325-k*.278
     for(let j=0;j<9;j++){
      let u=(j-4)*len/9
      box(planted,u,.169+k*.191,.121+.076*k+range(-.059,.041),len/9-.018,.184,.428,pick([0xb58461,0xb39a7d,0x94593e,0xca9171]),'cement').rotation.y=range(-.081,.081)
     }
     for(let s of [-1,1])box(planted,s*len/2,.176+k*.192,-.603,.347,.191,1.298,0xb68061,'cement')
    }
    box(planted,0,.347,-.699,4.623,.648,1.578,0x79523b,'wood')
    for(let u of [-2.144,-1.611,-.817,.407,1.263,2.02])plant(planted,u,-.631,.539,range(1.141,1.648),pick([0x894546,0xa8854d,0x6c792e]))
    floweringBorder(planted,[[-2.029,-.062],[2.364,-.228]],.747,.712,0x576b34,[0xd9a283,0xa14d4e,0xbf8379,0xfae0ce])
    plant(p,-215.479,58.92,1.793,5.161,0x737c2c)
    for(let j=0;j<6;j++){
     plant(p,-216.408-.315*j,61.817+.611*j,.578,1.887,pick([0x49632d,0x6c712f,0x794431]))
    }
    for(let i=0;i<37;i++){
     const x=range(-225.153,-212.024),z=range(55.478,65.263)
     if(x>-216.913&&z<57.166)continue
     gardenFringe(p,[x,z],[x+.331,z+.192],.127,range(.112,.204),21,[0x667328,0x898342,0x605b2b])
    }
    // A slatted bench with matching concrete pots either side.
    let seat=group(-229.267,.023,63.737,-.046,p)
    for(let s of [-1,1]){
     let end=group(s*.782,0,0,0,seat)
     for(let k of [-1,1]){
      post(end,0,.222,k*.194,.035,.42,0x23292f)
      box(end,0,.032,.193*k,.163,.042,.177,iron)
     }
     beam(end,[0,.355,-.222],[0,.989,-.348],.046,iron)
     box(end,0,.376,-.017,.11,.082,.552,0x303035)
     beam(end,[0,.607,-.259],[0,.61,.191],.031,iron)
     beam(end,[0,.412,.192],[0,.622,.191],.027,iron)
     let pot=group(.497*s,0,.042,0,end)
     box(pot,0,.208,0,.522,.371,.472,0x43372d,'wood')
     box(pot,0,.354,0,.579,.088,.516,0x3c342b)
     floweringBorder(pot,[[-.236,.056],[.147,.083],[.183,-.107],[-.19,-.117]],.416,.238,0x6a7c2f,[0x8c383b,0xd1935f,0xe9dbad])
    }
    for(let k=0;k<5;k++){
     box(seat,0,.427,-.161+k*.088,1.915,.051,.079,0xb6a17c,'wood')
     box(seat,0,.562+k*.088,-.262-k*.016,1.896,.078,.059,0xc1a779,'wood').rotation.x=-.177
    }
    shade(seat,0,.089,3.139,1.561)
    for(let [x,z,angle,t,k] of [[-231.396,37.914,1.902,0x1d2327,3],[-234.783,55.623,.242,0xf6f4ef,0],[-231.934,55.825,.186,0x252528,0],[-229.234,55.784,.203,0x294999,0],[-226.567,55.137,.231,0x2763a3,2],[-215.149,46.819,.017,0x171b21,1],[-212.431,46.871,.034,0x595c60,3],[-209.596,46.76,-.093,0x962431,3]]){
     park(p,x,z,angle,t,k)
    }
    // INCLUDE movingTruck
   }
