// Street View source: Turned posts and lattice at 52 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9Ga8TDqias9vLdGWU1DJ_Q&heading=63&pitch=-6&fov=43.48
// Both entries have storm doors. Fine molding stands proud of the
// lower panels. The front door has a lamp above the two black figures.
function storm52(p,x,b,h,w,side=false){
 const q=group(x,b,.033,0,p),cream=0xefece3
 box(q,0,h/2,.014,w,h,.069,0xbebbb7)
 box(q,0,h/2,.046,w-.116,h-.129,.036,0xc2c5c6)
 for(let s of [-1,1]){
  box(q,s*(w-.063)/2,h/2,.042,.069,h,.07,cream)
  box(q,s*(w-.218)/2,h/2,.088,.061,h-.121,.055,cream)
  box(q,0,h/2+s*(h-.047)/2,.079,w+.025,.048,.067,cream)
  box(q,0,h/2+s*(h-.215)/2,.087,w-.207,.072,.051,cream)
  box(q,s*w*.158,.542,.068,w*.248,.48,.018,0xb6b8b7)
  box(q,s*w*.158,.542,.078,w*.212,.443,.013,0xc2c5c6)
 }
 part(q,plane,0,1.477,.076,w-.269,.918,1,side?0x68635c:0x535154,'glass')
 for(let j=0;j<13;j++){
  let u=(w-.296)/13
  box(q,u*(j-6),1.478,.083,u-.003,.875,.006,side?(j%2?0x736f67:0x939080):(j%2?0x595455:0x665f5d))
 }
 for(let y of [1.012,1.489,1.937])box(q,0,y,.102,w-.208,.049,.035,cream)
 box(q,0,-.008,.064,w-.032,.059,.217,cream)
 post(q,-w*.395,.966,.125,.026,.046,iron).rotation.x=pi/2
 box(q,-w*.348,.97,.149,.111,.026,.033,cream)
}
function skirt52(p,w,y,z,c){
 for(let s of [-1,1])for(let a=-.452;a<w;a+=.177){
  const l=Math.max(0,a),r=Math.min(w,a+.456)
  if(r-l<.012)continue
  box(p,(l+r)/2,y-.239+s*((l+r)/2-a-.228),z+s*.009,Math.SQRT2*(r-l),.039,.018,c).rotation.z=s*pi/4
 }
}
{
 const p=front52,pale=0xe6e4dc,dark=0x282728,orb=new T.SphereGeometry(1,10,7)
 storm52(p,2.135,-.503,2.224,.963)
 const q=group(1.464,1.596,.178,0,p)
 box(q,0,-.033,-.09,.146,.222,.082,dark)
 post(q,0,0,.006,.068,.186,0xe8d7b3)
 post(q,0,-.126,0,.024,.123,dark)
 for(let j=0;j<5;j++){
  const a=j*tau/5
  beam(q,[.097*Math.cos(a),.104,.097*Math.sin(a)],[.054*Math.cos(a),-.091,.054*Math.sin(a)],.01,dark)
 }
 part(q,new T.CylinderGeometry(.031,.124,.081,6),0,.138,0,1,1,1,dark)
 luminaire(q,0,.011,.05)
 const nums=group(1.539,1.285,.065,0,p)
 for(let arr of [[[-.018,.076],[-.107,.076],[-.11,.002],[-.063,.017],[-.021,-.001],[-.018,-.055],[-.061,-.079],[-.094,-.078],[-.119,-.055]],
  [[.01,.043],[.034,.075],[.077,.075],[.102,.054],[.104,.022],[.009,-.075],[.117,-.075]]])
  for(let i=1;i<arr.length;i++)beam(nums,[...arr[i-1],0],[...arr[i],0],.011,dark)
 box(p,1.388,.773,.095,.416,.171,.115,dark)
 box(p,1.388,.854,.109,.437,.027,.179,0x383437).rotation.x=.154
 const porch=group(1.255,0,0,0,p)
 function level(l,r,a,b,y){
  box(porch,(l+r)/2,y-.085,(a+b)/2,r-l,.155,b-a,pale,'wood')
  box(porch,(l+r)/2,y-.017,b,r-l+.01,.036,.048,0xf5f1eb)
  bluePad(porch,l,r,a,b,y)
 }
 level(0,1.843,0,1.391,-.658)
 for(let j=0;j<3;j++)level(.596,1.471,1.391+j*.268,1.659+j*.268,-.813-.151*j)
 for(let j=0;j<9;j++)box(porch,.922,-.659,.089+j*.151,1.809,.01,.146,0xd5d5ce,'wood')
 skirt52(porch,.596,-.696,1.372,pale)
 skirt52(group(1.483,0,0,0,porch),.36,-.696,1.372,pale)
 for(let [x,s] of [[.05,-1],[1.797,1]]){
  const rail=group(x,0,0,0,porch)
  skirt52(group(0,0,s<0?0:1.381,s*pi/2,rail),1.381,-.692,0,pale)
  for(let z of [.266,1.365]){
   box(rail,0,-.132,z,.08,1.051,.077,pale)
   for(let y of [-.566,-.282,.184,.299,.387])post(rail,0,y,z,.065,.044,pale)
   part(rail,orb,0,.458,z,.055,.059,.055,pale)
  }
  for(let y of [.287,-.594])box(rail,0,y,.814,.054,.043,1.121,pale)
  for(let j=1;j<=6;j++){
   const z=.266+j*.157
   post(rail,0,-.152,z,.017,.865,pale)
   for(let y of [.153,-.395])post(rail,0,y,z,.026,.101,pale)
  }
  recordParcel(rail,0,.81,.085,1.18,false,2)
 }
}
