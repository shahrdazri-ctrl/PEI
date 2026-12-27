// Street View source: Upper Hill • sage with pumpkins (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DDl7ocsyfCI7srxxg_A4lw&heading=245&pitch=0&fov=100
// Pale green house with a slightly recessed side on the left. Both
// entries open on a shared platform with stairs at the short end.
{
 const q=group(-245.471,0,-.467,0,p)
 const moss=0xb3bf97,whitewash=0xf3efdf,coal=0x242633,wood=0x9d886d
 walls(q,11.159,10.22,6.928,moss,.64)
 hip(q,11.328,10.427,6.95,1.843,0x6e7069)
 box(q,0,6.656,.184,11.743,.179,.434,whitewash)
 box(q,-3.756,3.976,.302,2.895,5.822,.619,moss,'side')
 box(q,-3.756,.481,.301,2.882,.979,.607,0x82634e,'brick')
 for(let u of [-5.206,-2.295])box(q,u,3.581,.624,.111,6.203,.145,whitewash)
 for(let [u,z] of [[-3.737,.65],[3.681,.062]]){
  for(let h of [2.548,5.596])pane(q,u,h,z,.941,1.733)
  pane(q,u,.385,z,.853,.449,2,0x948e79)
  box(q,u,1.543,z+.095,1.175,.081,.169,whitewash)
 }
 pane(q,-.695,5.596,.071,.916,1.619)
 pane(q,.793,5.596,.071,.916,1.619)
 for(let k of [-1,1]){
  const x=k*1.008
  door(q,x,.961,.126,k<0?0x242936:0xdedbcf,true)
  box(q,x,2.829,.254,.716,.057,.047,whitewash)
  box(q,x,2.302,.277,.686,1.143,.065,0x354147,'glass')
  pane(q,x,3.413,.102,.951,.405)
  box(q,x,3.687,.115,1.268,.131,.194,whitewash)
  lightFixture(q,x*1.899,3.237,.09)
  box(q,x*2.202,1.918,k<0?.742:.16,.43,.241,.17,0x393941)
 }
 const side=group(-5.577,0,-5.512,-pi*.5,q)
 for(let y of [2.648,5.651])pane(side,-2.552,y,.044,.96,1.632)
 porchRoof(q,0,3.954,3.706,.986,.435,0x6d6050)
 const porch=group(.006,0,.072,0,q)
 box(porch,0,.835,.807,3.688,.172,1.633,wood,'wood')
 const grille=group(0,0,1.581,0,porch)
 for(let s of [-1,1])for(let j=-9;j<=9;j++){
  let x=j*.212,a=Math.max(-.366,-1.814-x),b=Math.min(.366,1.814-x)
  if(a<b)beam(grille,[x+a,.422+a*s,.026*s],[x+b,.422+b*s,.026*s],.026,wood)
 }
 apartmentRail(porch,0,.915,1.613,3.707,0,coal)
 apartmentRail(porch,1.835,.916,.866,1.453,pi*.5,coal)
 const t=group(-1.815,0,.957,-pi*.5,porch)
 steps(t,0,0,.906,1.19,5,.255,coal,wood)
 for(let [x,y,z,r] of [[-.454,.914,1.123,.197],[-.104,.921,1.365,.164],[-.487,1.25,1.097,.14],[2.166,.027,1.553,.204],[2.412,.033,1.478,.139]])pumpkin(porch,x,y,z,r)
 const wreath=group(1.005,2.583,.333,0,q)
 for(let j=0;j<17;j++){
  let a=tau*j/17
  part(wreath,new T.IcosahedronGeometry(1,0),.205*Math.sin(a),.205*Math.cos(a),0,.078,.066,.063,pick([0x4e6430,0x827038,0x945336]))
 }
 for(let x of [-5.59,5.59])drain(q,x,6.923)
 heatPump(q,-5.017,.875,.727)
 container(q,-3.824,1.52,0x333635)
 apronLot(q,-5.571,4.996,.39,2.031,0xa6967b,'lot')
 gardenFringe(q,[-2.292,1.911],[.98,2.134],.207,.327,108,[0x5d7233,0x57722d,0x3e5b2a])
 apronLot(p,-254.061,-251.089,-16.56,2.677,0x9f948c,'road')
 trailBike(p,-251.842,-5.756,.027,0x3c4465,.039,-.19)
 grove(p,[[-248.113,-16.06,8.061,3.543,0x76813b],[-238.507,-18.69,11.445,4.067,0x586831]])
}
