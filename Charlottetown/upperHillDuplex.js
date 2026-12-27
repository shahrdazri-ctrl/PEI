// Street View source: Upper Hill • blue duplex (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ePjkYHdbTBHFDI7zwX7wGQ&heading=245&pitch=0&fov=100
// Blue house, twin entrance and a rear return. Portable basketball
// standard and a small utility trailer at the back of the gravel court.
{
 const c=0x778d9f,ivory=0xedebe4
 const q=frontage(p,-181.091,-3.911,6.391,12.433,6.675,3.107,c,false,0x716961,.369)
 box(q,0,.213,-.081,6.446,.398,.177,0x9f5537,'redBlock')
 for(let [u,y,w,h] of [[-1.49,5.471,.932,1.685],[1.536,5.454,.831,1.635],[-1.492,2.504,.953,1.716],[.032,7.943,.821,1.182]]){
  pane(q,u,y,.032,w,h)
  box(q,u,y+h*.5+.119,.105,w+.346,.094,.147,ivory)
  box(q,u,y-h*.5-.102,.109,w+.241,.087,.174,ivory)
 }
 for(let j of [-1,1]){
  let a=group(j*3.201,0,-6.101,pi*.5*j,q)
  for(let [x,y,h] of [[-3.413,5.344,1.319],[-.48,5.753,1.259],[3.527,5.267,1.635],[3.608,2.268,1.674]])pane(a,x,y,.031,.884,h)
  drain(q,3.192*j,6.757)
 }
 let wing=group(-3.748,0,-8.628,-pi*.5,q)
 box(wing,0,3.317,-.658,3.285,6.271,1.479,c,'side')
 gable(wing,3.278,3.125,6.449,1.676,c,0x686865)
 for(let u of [-.635,.635])for(let y of [2.457,5.47])pane(wing,u,y,.118,.757,1.533)
 chimney(q,1.271,8.684,-6.837,2.234)
 let entrance=group(1.714,0,.132,0,q)
 for(let j of [-1,1]){
  box(entrance,j*.457,2.208,0,.903,2.251,.141,ivory)
  box(entrance,j*.455,2.119,.075,.827,1.957,.081,0xe8e5e1)
  box(entrance,j*.454,3.192,.112,.769,.227,.037,glass,'glass')
  post(entrance,j*.091,2.206,.151,.041,.081,0x867047).rotation.x=pi*.5
 }
 box(entrance,0,3.417,.064,2.203,.109,.244,white)
 for(let s of [-1,1])box(entrance,s*.976,2.145,.078,.115,2.451,.193,white)
 box(entrance,-1.349,2.312,.034,.442,.229,.13,0x9d6240,'wood')
 box(entrance,0,.971,.804,2.663,.204,1.613,0x9b8c73,'wood')
 for(let s of [-1,1]){
  plankGuard(entrance,s*1.279,1.057,.784,1.552,pi*.5,0xd3cdbd)
  box(entrance,s*1.284,.536,1.49,.146,1.068,.152,0x8f7e61)
  box(entrance,s*1.323,.986,2.373,.088,1.711,.081,ivory)
  for(let y of [.131,.51,.898])beam(entrance,[s*1.269,1.063+y,1.587],[s*1.284,.479+y,2.451],.037,ivory)
 }
 steps(entrance,0,1.589,1.012,2.713,5,.256,null,0x99856b)
 shade(entrance,0,.943,5.533,5.174)
 for(let i=0;i<4;i++)columnFir(p,-177.125+i*.361,-2.154-i*.774,.793,range(3.041,4.979),0x3e5825)
 apronLot(q,-3.258,.991,.183,1.434,0x784d39,'lot')
 gardenFringe(q,[-2.771,.623],[.373,1.132],.343,.608,227,[0x436229,0x536d31,0x794324])
 floweringBorder(q,[[-2.902,.741],[-1.015,1.092],[.069,1.158]],.368,.254,0x466025,[0xbb5449,0xd09177])
 permitSign(p,-183.615,-1.641,1.376)
 apronLot(p,-194.334,-184.546,-19.41,.572,0xd7c9ad,'lot')
 ribbon(p,-191.814,.082,-191.805,-18.358,.641,0x827832,'grass',.031)
 for(let i=0;i<4;i++)container(p,-189.976,-1.089-i*1.139,i%2?0x282e2d:0x465d3a)
 privacyPanels(p,-193.723,-18.946,0,7.656,1.863,0x8b8376)
 gardenPickets(p,-194.13,-20.735,-194.13,-10.335,1.376,0x8f836b,.169)
 const hoop=group(-189.127,0,-16.117,.122,p)
 box(hoop,0,.119,-.366,.732,.177,1.121,0x2d2b28)
 post(hoop,0,1.846,0,.057,3.629,0x282823)
 for(let u of [-1,1]){
  beam(hoop,[0,2.774,0],[u*.387,3.152,.249],.028,iron)
  box(hoop,u*.631,3.28,.251,.063,.884,.075,iron)
  box(hoop,0,3.28+u*.398,.256,1.251,.066,.053,iron)
  box(hoop,u*.251,3.202,.336,.036,.36,.049,white)
 }
 box(hoop,0,3.252,.279,1.196,.746,.064,0x7f8783,'glass')
 part(hoop,cycleRim,0,3.042,.568,.776,.776,.776,0x8b3920).rotation.x=pi*.5
 for(let k=0;k<13;k++){
  let a=k*tau/13
  for(let j of [-1,1])beam(hoop,[Math.cos(a)*.225,3.031,.57+.225*Math.sin(a)],[Math.cos(a+.723*j)*.147,2.663,.57+.147*Math.sin(a+.723*j)],.005,0xb7bbb3)
 }
 const bed=group(-191.594,0,-15.734,.13,p)
 box(bed,0,.412,0,1.496,.103,2.303,0x837f70,'wood')
 box(bed,0,.316,1.542,.14,.122,1.04,0x7c7e74,'sheet')
 box(bed,0,.427,1.16,1.51,.197,.063,0xa1a2a0,'sheet')
 for(let k of [-1,1]){
  box(bed,k*.72,.467,0,.052,.281,2.378,0x9f9e95,'sheet')
  post(bed,k*.76,.273,-.263,.259,.171,iron).rotation.z=pi*.5
  post(bed,k*.841,.273,-.263,.161,.058,0xb4afa5,'sheet').rotation.z=pi*.5
  beam(bed,[k*.714,.416,1.077],[0,.323,1.873],.046,0x8c9082)
 }
 recordParcel(bed,0,.432,1.69,3.21,false,1)
 shade(bed,0,0,2.959,3.568)
 grove(p,[[-187.835,-22.683,10.135,2.833,0x4f6028],[-191.234,-21.812,10.384,3.528,0x758430],[-185.348,-22.946,11.476,1.649,0x38481d]])
}
