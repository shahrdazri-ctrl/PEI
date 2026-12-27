// Street View source: Door beside the twin meters (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=179&pitch=-1&fov=30.44
// Face the dark door along the porch. The jambs line up with the
// two projections at the front corner when seen from up the block.
{
 const entry=group(.494,1.389,-1.523,-pi/2,q)
 box(entry,0,1.01,0,1.099,2.126,.093,edge)
 box(entry,0,1.017,.061,.972,2.042,.076,0x282527)
 box(entry,0,1.374,.111,.667,1.173,.057,0x4a5261,'glass')
 for(let x of [-.314,0,.314])box(entry,x,1.372,.15,.033,1.18,.027,0x222326)
 for(let k=-2;k<=2;k++)box(entry,0,1.372+k*.282,.151,.673,.033,.025,0x201e20)
 box(entry,0,.414,.116,.694,.47,.041,0x1a191d)
 box(entry,0,.414,.145,.654,.419,.027,0x252325)
 post(entry,-.394,.957,.17,.045,.062,0x928978).rotation.x=pi*.5
 box(entry,.838,1.423,.082,.592,1.401,.099,edge)
 box(entry,.838,1.414,.158,.451,1.213,.073,0x343d43,'glass')
 box(entry,.84,1.478,.205,.427,.043,.024,edge)
 // A small black escutcheon has a pale raised edge. Its text is
 // too small to read clearly from this stretch of the road.
 for(let [k,t] of [[0,0x9d7641],[.014,0x261f1e]]){
  let r=.131-.86*k
  box(inset,.002,2.842,.079+k,2*r,.306-1.6*k,.023,t)
  for(let j of [-1,1]){
   post(inset,.002,2.842+j*.134,.08+k,r*.827,.021,t).rotation.x=pi*.5
   post(inset,.002+j*.107,2.857,.08+k,r*.632,.021,t).rotation.x=pi*.5
  }
 }
 for(let [x,y] of [[-2.797,2.836],[-2.438,2.856]]){
  powerMeter(inset,x,y,5.707)
  box(inset,x,2.511,.12,.093,.277,.086,0x5f645e)
 }
 box(inset,-2.838,2.09,.166,.201,.341,.173,0x95978b)
 const loop=a=>[-2.875+.151*Math.cos(a),1.685+.224*Math.sin(a),.215+.032*Math.cos(a)]
 for(let i=0;i<24;i++)beam(inset,loop(i*tau/24),loop((i+1)*tau/24),.014,0x28272a)
 box(inset,-2.863,1.073,.121,.31,.063,.197,0x57554b)
 // Recessed deck, turned spindles, short skirt and four broad treads.
 const rail=0x79695c
 box(inset,-1.056,1.269,.671,3.094,.174,1.39,shadeWood,'wood')
 for(let k=0;k<10;k++)box(inset,-1.063,1.381,.097+.133*k,3.127,.05,.126,k%2?0x756353:0x847160,'wood')
 for(let j=0;j<14;j++){
  const x=-2.556+j*.126
  box(inset,x,.965,1.281,.113,.576,.06,j%4?0x867664:0x6a5849,'wood')
 }
 for(let x of [-2.589,-.921,.393]){
  box(inset,x,1.535,1.281,.108,1.629,.101,rail,'wood')
  box(inset,x,2.378,1.281,.132,.074,.136,shadeWood)
 }
 for(let y of [1.497,2.263])box(inset,-1.741,y,1.301,1.642,.084,.101,rail,'wood')
 for(let j=1;j<12;j++){
  const x=-2.589+.139*j
  box(inset,x,1.866,1.298,.047,.758,.048,shadeWood,'wood')
  box(inset,x,1.892,1.298,.036,.312,.044,rail,'wood')
  for(let y of [1.653,2.113]){
   post(inset,x,y,1.296,.042,.094,rail)
   post(inset,x,y-.069,1.296,.038,.024,shadeWood)
  }
 }
 for(let i=0;i<4;i++){
  const height=1.224-i*.185,z=1.487+i*.288
  box(inset,-.262,height-.115,z,1.304,.198,.285,shadeWood,'wood')
  box(inset,-.262,height,z+.011,1.321,.048,.296,pine,'wood')
 }
 for(let x of [-.917,.39]){
  for(let i=0;i<9;i++){
   const t=i/8
   box(inset,x,1.858-.702*t,1.329+1.101*t,i===8?.109:.047,.88,i===8?.107:.051,rail,'wood')
  }
  box(inset,x,1.957,1.853,.105,.084,1.446,rail,'wood').rotation.x=.569
  box(inset,x,.901,1.843,.091,.227,1.394,shadeWood,'wood').rotation.x=.548
 }
 recordParcel(inset,-1.059,.677,3.124,1.345,false,1)
 recordParcel(inset,-.265,1.923,1.412,1.193,false,1)
 shade(inset,-1.117,1.289,4.967,3.828)
}
