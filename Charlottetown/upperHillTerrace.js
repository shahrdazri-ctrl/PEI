// Street View source: Three adjoining porches (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=leT5eIG87B4yMqVAUgK5Og&heading=265&pitch=6&fov=100
// A common hipped roof over a row of three. Each house has its own bay,
// skylight dormer, stairs and brick walk. The end porches return around
// the sides so they read correctly when travelling south along the street.
{
 const terrace=group(-118.978,0,-7.279,0,p)
 const homes=[0xe8dfd3,0x9a4949,0xb3b5a8],siding=[0xdad2c8,0x804045,0x989a8c]
 const span=6.091,depth=10.684,eaves=6.543,brow=0x635e57
 hip(terrace,span*3,depth,eaves,3.106,brow)
 for(let k=-1;k<=1;k++){
  const town=group(k*span,0,0,0,terrace),c=homes[k+1],e=siding[k+1]
  box(town,0,.348,-depth*.5,span,.691,depth,0x8e8478,'cement')
  box(town,0,3.565,-depth*.5,span,5.758,depth,c,'side')
  for(let j=0;j<16;j++)box(town,0,.845+j*.351,.014,span,.04,.039,e)
  for(let j of [-1,1])box(town,j*(span*.5-.026),3.538,.041,.054,5.904,.087,c)
  box(town,0,6.302,.105,span,.181,.246,white)
  for(let [u,y,w,h,n] of [[-1.218,5.262,.744,1.417,1],[1.183,5.246,.717,1.445,1],[1.473,2.68,1.51,1.397,2]])pane(town,u,y,.061,w,h,n)
  for(let j of [-1,1])box(town,j*1.19,5.271,.192,.729,.039,.051,white)
  shade(town,0,-5.395,9.465,15.134)
  shade(town,0,0,9.434,2.763)
  const dormer=group(.137,0,-.606,0,town)
  box(dormer,0,7.188,-1.261,2.437,1.36,2.526,c,'side')
  box(dormer,0,6.701,.051,2.468,.09,.15,white)
  for(let s of [-1,1])box(dormer,s*1.166,7.278,.031,.121,1.17,.141,white)
  hip(dormer,2.411,2.469,7.866,.459,brow)
  pane(dormer,0,7.246,.059,1.914,.793,3)
  // Glass porch, short lever and a rectangular black mail slot.
  const hall=group(-1.143,0,1.486,0,town)
  box(hall,0,1.978,-.732,2.571,3.311,1.468,c,'side')
  box(hall,0,.687,-.701,2.697,.234,1.552,0x8d786a,'wood')
  box(hall,0,.342,-.701,2.297,.674,1.496,0x75675d,'wood')
  for(let j of [-1,1]){
   box(hall,1.221*j,2.263,.031,.115,2.81,.105,white)
   const side=group(j*1.291,0,-.743,j*pi*.5,hall)
   pane(side,0,2.552,.034,1.099,1.346,2)
  }
  hip(hall,2.616,1.47,3.744,.69,brow)
  door(hall,-.551,.946,.048,white)
  box(hall,-.55,1.774,.222,.41,.152,.072,iron)
  box(hall,-.55,1.849,.249,.466,.047,.14,0x282829)
  pane(hall,.567,2.54,.065,.982,1.344,2)
  box(hall,-.447,.87,.361,1.728,.172,.68,0xa1927f,'wood')
  steps(hall,-.448,.64,.797,1.77,5,.278,null,0x9e8e7e)
  for(let j of [-1,1]){
   let u=-.44+j*.798
   box(hall,u,.44,.52,.124,.843,.103,0x968271)
  }
  let shift=k===1?-.316:0
  const path=group(-.464,0,2.068,shift,hall)
  apronLot(path,-.836,.836,0,1.772,0x957c62,'lot')
  for(let row=0;row<11;row++)for(let column=0;column<5;column++)box(path,(column-2)*.316+(row%2)*.09,.038,row*.146,.307,.047,.137,pick([0xae9076,0xa39485,0xb4a18a,0xbb9582,0xaa8c74]),'cement')
  shade(hall,-.133,.482,4.633,4.721)
  if(k<1)for(let [u,z,h,w] of [[.956,1.521,.931,.545],[1.841,1.056,1.277,.634],[2.274,.419,2.046,.838]]){
   if(k===0&&u>1.452)continue
   plant(hall,u,z,w,h,0x455025)
   shade(hall,u,z,w*3.245,w*2.326)
  }
  if(k===0){
   for(let z of [-1.829,-1.594])plant(hall,z,1.619,.476,.745,0x586126)
   gardenFringe(hall,[-1.693,.691],[-1.563,1.053],.37,.588,215,[0x586c2c,0x7c8030])
  }
  if(k!==1)chimney(town,2.714,8.616,-4.393,2.934)
  if(k===1)drain(town,2.95,6.334)
 }
 const flank=group(-9.144,0,-5.343,-pi*.5,terrace)
 for(let [u,v] of [[-4.031,1.401],[1.642,4.42],[-1.561,5.032]])pane(flank,u,v,.033,.913,.714)
 apronLot(p,-131.637,-128.157,-17.663,-.769,0xbcab92,'lot')
 park(p,-130.123,-10.547,pi+.037,0x2c403a,1)
 for(let j=0;j<3;j++)container(p,-131.416,-7.899-j*.764, j===1?0x364e31:iron)
 grove(p,[[-110.641,-4.865,7.894,2.097,0x778034],[-111.103,-18.211,11.875,4.328,0x465522],[-132.475,-22.145,11.58,4.969,0x486021]])
 for(let x of [-113.254,-110.653])gardenFringe(p,[x-.341,-5.839],[x+.351,-5.884],.634,.656,127,[0x598041,0x90782e,0xb1a252])
}
