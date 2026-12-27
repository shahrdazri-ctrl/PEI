// Street View source: Walthen stairwell (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=nsL8KE2659SiOJxY9bHcfA&heading=245&pitch=0&fov=100
// The white walk-up sits back behind a gravel lot. A low front wing
// masks most of the projecting second storey when viewed from the north.
{
 const c=0xeae8e0,top=0x6c625d
 const q=group(-96.585,0,-20.749,0,p)
 walls(q,12.087,8.027,5.968,c,.156)
 hip(q,12.116,8.134,6.013,2.524,top)
 let dormer=group(.514,0,-1.037,0,q)
 box(dormer,.003,6.994,-1.891,4.971,2.204,3.941,c,'side')
 box(dormer,.007,8.196,-1.887,5.337,.177,4.129,0xb3b2ad,'tin')
 for(let x of [-1.712,-.056,1.682])pane(dormer,x,7.159,.141,.785,1.131)
 let add=group(-2.612,0,3.612,0,q)
 walls(add,9.414,5.898,3.218,c,.044)
 box(add,0,3.246,-2.896,9.664,.245,6.162,0xdfdbd1,'tin')
 box(add,0,3.425,-2.866,9.669,.113,6.142,0x67635b)
 let bay=group(4.217,0,3.382,0,q)
 walls(bay,4.437,3.549,5.354,c,.09)
 box(bay,0,5.429,-1.762,4.552,.163,3.829,0xd9d3c4,'tin')
 apartmentRail(bay,0,5.511,.035,4.579,0,0x98816d)
 for(let s of [-1,1])apartmentRail(bay,s*2.178,5.582,-1.642,3.395,pi*.5,0x998577)
 for(let [x,y,w,h,n] of [[1.944,4.795,.431,1.033,1],[.067,4.316,.731,1.182,1],[-1.69,4.929,.705,.69,1]])pane(q,x,y,.12,w,h,n)
 for(let x of [-.985,1.236]){
  pane(bay,x,4.12,.105,.718,.789)
  pane(bay,x,1.726,.103,.762,x>0?1.393:.628)
 }
 pane(add,3.586,1.715,.116,.725,.661)
 pane(add,2.381,1.455,.108,.827,1.597)
 let end=group(6.492,0,-.789,pi*.5,q)
 let low=group(-7.426,0,.953,-pi*.5,q)
 pane(low,-.221,1.829,.129,.894,1.167)
 door(low,1.61,.179,.105,white)
 for(let z of [-3.26,1.481,3.373])pane(end,z,1.729,.117,.819,1.229)
 door(end,-1.973,3.114,.09,0xcabbad)
 pane(end,2.834,4.223,.139,.842,1.032)
 door(end,-.018,5.798,.074,0x504539)
 const cedar=0xb08b6a
 for(let j=0;j<=2;j++){
  let x=j%2?-2.085:2.411,y=j*2.931+.092,z=j===2?.668:1.895
  if(j){
   box(end,x,y-.078,z,1.651,.166,1.339,cedar,'wood')
   apartmentRail(end,x,y,z+.648,1.625,0,cedar)
   apartmentRail(end,x+(j===2?.808:-.809),y,z,1.283,pi*.5,cedar)
   const stair=group(x+(j===2?-.787:.799),y-2.921,z,j===2?-pi*.5:pi*.5,end)
   steps(stair,0,0,2.921,1.189,14,.207,cedar,cedar)
   for(let k of [-.62,.62])box(end,x+k,y*.508,z+.607,.117,y,.127,cedar,'wood')
  }
 }
 const balcony=group(-5.942,0,-3.084,-pi*.5,q)
 door(balcony,2.236,3.127,.136,0x605650)
 box(balcony,1.899,3.129,.773,2.326,.159,1.354,0x847967)
 apartmentRail(balcony,1.907,3.156,1.403,2.367,0,0x686966)
 steps(group(.742,0,.874,-pi*.5,balcony),0,.02,3.183,1.162,16,.25,0x514846,0x978572)
 chimneypot(q,1.954,8.783,-3.938,.418,2.039,0x9f543e)
 apronLot(p,-104.154,-79.758,-10.481,-5.044,0xb9a899,'lot')
 apronLot(p,-92.384,-80.042,-12.867,-9.801,0xc0ad97,'lot',.0204)
 apronLot(p,-89.637,-80.123,-32.229,-12.191,0xbaab99,'lot')
 apronLot(p,-104.232,-80.137,-5.87,-5.003,0x8c8272,'road',.02)
 // A mix of the older and later views. The red car appears in the
 // single stall closest to the tree across from the intersection.
 for(let [x,z,a,col,k] of [[-102.071,-8.643,3.482,0xa12226,9],[-99.081,-8.545,3.241,0x514041,0],[-96.427,-8.417,3.245,0xc5bbb8,0],[-93.365,-8.138,3.077,0x304660,3]])park(p,x,z,a,col,k)
 let shed=frontage(p,-79.015,-19.351,3.042,4.337,2.279,.621,0xd2cebf,false,0x777579)
 for(let i=-1;i<=1;i++){
  box(shed,i*.947,1.404,.081,.902,1.569,.05,0x343b48,'glass')
  box(shed,i*.942,.403,.093,.903,.372,.061,0x918978)
 }
 container(p,-78.468,-18.063,0x454143)
 for(let i=0;i<4;i++)columnFir(p,-80.947,-18.674-i*.971,.639,2.156,0x5d6028)
 let dumpster=group(-82.98,0,-18.411,.07,p)
 box(dumpster,0,.688,0,2.202,1.316,1.498,0x2f3231)
 box(dumpster,0,1.398,0,2.289,.174,1.556,0x252425)
 box(dumpster,.363,.997,.777,.583,.434,.051,0xd2cdc0)
 for(let i of [-1,1])box(dumpster,i*1.151,.873,0,.165,.173,1.414,0x303334)
 grove(p,[[-107.64,-6.304,13.817,5.978,0x516526],[-87.684,-27.944,16.093,5.512,0x586623],[-88.553,-30.903,14.449,4.478,0x5e752c],[-102.68,-29.172,14.776,5.863,0x344a27],[-110.501,-32.628,12.577,4.777,0x79362e]])
 for(let [x,z] of [[-86.533,-35.451],[-83.315,-30.521]])plant(p,x,z,3.266,9.379,0x466031)
}
// Three floors beyond the lot with two vertical window stacks flanking
// a recessed doorway. The stair tower is legible through the middle panes.
{
 const q=frontage(p,-120.645,-25.842,13.662,9.876,7.384,1.201,0xbaa491,true,0x58524e,.214)
 for(let x of [-3.946,3.961]){
  for(let y of [.844,3.37,6.115])pane(q,x,y,.107,2.806,y<2?1.044:1.414,3)
  box(q,x*.441,3.616,.133,.124,7.197,.128,white)
 }
 box(q,.001,3.806,-.086,3.423,6.955,.337,0xb7aa9a,'side')
 pane(q,0,5.088,.206,1.467,1.36,2)
 door(q,.001,.349,.228,white,true)
 for(let x of [-.616,.606])pane(q,x,1.816,.258,.307,1.34)
 steps(q,.004,.297,.332,1.988,2,.369,null)
 porchRoof(q,.004,3.052,2.655,1.354,.273,0x534b42)
 box(q,.001,.226,.838,1.926,.397,1.178,0xb5a491,'cement')
 for(let x of [-6.727,6.723])drain(q,x,7.432)
 for(let x of [-5.888,-4.66,-3.49,-2.595,1.914,2.944,5.925])plant(p,-120.647+x,-24.99,1.152,x<-3?2.863:1.437,x<1?0x53652d:0x6b7130)
 columnFir(p,-127.006,-25.27,1.017,4.336,0x495629)
 apronLot(p,-130.914,-104.279,-24.972,-10.633,0xbda998,'lot')
 apronLot(p,-128.728,-109.623,-12.576,-5.013,0xb9ac99,'lot',.0208)
 apronLot(p,-111.719,-104.364,-15.914,-9.863,0xbba995,'lot',.0217)
 for(let [x,z,a,c,k] of [[-128.17,-20.226,pi*.5,0xedede8,3],[-107.547,-18.159,-pi*.5+.021,0x716968,1],[-107.589,-20.82,-pi*.5-.012,0x183966,0],[-109.865,-10.862,.107,0x3d454d,0]])park(p,x,z,a,c,k)
 privacyPanels(p,-131.433,-17.653,pi*.5,11.842,1.834,0x937754)
 permitSign(p,-130.557,-5.601,0)
}
