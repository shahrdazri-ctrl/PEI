// Street View source: White gable (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DapF8S-I_WeglbE29m2SvA&heading=155&pitch=0&fov=100
// Small white gable with a dark green roof, a square bay, and an adjoining duplex.
{
 const whiteBay=frontage(p,61.647,8.944,5.692,12.492,3.994,2.946,0xe8e7de,false,0x798271,.38)
 const g=whiteBay,darkGray=0x555b61,moss=0x788675
 for(let x of [-.691,.691])finWindow(g,x,4.215,.712,1.014,darkGray)
 finWindow(g,-1.091,1.977,.846,1.381,darkGray)
 for(let k=0;k<6;k++)box(g,0,5.981+.069*k,.073,.385,.044,.044,0xb2b3a8)
 for(let s of [1,-1]){
  box(g,s*2.741,1.907,.107,.11,3.833,.114,0xe8e9de)
  const f=group(s*2.862,0,-6.009,s*pi*.5,g)
  for(let x of [-2.175,2.331])finWindow(f,x,2.13,1.425,1.114,darkGray,2)
  box(f,.237,1.442,.115,.282,.483,.174,0x7c7c76)
  for(let j of [-1,1])beam(f,[.241,1.751,.117],[.24+j*.023,4.614,.13],.021,0xb6b7b3)
 }
 box(g,.44,5.809,-6.32,.366,2.529,.629,0x9c7057,'brick')
 box(g,.44,7.083,-6.321,.479,.126,.734,0x998975)
 meterRail(g,-2.497,1.261,1,4.137)
 const bay=group(1.296,0,1.551,0,g)
 walls(bay,3.006,2.058,2.79,0xeae8e0,.243)
 gable(bay,3.019,2.082,2.812,.967,0xe6e4da,0x686d73)
 for(let x of [-.538,.538])pane(bay,x,1.569,.131,.756,1.356)
 for(let s of [-1,1])box(bay,s*1.176,1.564,.157,.344,1.414,.105,darkGray)
 pane(group(1.514,0,-.725,pi*.5,bay),0,1.532,0,1.126,1.312,2)
 const entry=group(-1.513,0,-.824,-pi*.5,bay)
 door(entry,0,.23,.036,0x565552,true)
 for(let k=0;k<2;k++)box(entry,0,.058*(2-k),.217+.287*k,1.362,.111*(2-k),.321,0xa6a294,'cement')
 patch(p,61.5,7.075,1.322,1.995,0xbeb4a7,'cement',.089)
 for(let y of [-2.39,1.19])hvac(group(-2.914,0,-6.743,-pi/2,g),y,.868,0)
 for(let u of [63.325,64.151])plant(p,u,7.971,.688,.841,0x594028)
 for(let x=53.243;x<58.936;x+=.221){
  let height=1.198+range(-.04,.048)
  box(p,x,height*.5,6.512,.156,height,.076,pick([0xb07959,0xbe8967,0xb18568]),'wood')
 }
 for(let h of [.342,.913])box(p,56.133,h,6.602,5.951,.075,.075,0x7d5b4e)
 for(let x of [53.137,55.992,59.04])box(p,x,.651,6.697,.124,1.303,.112,0x89624a)
 for(let j=0;j<7;j++)plant(p,52.576+range(-.7,.73),7.223+j*2.369,range(1.23,2.661),range(2.664,4.842),pick([0x6b733b,0x596632,0x656e39]))
 park(p,45.185,10.316,.671,0xd8dbd9,1)
 park(p,33.294,9.479,.023,0x4d545b,2)
 // The duplex has mirrored entrances under one continuous, bracketed hip roof.
 const duplex=group(76.101,0,10.958,pi,p),lining=0xd7d3c7
 walls(duplex,8.139,12.055,5.912,lining,.404)
 hip(duplex,8.139,12.055,5.889,1.881,0x616773)
 pediment(duplex,0,5.943,-.189,5.646,1.583,3.918,lining,white,0x606573,'side')
 box(duplex,0,.241,.879,8.698,.472,1.922,0xb9b2a3,'wood')
 box(duplex,0,.498,.931,8.822,.067,1.874,0x9c907f,'wood')
 porchRoof(duplex,0,2.873,9.161,1.899,.76,0x686b73)
 for(let s of [-1,1]){
  pane(duplex,s*1.355,4.655,.014,1.302,1.334,2)
  pane(duplex,s*1.369,1.914,.02,1.412,1.375,2)
  door(duplex,s*3.143,.517,.089,0xf4f0e8)
  let side=group(s*4.088,0,-6.018,s*pi*.5,duplex)
  for(let j of [-3.982,-1.021,3.332]){
   pane(side,j,4.569,.039,.847,1.11)
   if(j<1.3)pane(side,j,1.847,.028,1.136,1.197,2)
  }
  for(let pos of [.179,4.036]){
   box(duplex,s*pos,1.657,1.747,.12,2.341,.124,white)
   for(let y of [.617,2.712])box(duplex,s*pos,y,1.748,.21,.224,.21,0xd3d2c7)
  }
  for(let j=0;j<13;j++)box(duplex,s*(1.681+j*.183),.897,1.716,.066,.787,.051,white)
  for(let y of [.557,1.328])box(duplex,s*2.782,y,1.719,2.562,.083,.116,white)
  box(duplex,s*2.864,1.22,1.858,1.387,.256,.344,0x374841)
  box(duplex,s*2.864,1.358,1.855,1.424,.063,.37,0x212c26)
  for(let j=0;j<5;j++)plant(duplex,s*(2.273+j*.283),1.852,.198,.387,0x6a7734)
  gooseneck(duplex,s*2.371,2.236,.1)
  box(duplex,s*2.392,1.616,.141,.439,.228,.287,0x645c51)
  for(let i=0;i<3;i++)box(duplex,s*.85,.075*(3-i),2.05+i*.29,1.435,.148*(3-i),.375,0x81817b,'cement')
 }
 apronLot(p,65.177,71.911,4.653,30.691,0xcebca6,'washed',.024)
 apronLot(p,74.127,78.212,5.832,8.997,0xd5ccbb,'cement',.057)
 apronLot(p,80.44,87.96,4.53,31.884,0xbcb2a4,'lot',.026)
 apronLot(p,79.332,102.208,27.991,37.313,0xc7c5bd,'road',.023)
 park(p,70.491,12.694,pi+.016,0x2e353d,1)
 park(p,83.681,29.12,.177,0x242f40,0)
 for(let x of [74.328,77.472,78.772])plant(p,x,7.886,.621,.733,0x39492a)
 plant(p,80.775,8.512,2.229,6.732,0x8c803f)
 for(let x of [86.704,89.617,92.531])plant(p,x,20.949+range(-1,1),2.841,range(4.227,7.712),0x667233)
 for(let j=0;j<18;j++)plant(p,52.8+range(-1.05,1.22),8.626+j*.754,range(.99,1.628),range(1.8,3.624),pick([0x566126,0x526926,0x617237]))
 for(let x of [57.788,62.012,79.107,81.64,104.527,116.877])plant(p,x,33.612+range(-2.41,2.121),3.281,range(6.201,10.342),pick([0x6f792c,0x505d2d,0x4b652c]))
}
