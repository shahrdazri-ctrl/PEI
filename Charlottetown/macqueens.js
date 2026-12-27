// Street View source: MacQueen’s (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=QIJ8BfUeqqwOTdhEV20e6w&heading=29&pitch=0&fov=94.57
   {
    const darkBlue=0x506c7a,frame=0xe8e6dd
    const main=group(-215.133,0,41.212,-.015,p)
    const mw=15.036,md=16.643,high=7.442
    house(main,mw,md,high,3.119,darkBlue,false,roofBlue,.371,'tin')
    // South-facing gable, central attic slider, canopy and upper gallery.
    for(let x of [-5.906,-2.819,1.771,6.239]){
     pane(main,x,5.563,.042,1.343,1.45,2)
     if(x<0)pane(main,x,2.064,.022,1.522,1.653,2)
    }
    let cap=group(.604,7.482,.099,0,main)
    pane(cap,0,1.254,.031,2.685,1.921,3,frame)
    box(cap,0,.118,.624,5.149,.167,1.623,frame)
    apartmentRail(cap,0,.184,1.398,4.882,0,frame)
    for(let s of [-1,1]){
     apartmentRail(cap,s*2.461,.184,.736,1.345,pi*.5,frame)
     beam(cap,[s*2.467,-.241,0],[s*2.468,.075,1.411],.028,iron)
    }
    door(main,.013,.431,.041)
    pane(main,.781,5.833,.033,1.073,1.111,1,white,true)
    arcade(main,3.961,.072,3.28,3,[1],{base:.299,high:3.487,head:2.231,trim:frame})
    metalSoffit(main,.726,4.215,.084,13.942,0xd1d1c8,2.21)
    apartmentRail(main,0,4.291,2.198,14.929,0,frame)
    for(let x of [-7.247,-.278,3.309,7.219]){
     box(main,x,2.155,2.092,.154,4.062,.151,frame)
     box(main,x,3.969,2.107,.237,.342,.188,frame)
    }
    for(let y of [3.091,3.257]){
     for(let x of [1.283,2.861,4.197])box(main,x,y,2.371,1.551,.127,.123,0x594533,'wood')
    }
    for(let s of [-1,1])drain(main,7.466*s,7.438)
    // West face with pairs of glazed doors, a shop entrance and
    // a full-width walkway returning around the corner above.
    let retail=group(-mw/2,0,0,-pi*.5,main)
    for(let x of [-6.819,-4.392]){
     arcade(retail,x,.02,2.05,2,[],{base:.247,high:3.127,head:2.822,trim:frame,tint:0x131c24})
    }
    arcade(retail,-1.768,.059,2.087,2,[0],{base:.252,high:3.111,head:2.329,trim:frame})
    box(retail,-1.72,3.111,.228,2.136,.176,.129,0x775d42)
    channelLetters(retail,-1.716,3.112,.303,1.612,.137,'MacQueen’s','#f3e8ce')
    box(retail,-3.534,.162,.429,7.248,.188,.784,0xad9b86,'cement')
    door(retail,-2.763,4.274,.056,white,true)
    for(let j of [-5.317,-11.062,-14.438])pane(retail,j,5.418,.027,.942,1.194,1)
    heatPump(retail,-5.344,4.286,.12)
    box(retail,-2.928,4.133,1.155,10.312,.227,2.348,0xece8df)
    apartmentRail(retail,-2.891,4.25,2.218,10.271,0,frame)
    for(let x of [-7.981,-.556])box(retail,x,2.233,2.115,.138,3.776,.144,white)
    let east=group(mw/2,0,-md*.5,pi*.5,main)
    for(let x of [-6.671,-4.93,2.824,6.965]){
     pane(east,x,5.468,.041,1.372,1.348,2)
     if(x>-6.5)pane(east,x,2.281,.016,1.112,1.341)
    }
    let rear=group(.026,0,-md,pi,main)
    for(let j of [1.111,3.665,6.241]){
     pane(rear,j,4.707,.045,1.014,1.217,1)
     pane(rear,j,2.056,.067,1.122,1.154)
    }
    let highWindow=group(.407,0,.187,0,rear)
    box(highWindow,0,7.141,-.366,2.71,2.433,.841,darkBlue,'side')
    pane(highWindow,0,7.491,.107,1.074,1.221)
    pediment(highWindow,0,8.221,.137,2.943,.872,2.81,darkBlue,frame,roofBlue,'side',.157,'tin')
    drain(rear,7.281,7.336)
    // One roof run from the Queen gable to the main corner.
    let wing=group(-231.254,0,34.07,-.003,p)
    house(wing,17.392,9.291,6.544,2.383,0x4b6673,true,roofBlue,.292,'tin')
    let slope=Math.atan2(2.383,4.6455)
    for(let j=0;j<3;j++)for(let i=0;i<12;i++){
     let d=.291+(j+.5)*1.448
     let panel=group(-6.688+1.091*i,6.737+d*Math.sin(slope),-d*Math.cos(slope),0,wing)
     panel.rotation.x=slope
     box(panel,0,.021,0,1.084,.082,1.446,0xd0d5da)
     box(panel,0,.088,0,1.056,.057,1.412,0x273454,'glass')
     for(let x of [-.263,.011,.259])box(panel,x,.122,0,.011,.018,1.392,0x4f5e76)
    }
    for(let x of [4.292,4.716])post(wing,x,8.957,-4.597,.104,.832,0x858884)
    let dormer=group(6.203,0,-1.471,0,wing)
    box(dormer,0,7.492,-1.232,3.371,1.931,2.484,darkBlue,'side')
    pane(dormer,-.286,7.845,.047,.872,.835)
    gable(dormer,3.511,3.884,8.436,.872,blue,roofBlue,null,'tin')
    for(let x of [-5.641,-1.018,2.302,5.757]){
     door(wing,x,3.475,.027,0xe7e6db)
     if(x>0)pane(wing,x,1.637,.02,1.335,1.747,2)
     else door(wing,x,.168,.026,x===-5.641?0xa93d46:0x4c5765)
    }
    for(let x of [-5.022,-3.653,.759])pane(wing,x,4.838,.01,.842,1.483)
    heatPump(wing,-3.011,.388,.221)
    let sn=group(0,0,-9.302,pi,wing)
    for(let x of [-7.063,-2.404,2.723,6.669])pane(sn,x,4.914,.017,.707,.937)
    box(wing,.041,3.413,1.067,14.44,.206,2.164,0xdedbd2)
    apartmentRail(wing,.029,3.539,2.014,14.413,0,frame)
    for(let x of [-6.891,-3.291,.044,3.246,7.219])box(wing,x,1.657,1.987,.097,3.344,.104,0xdad7cd)
    // Upper rail and the exterior stairs descending to the cycle shop
    let stair=group(3.382,0,2.901,0,wing)
    for(let i=0;i<21;i++){
     let t=i/20,x=-2.434+4.869*t,y=.236+t*3.296
     box(stair,x,y-.05,0,.293,.119,1.184,0x8c7864,'wood')
     for(let s of [-1,1])box(stair,x,y+.487,.573*s,.03,.973,.031,frame)
    }
    for(let s of [-1,1])for(let y of [-.106,1.183])beam(stair,[-2.573,y,.584*s],[2.564,y+3.587,.584*s],y>0?.052:.084,frame)
    box(wing,6.724,3.467,2.781,1.922,.137,1.628,frame)
    // Low red creeper hangs from the rail and climbs the near corner.
    for(let j=0;j<43;j++){
     let x=-6.777+j*.249,z=2.077
     let low=3.321-.57*Math.sin(x*2.32)-.34*Math.cos(x*3.971)
     for(let h=low;h<4.065;h+=.392)onSite(wing,x+range(-.153,.172),z+.035,(X,S)=>spray(X,h,-S,.379,.374,.365,pick([0x752a24,0x5e2f20,0x844a27,0x455227])))
    }
    let side=group(-8.716,0,-4.636,-pi*.5,wing)
    for(let x of [-3.16,-1.303,.619,2.679]){
     pane(side,x,4.946,.019,.798,1.386)
     if(x>-3)pane(side,x,1.762,.026,.861,1.495)
    }
    door(side,-3.742,.162,.047,white,true)
    pane(side,-.481,7.372,.012,.563,.737)
    box(side,-1.239,4.628,.196,.466,.367,.373,0xb5b4aa)
    let bay=group(2.967,0,1.198,0,side)
    walls(bay,3.634,1.274,6.214,0x4c6670,.19)
    let roofNear=group(0,0,.035,0,bay)
    hip(roofNear,3.73,3.781,6.183,1.819,0x88929d)
    for(let s of [-1,1]){
     pane(bay,.692*s,1.819,0,.845,1.511)
     box(bay,.692*s,.977,.221,.858,.168,.352,0x856043,'wood')
     for(let j=0;j<6;j++)box(bay,.692*s-.369+.137*j,.993,.387,.029,.167,.052,0x553c29)
     floweringBorder(bay,[[.692*s-.393,.198],[.692*s+.39,.202]],1.061,.121,0x45602a,[0xbc5131,0xcc7648,0xb65863])
    }
    pane(bay,.017,5.145,.011,1.922,1.529,2)
    let wingEnd=group(1.824,0,-1.988,pi*.5,bay)
    for(let y of [1.81,5.142])pane(wingEnd,.235,y,.052,1.557,1.336,2)
    let plaque=group(.541,3.799,.117,0,bay)
    box(plaque,0,0,.021,.838,.534,.121,0x422720)
    sign(plaque,0,0,.086,.78,.467,'#d8b38b',(g,t)=>{
     t('MacQueen’s',.39,.123,.144,.711,'#8d3123')
     t('Bicycle Shop',.39,.327,.127,.749,'#241916')
    })
    for(let i=0;i<11;i++){
     let h=.301+.531*i
     onSite(wing,-5.931+range(-.127,.122),.219,(x,s)=>spray(x,h,-s,.479,.639,.434,pick([0x8f3522,0xa74e34,0x683524,0x51552a])))
    }
    let stands=group(-232.931,0,35.92,-.048,p)
    for(let j=0;j<6;j++){
     let x=j*.419
     for(let s of [-1,1])beam(stands,[x,.041,.258*s],[x,.564,.217*s],.023,0x383b3a)
     beam(stands,[x,.564,-.218],[x,.574,.221],.023,0x383a38)
    }
    for(let s of [-1,1])box(stands,1.018,.07,.261*s,2.147,.042,.052,0x3b3a37)
    for(let x of [-238.689,-235.443,-232.117])plant(p,x,22.736,.871,1.862,0x46612d)
    plant(p,-241.324,22.769,1.837,5.77,0x3a511b)
    privacyPanels(p,-240.031,23.932,0,9.876,1.741,0x968975)
    floweringBorder(p,[[-222.977,35.454],[-223.668,38.019],[-223.714,40.211]],.139,.853,0x687532,[0xead687,0xdeaf37,0x9b5042])
    plant(p,-222.578,44.162,1.823,6.613,0x9a632b)
    plant(p,-241.108,23.998,.922,1.537,0x485a2c)
    let signFrame=group(-241.772,0,24.501,pi*.5,p)
    post(signFrame,0,1.966,0,.068,3.812,0x74654b,'wood')
    beam(signFrame,[0,3.499,0],[1.749,3.659,0],.039,0x383329)
    post(signFrame,1.117,3.051,0,.599,.071,0xd3d1c5).rotation.x=pi*.5
    post(signFrame,.618,2.731,.041,.273,.071,0x3c3837).rotation.x=pi*.5
   }
