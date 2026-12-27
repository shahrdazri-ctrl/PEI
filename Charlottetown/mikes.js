// Street View source: Mike’s Market (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=k-_PHgDqZHSne68o6kQt5w&heading=65&pitch=1&fov=69.59
{
 const black=0x28292b,grey=0xc2c4bc
 const m=unit(p,-20.6,38.53,24.244,12.22,7.666,0,black,0x242d37)
 let roofline=group(-12.121,0,-6.089,-pi*.5,m)
 gable(roofline,12.332,24.303,7.674,.994,0x333437,0x36425a)
 for(let side of [-1,1]){
  let end=group(side*12.141,0,-6.092,side*pi*.5,m)
  if(side>0){
   box(end,0,3.846,.044,12.153,7.624,.1,0xcbcecc,'side')
   face(end,[[-6.071,7.654,.097],[6.07,7.654,.097],[0,8.646,.097]],0xdaddd8,'side')
   for(let x of [-3.884,-.029,3.514])pane(end,x,6.159,.148,.917,1.463)
   for(let u of [-1.34,1.581,5.721])box(end,u,1.726,.128,.079,3.427,.075,0xb2b7b5)
   heatPump(end,-3.81,1.413,.118)
  }else{
   const siding=0xe2e4e4
   box(end,0,3.864,.049,12.181,7.669,.109,siding,'side')
   face(end,[[-6.074,7.687,.11],[6.067,7.687,.11],[.01,8.648,.11]],siding,'side')
   for(let s of [-1,1])box(end,s*3.047,8.189,.178,6.459,.182,.123,0x354766).rotation.z=-.159*s
   for(let [x,w,n] of [[-4.552,1.981,2],[-.984,1.831,2],[1.843,.91,1]])pane(end,x,6.143,.126,w,1.593,n)
   box(end,-4.571,4.421,.836,3.21,.239,1.736,0x9b9e9c)
   box(end,-4.587,5.337,1.635,3.337,1.627,.164,0xc7c9c7,'tin')
   for(let x of [-6.161,-3.027]){
    for(let j=0;j<10;j++)box(end,x,5.194,.232+.145*j,.041,1.324,.036,iron)
    box(end,x,5.857,.91,.068,.06,1.568,iron)
   }
   box(end,-5.214,1.466,.112,1.212,2.698,.156,siding)
   box(end,-5.212,1.504,.217,1.036,2.428,.115,0x474d4d,'glass')
   box(end,-5.212,1.039,.298,1.037,.078,.046,siding)
   lightFixture(end,-4.306,2.458,.144)
   for(let [x,y] of [[-4.443,1.531],[-3.682,1.579],[-2.671,.421]])box(end,x,y,.245,.423,.579,.231,0xadaeab)
   box(end,0,.099,.497,12.372,.216,1.037,0x989285,'cement')
  }
 }
 for(let [x,n] of [[-9.156,2],[-4.11,1],[-1.87,2],[-.679,1],[2.858,2],[7.86,2],[8.991,1],[11.178,1]]){
  pane(m,x,6.131,.022,n*.857,1.579,n)
  box(m,x,7.058,.117,n*.931,.179,.265,white)
 }
 for(let x of [-9.08,-5.847]){
  serviceBay(m,x,.031,.108,1.946,2.647,0x2b2e31,0)
  box(m,x,2.774,.136,2.117,.238,.441,white)
 }
 for(let x of [-1.211,8.53]){
  arcade(m,x,.115,4.534,4,[1,2],{high:2.79,head:2.465,trim:grey})
  box(m,x,2.779,.177,4.776,.162,.62,0xf4f3e8)
  box(m,x,4.341,.882,4.288,1.683,1.804,0xa6a7a4)
  sign(m,x,4.341,1.79,4.229,1.585,'#bdbeb9',(g,t)=>{
   if(x<0){
    t('M I K E ’ S',1.135,.83,.56,1.688,'#1b2024','500')
    t('M A R K E T',2.946,.89,.398,1.72,'#2a2c2f','500')
    t('•  •  •  •',2.924,.555,.173,1.112,'#3e3939')
    t('F R E S H   S E A F O O D',2.1,1.28,.153,2.901,'#41413e','400')
   }else t('SEAFOOD',2.09,.812,.617,3.551,'#202123','500')
  })
  for(let j of [-1.988,1.79])beam(m,[x+j,5.147,1.661],[x+j,7.225,.144],.03,iron)
 }
 apronLot(p,-39.731,.687,11.406,39.45,0xfdede0,'lot',.0195)
 apronLot(p,-9.09,.62,24.168,58.18,0xe1d1c4,'lot',.022)
 for(let [x,z,a,c,k] of [[-11.454,14.167,3.121,0x8c969c,1],[-20.865,15.041,-.012,0x3c3d3f,2],[-13.806,34.111,3.076,0xe7e4dc,5],[-20.797,34.579,-.064,0xa3a3a3,2],[-25.679,34.658,-.23,0xb6241a,2],[-34.728,36.115,-1.575,0xe3e6df,0]])park(p,x,z,a,c,k)
 const tail=group(0,0,-12.275,pi,m)
 for(let x of [-5.123,-2.053,1.284]){
  pane(tail,x,6.137,.013,1.121,1.611)
  gooseneck(tail,x+1.065,2.65,.046)
 }
 entryGlass(tail,1.967,.093,.014)
 box(tail,1.983,2.542,.265,1.487,.125,.585,0xb0b6b9)
 for(let x of [-7.641,-5.581,-3.372])heatPump(tail,x,1.072,.075)
 let service=group(-10.457,0,2.131,0,m)
 for(let j=0;j<4;j++){
  let pallet=group(0,j*.176,.139*j,.048*j,service)
  for(let k=-1;k<2;k++)box(pallet,k*.578,.073,0,.13,.124,1.109,0x335985)
  for(let k=0;k<8;k++)box(pallet,0,.149,-.5+k*.14,1.354,.063,.122,0x3166a1,'wood')
 }
 for(let j of [1,2]){
  let q=group(j*.686+.43,0,.412,.014,service)
  for(let k=-1;k<=1;k++)box(q,.561*k,.632,0,.134,1.271,.103,0x3b688c).rotation.x=.643
  for(let i=0;i<8;i++)box(q,0,.13+i*.134,-.317+i*.101,1.257,.148,.051,0x427fb7,'wood').rotation.x=.643
 }
 for(let k=0;k<3;k++){
  let q=group(2.397+k*1.499,0,.774,k*.019,service)
  let color=pick([0x2b71a3,0x256dba,0xb5b6b8])
  box(q,0,.597,0,1.437,.941,.986,color)
  box(q,0,1.097,0,1.512,.095,1.032,color)
  for(let j=-2;j<=2;j++)box(q,j*.27,.613,.508,.052,.853,.071,color)
 }
 for(let j=0;j<5;j++)container(m,11.011+j*.758,1.143,j<3?0x396fab:0x92a4a4)
 let marker=group(-23.487,0,15.883,pi*.5,p)
 post(marker,0,2.562,0,.191,5.176,0x373b3b)
 box(marker,0,5.965,0,3.797,1.248,.614,0x202427)
 box(marker,0,4.329,0,3.306,1.78,.48,0x354546)
 box(marker,0,.136,0,.713,.277,1.006,0x9e9b8c)
 for(let a of [0,pi]){
  const f=group(0,0,0,a,marker)
  decal(f,0,5.971,.318,3.568,1.064,'MIKES MARKET','#211f20','#d0c7b8')
  sign(f,0,4.339,.253,3.234,1.723,'#637c73',(g,t)=>{
   t('FRESH SEAFOOD',1.605,.498,.374,2.875,'#a74b3a')
   t('OPEN DAILY',1.605,1.174,.4,2.764,'#a74b3a')
  })
 }
 plant(p,-34.871,11.967,.514,.463,0x466b32)
}
