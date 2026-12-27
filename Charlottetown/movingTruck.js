// Street View source: MacQueen’s (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=QIJ8BfUeqqwOTdhEV20e6w&heading=29&pitch=0&fov=94.57
    {
     const silver=0xadada9,ruby=0x953325
     function axle(q,x,z){
      for(let s of [-1,1]){
       let tire=group(s*x,.512,z,0,q)
       for(let [a,w,r,c] of [[0,.373,.502,0x272425],[.187,.062,.276,silver],[.221,.049,.197,0x74736d],[.241,.097,.103,0x9b9c97]]){
        post(tire,s*a,0,0,r,w,c).rotation.z=pi/2
       }
       for(let i=0;i<7;i++)post(tire,s*.234,.159*Math.sin(i*tau/7),.159*Math.cos(i*tau/7),.034,.043,0xbabcb8).rotation.z=pi*.5
      }
     }
     function boxTrailer(q,L){
      box(q,0,.869,0,1.686,.337,L-.138,0x333639)
      box(q,0,2.544,0,2.572,2.811,L,0xf6f7f3)
      box(q,0,3.968,0,2.629,.134,L+.058,silver)
      for(let s of [-1,1]){
       box(q,s*1.261,1.149,0,.111,.221,L+.012,0xa3a29c)
       for(let z of [-1,1])box(q,s*1.252,2.566,z*L/2,.072,2.831,.086,0xc4c5c7)
       for(let j=0;j<Math.floor(L/.517);j++)box(q,1.334*s,1.143,-L/2+.36+j*.517,.024,.043,.233,j%2?white:ruby)
       for(let j=0;j<Math.floor(L/.891);j++)box(q,1.292*s,2.508,-L/2+.79+j*.891,.016,2.617,.016,0xdedbd7)
       box(q,s*.606,2.548,-L/2-.036,1.147,2.607,.048,0xebeae3)
       post(q,s*.187,2.511,-L/2-.089,.023,2.595,0x979994)
       for(let j=0;j<3;j++)box(q,s*.928,1.493+j*.93,-L*.5-.087,.352,.074,.059,silver)
       for(let j=0;j<3;j++)post(q,s*(.677+.145*j),1.047,-L*.5-.065,.065,.059,0xbd3021).rotation.x=pi/2
      }
      box(q,0,.972,-L*.5,2.394,.284,.144,0x53585a)
      shade(q,0,0,4.739,L*1.397)
      shade(q,0,0,4.884,L*1.082)
     }
     // The unhitched white van body beside the cedar hedge has a timber
     // step at its rear, a landing leg on both sides and no tractor.
     let cargo=group(-204.65,0,48.144,pi+.018,p),L=12.312
     boxTrailer(cargo,L)
     axle(cargo,1.039,-4.82);axle(cargo,1.039,-3.708)
     for(let s of [-1,1]){
      post(cargo,s*.729,.563,4.12,.093,1.092,0x272831)
      box(cargo,s*.729,.115,4.114,.476,.153,.429,iron)
      beam(cargo,[s*.719,.264,4.122],[s*.731,1.027,3.026],.048,0x353536)
     }
     for(let k=0;k<4;k++){
      let y=.184+k*.196,z=-L/2-1.611+k*.316
      box(cargo,0,y,z,1.213,.121,.352,0xbe8c5b,'wood')
      for(let s of [-1,1])box(cargo,s*.535,y/2,z,.089,y,.189,0x856042,'wood')
     }
     // Red-cab straight truck on the other side of the court.
     let truck=group(-235.491,0,43.673,-pi*.5+.064,p),len=8.291
     boxTrailer(truck,len)
     axle(truck,1.034,-2.224)
     axle(truck,1.02,5.919)
     const cab=group(0,0,len/2+.054,0,truck)
     box(cab,0,.977,1.288,1.722,.579,2.811,0x27272c)
     box(cab,0,1.364,.982,2.523,.855,1.79,ruby)
     box(cab,0,1.927,.841,2.374,1.479,1.528,ruby)
     box(cab,0,1.472,2.266,2.103,.613,1.171,ruby).rotation.x=.125
     box(cab,0,2.353,1.711,2.141,.786,.061,0x49606b,'glass').rotation.x=-.202
     box(cab,0,2.773,.942,2.483,.147,1.724,ruby)
     box(cab,0,1.32,2.873,1.07,.783,.126,silver)
     for(let j=0;j<6;j++)box(cab,0,1.048+j*.109,2.95,1.021,.073,.045,0x232527)
     box(cab,0,.814,2.959,2.36,.27,.161,0xb7b8b5)
     for(let s of [-1,1]){
      box(cab,s*1.174,2.321,.898,.068,.74,1.286,0x50606c,'glass')
      box(cab,s*.861,1.347,2.834,.431,.211,.056,0xf1e8d6)
      box(cab,s*1.091,1.811,.859,.239,.913,1.569,ruby)
      box(cab,s*1.222,1.756,.581,.066,.061,.244,0x181a1c)
      box(cab,s*1.103,.697,.591,.454,.291,1.172,0xbab9b7)
      box(cab,s*1.378,2.197,1.723,.162,.472,.122,0x2c2c2b)
      for(let y of [2.035,2.353])beam(cab,[s*1.144,y,1.376],[s*1.402,y,1.714],.024,0x32383b)
      let f=group(s*1.304,0,0,s*pi/2,truck)
      sign(f,0,2.427,0,8,2.309,'#eeefe9',(g,t)=>{
       t('ARMOUR',5.516,1.098,1.135,4.071,'#b42629','italic bold')
       t('TRANSPORTATION SYSTEMS',5.536,1.644,.217,3.823,'#2d3b6e')
       for(let k=0;k<2;k++){
        let y=.947+.391*k
        g.beginPath();g.moveTo(0,y);g.lineTo(1.994,y);g.lineTo(3.102,y+.946);g.lineTo(8,y+.946)
        g.strokeStyle=k?'#aa292d':'#1d3569';g.lineWidth=.163;g.stroke()
       }
      })
     }
    }
