// Street View source: College lane from the Grafton entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=A830HZr2hjzexo30zQgZbw&heading=332&pitch=1&fov=100
// The worn shoulder and arched hall curb approach the street at different
// angles. Follow both edges through the flare into Grafton.
const collegeExitCuts=[[346.54,-309.471,-299.112],[350.414,-309.284,-299.191],
 [354.994,-309.097,-299.202],[355.661,-309.083,-299.281],[356.287,-309.549,-299.304],
 [356.819,-310.274,-299.326],[357.134,-311.342,-299.34],[358.86,-311.342,-299.413],
 [359.991,-311.342,-299.914]]
{
 const save=seed,p=euston
 seed=303346
 const lane=curvingRoad(southCumberland,collegeExitCuts,0xc1b2a5,.029,[false,false],[[],[]],18)
 lane.walk(0,346.54,354.994,z=>311.526+lane.edge(z,1))
 // Complete the concrete between the last straight panel and the stairs.
 const corner=[311.338,.119,354.973]
 for(let j=2;j<6;j++){
  const a=collegeExitCuts[j],b=collegeExitCuts[j+1]
  const edge=(s,y)=>[-s[1],y,s[0]]
  face(p,[corner,edge(a,.118),edge(b,.118)],0xcebead,'cement')
  face(p,[edge(a,.019),edge(a,.118),edge(b,.118),edge(b,.019)],0x9d9084,'cement')
 }
 patch(p,311.348,355.239,.072,2.122,0xcabaaa,'cement',.121)
 // A concrete ramp to the parking spaces wraps past the first utility pole.
 const postBase=group(298.836,0,357.235,-.037,p)
 post(postBase,0,5.91,0,.179,11.847,0x938573,'wood')
 post(postBase,.152,4.327,.141,.038,8.592,0xaba79c)
 post(postBase,.155,1.729,.163,.055,3.431,0x999996)
 box(postBase,0,11.984,0,2.753,.142,.164,0x977d62,'wood')
 for(let x of [-1.208,0,1.208]){
  post(postBase,x,12.158,0,.042,.309,iron)
  for(let j=0;j<3;j++)post(postBase,x,12.229+.061*j,0,.085,.037,0x4a483e)
 }
 for(let i=0;i<3;i++)beam(postBase,[-.037+i*.11,10.43,.072],[-1.61+i*.114,.039,-2.002],.013,0x746858)
 seed=save
}
