// Street View source: Gerald east of Walthen (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=BKVvhwyq3l-8IQ67uyzYUg&heading=65&pitch=-1&fov=97.41
// A low wire fence and utility cabinet below the first maple.
{
 const q=walthen
 const grey=0x868480
 netRail(q,-35.348,8.719,-46.692,8.768,.934,0xb9b7a9)
 netRail(q,-48.153,8.732,-55.593,8.701,.928,0xc2c3b8)
 netRail(q,-35.347,8.744,-35.573,34.415,.918,0xadaba0)
 borderPath(q,-47.425,8.639,-47.426,14.076,.914,0xb4aea2)
 let panel=group(9.996,0,5.518,pi+.039,p)
 box(panel,0,.697,0,.638,1.367,.483,0x757b79)
 box(panel,0,.969,.245,.537,.726,.035,0x7f8381)
 box(panel,0,1.364,0,.658,.054,.518,0x979997)
 box(panel,-.179,.876,.289,.077,.074,.034,0xb8b8a9)
 for(let j=0;j<4;j++)box(panel,-.068,1.239-.059*j,.284,.326-.034*j,.025,.013,0xdddcd1)
 for(let k=0;k<10;k++)box(panel,0,.121+.033*k,.255,.441,.019,.022,0x545750)
 grove(q,[[-36.141,9.429,15.36,5.92,0x4d5e24],[-42.443,9.027,13.8,4.683,0x4a671c],[-44.344,12.102,6.13,2.681,0x435a25],[-52.66,9.861,9.73,4.148,0x879545]])
 grove(p,[[11.917,7.979,11.86,2.709,0x516526],[16.357,7.441,12.424,2.186,0x6d6f35],[25.346,7.632,11.669,4.83,0x527529],[35.197,7.203,15.45,7.634,0x374827],[44.006,6.984,12.341,5.471,0x3c5826]])
 // Grey-green clapboard behind the birch. A small return at the far end
 // projects on both sides of the house, plus a bank of side windows.
 const c=0x929486
 const g=frontage(q,-47.468,15.707,7.972,9.576,5.263,3.462,c,false,0x665d52,.66)
 const back=group(-.143,0,-8.858,0,g)
 house(back,8.414,3.377,5.269,2.364,c,true,0x827467,.628)
 const bay=group(1.792,0,1.027,0,g)
 walls(bay,3.977,1.207,3.269,c,.779)
 hip(bay,4.038,1.29,3.278,.385)
 for(let i=-1;i<=1;i++)pane(bay,i*.988,2.161,.11,.947,1.55)
 for(let x of [-3.13,2.871])pane(g,x,4.569,.103,.91,1.162)
 pane(g,-.32,6.24,.095,1.521,1.291,2)
 door(g,-.596,.765,.126,0x67604d,true)
 steps(g,-.594,.151,.734,1.518,4,.417,null,0x7c6f60)
 porchRoof(g,-1.554,3.227,3.71,1.907,.688,0x67635a)
 for(let x of [-3.293,-.332])box(g,x,1.651,1.78,.126,3.288,.139,0xd7d8c8)
 let laneSide=group(-4.044,0,-4.664,-pi*.5,g)
 let bay2=group(1.351,0,.638,0,laneSide)
 walls(bay2,3.289,.686,3.176,c,.621)
 box(bay2,.026,3.257,-.251,3.433,.167,.978,0x59554c,'roof').rotation.x=.213
 for(let h of [-1.041,0,1.041])pane(bay2,h,2.189,.084,.792,1.412)
 for(let x of [-2.975,3.77])pane(laneSide,x,2.237,.084,.975,1.289)
 pane(bay2,-.243,.393,.088,1.268,.446)
 let wing=group(5.204,0,-4.779,pi*.5,g)
 house(wing,5.446,1.261,3.317,.488,c,true,0x736b63,.393)
 for(let x of [-1.354,.978])pane(wing,x,2.021,.104,.726,1.493)
 pane(wing,.385,3.821,-1.046,.751,.866)
 let terrace=group(4.205,0,-8.769,pi*.5,g)
 door(terrace,-.612,.849,.093,white)
 steps(terrace,-.597,.141,.783,1.736,4,.311,grey,0x918371)
 for(let x of [5.113,6.524])box(g,x,2.268,-7.931,.096,2.967,.106,grey)
 chimneypot(g,-1.024,8.993,-4.247,.566,2.019)
 for(let x of [-45.128,-45.827,-50.46,-50.913])plant(q,x,14.729,.917,1.111,0x455d28)
 // North side of the lane in the gap behind the gambrel.
 for(let [x,z,h,w,c] of [[24.873,-7.731,5.596,1.946,0x5b6a2c],[27.314,-11.449,4.565,1.436,0x496225],[27.193,-5.653,3.94,1.272,0x54662e],[22.527,-5.742,1.374,1.33,0x4f5b29],[30.374,-4.874,.574,.761,0x933b3b]])plant(p,x,z,w,h,c)
 let garage=frontage(p,28.677,-15.284,6.371,4.712,3.048,1.409,0x8e8878,true,0x766f67,.184)
 pane(garage,.938,1.88,.121,1.261,.801,2)
 door(garage,-1.285,.175,.114,0x8a9fa4,true)
 // The pale temporary sleeve on the short second stretch of fence.
 netRail(p,37.035,7.761,44.118,7.257,.855,0xb7b49e)
 box(p,37.103,.591,7.75,.236,1.172,.293,0x9cbca3)
 for(let i=0;i<9;i++)plant(p,37.71+i*.831,9.497,1.44,range(.811,1.369),pick([0x784932,0x446028,0x4b6c23]))
 gardenFringe(p,[38.414,8.527],[44.148,8.383],.764,.636,913,[0x4b6823,0x976b35,0x9b9e42])
 cycloneFence(p,36.697,8.063,-pi*.5,17.643,1.274)
}
