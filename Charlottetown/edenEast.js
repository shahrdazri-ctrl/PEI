// Street View source: Grey gambrel (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mgOg18UbZGG84nV_JC4seA&heading=155&pitch=0&fov=100
// Eden Street between Queen and the commercial lots. See survey/eden.json.
{
 const p=eden,save=seed
 seed=624966
 roadRun(p,5.03,120,-3.65,3.94,0xb2b5ba,[true,false])
 promenade(p,7.1,120,3.97,1.529,[],.086)
 apronLot(p,4.88,7.69,-4.55,4.96,0xc8c8c6,'road',.023)
 const north=frontage(p,45.06,-10.07,6.61,11.53,5.58,2.26,0xb1bf9e,false,0x898c86,.39)
 pane(north,1.14,2.63,0,1.81,1.318,2,white,true)
 pane(north,1.22,5.29,0,1.32,1.071,2,white,true)
 let porch=group(-1.88,0,1.06,0,north)
 for(let f of [-1,1]){
  door(north,-1.88+f*.571,1.08,0,0xf8f7f3,true)
  box(porch,1.21*f,2.46,.14,.098,2.88,.1,white)
 }
 deck(north,-1.88,2.49,1.06,1.42,wood,true,5)
 gable(group(-1.88,0,1.69,0,north),2.81,1.69,3.854,.678,0xdbdecb,0x727576)
 box(north,-1.88,3.786,.861,2.88,.138,1.78,white)
 chimney(north,1.27,7.18,-5.03,1.61)
 for(let s of [-1,1]){
  let q=group(3.31*s,0,-5.79,s*pi/2,north)
  for(let y of [2.22,4.73])pane(q,-1.28*s,y,0,1.29,1.04,2)
  if(s===-1){
   door(q,1.57,1.08,0)
   deck(q,1.57,1.45,1.07,1.14,wood,true,6)
   pane(q,-4.53,2.09,0,.651,1.109)
  }
  drain(north,s*3.19,5.51)
 }
 apronLot(p,36.04,39.96,-3.46,-22,.0+0xb6b4ac,'road')
 park(p,37.89,-8.12,3.26,0xb92822,3)
 pavedPath(p,[[43,-9.4],[42.67,-6.91],[41.89,-3.62]],.89)
 for(let k=0;k<7;k++)plant(p,43.02+Math.cos(k)*3.3,-6.17+2*Math.sin(k),range(1.36,1.93),range(.83,2.67),pick([0x58662e,0x717733,0x9e9e60,0x939b51]))
 fence(p,49.36,-4.85,49.36,-29.83,1.57,0x90826b)
 // Grey gambrel, matching shed and the open gravel yard.
 let barn=group(37.7,0,10.29,pi,p)
 gambrel(barn,6.23,11.26,2.65,3.34,0xa0adad,0x9b9a94,.341,.688,.13)
 for(let x of [-1.31,1.36])pane(barn,x,3.77,.009,.688,1.34)
 door(barn,-1.27,.14,0)
 pane(barn,1.42,1.61,0,1.14,1.13,1)
 meterRail(barn,-.41,1.74,2,5.13)
 let barnSide=group(-3.119,0,-5.62,-pi/2,barn)
 for(let x of [-1.98,2.39])pane(barnSide,x,1.67,.006,.82,.846)
 chimney(barn,-1.76,5.32,-5.17,1.54)
 apronLot(p,29.01,34.46,5.23,24,0xaba7a3,'road')
 let shed=group(31.72,0,14.2,pi,p)
 gambrel(shed,3.23,4.49,1.67,1.06,0xb6bcc4,0x95999a,.31,.63)
 for(let s of [-1,1]){
  box(shed,.454*s,1.09,.114,.846,2.064,.108,0xe5e6e6,'side')
  for(let y of [.43,1.03,1.79])box(shed,s*.827,y,.2,.167,.056,.038,iron)
 }
 lightFixture(shed,0,2.356)
 container(p,34.17,14.6)
 for(let i=0;i<5;i++)plant(p,42.02+i*.491,6.52,.914,range(.51,1.33))
 fence(p,41.91,7.74,41.91,31.1,1.14,white)
 apronLot(p,42.43,62.5,5.4,27.25,0xc5b9ab,'lot')
 for(let [x,z,c,k] of [[45.43,14.68,0x262327,1],[45.58,17.7,0xb7bfc1,1],[45.89,20.81,0xb8c3bd,2],[46.1,24.11,0xdbdbda,1]])park(p,x,z,pi*.49,c,k)
 // Cross-gabled red house with a raised entry, white corner boards and exposed downspouts.
 let red=frontage(p,60.66,-10.32,9.7,9.84,6.17,1.96,0xad4632,true,0x716e71,.66)
 for(let d of [-1,1]){
  let x=d*2.76
  pane(red,x,2.99,.005,1.06,1.63)
  let cap=group(x,0,.25,0,red)
  box(cap,0,6.28,-1.27,1.53,.47,2.67,0xb44737,'side')
  gable(cap,1.57,2.79,6.53,.619,0xa64636,0x837d79)
  pane(red,x,5.96,.317,.859,1.385)
  drain(red,d*4.82,6.13)
  let flank=group(d*4.86,0,-4.91,d*pi*.5,red)
  for(let k of [-2.61,2.39]){
   pane(flank,k,5.43,0,.916,1.41)
   pane(flank,k,2.58,.003,1.1,k>0?.625:1.37,1,white,true)
  }
  if(d>0)meterRail(flank,3.77,1.53,2,5.44)
 }
 pane(red,0,5.46,0,1.01,1.119,2)
 let entry=group(-.16,0,.93,0,red)
 house(entry,2.63,1.03,3.82,.993,0xb84437,false,0x73706d,.87)
 box(entry,0,2.59,.013,1.927,2.35,.09,white)
 door(entry,0,1.16,0,0xe6e4db,true)
 for(let s of [-1,1])pane(entry,s*.694,2.95,.076,.237,.85)
 deck(entry,0,2.46,1.1,1.608,wood,true,6)
 for(let i of [-1,1]){
  post(entry,1.021*i,.731,3.23,.053,1.46,wood)
  beam(entry,[1.03*i,2.23,1.56],[1.03*i,1.11,3.72],.047,wood)
  lightFixture(entry,1.117*i,3.43)
 }
 for(let i=0;i<6;i++)apronLot(p,59.53,61.48,-3.87-i*.55,-4.398-i*.55,0xe3dcce,'cement')
 for(let i of [-1,1])for(let j=0;j<2;j++)container(p,60.56+(1.83+j*.79)*i,-6.23,j===0?0x43512c:0x383a39)
 apronLot(p,49.51,54.7,-3.61,-34.07,0xa19583,'lot')
 apronLot(p,66.04,80.11,-3.47,-35.44,0xc6b298,'cement')
 let out=frontage(p,51.69,-32.92,4.61,4.66,2.62,1.37,0xb24b3b)
 box(out,0,1.17,.02,2.01,2.31,.16,0xd8c3b1,'side')
 for(let [x,z,a,c] of [[77.52,-5.83,1.486,0xbbbdbc],[76.53,-8.43,-1.579,0xab3630],[75.35,-11.72,-1.61,0x306b9c],[72.41,-24.61,-1.79,0x303238]])park(p,x,z,a,c,2)
 grove(p,[[53.32,-5.67,15.61,5.79],[65.55,-5.84,14.48,4.75],[47.42,6.91,16.91,5.83],[32.87,-23.71,9.64,4.69],[79.8,-6.22,11.18,2.85],[72.81,-30.77,14.3,2.34],[77.02,-25.08,13.1,2.64],[67.28,-28.11,10.65,4.31]])
 powerRun(p,[[7.37,-4.39,10.81,null],[20.27,-4.52],[49.32,-4.52],[91.5,-4.74,10.01,false,true],[124.12,-4.74,11.24]], [6.04,6.48,7.12,9.69],.44)
 powerRun(p,[[44.21,6.34],[59.84,5.68,10.64,true],[87.91,5.97,10.87,true],[124.07,5.41,11.06,true]],[6.46,9.84],.39)
 for(let [a,y,b,d,z] of [[20.27,7.19,18.15,6.32,8.47],[49.32,6.02,37.96,5.13,10.22],[49.32,7.04,54.91,5.96,-10.32],[49.32,8.7,44.21,8.7,6.34],[91.5,7.63,87.91,7.63,5.97]])serviceLine(p,[a,y,-4.52],[b,d,z],.46)
 // INCLUDE gaudets
 seed=save
}
