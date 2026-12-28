// Street View source: Drawbar above the gravel (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=-9fRpC3Hrc_50LydsBuGJw&heading=312&pitch=-3&fov=31.95
// The white vehicle is a folded camping trailer. The drawbar, crank
// and front stabiliser extend behind the roadside cart on the gravel.
{
 const p=edBlue,ivory=0xebe9e0,steel=0x6b6860,trim=0xb9b7ab
 const q=group(486.698,0,229.642,-.04,p)
 box(q,0,-1.674,-1.614,1.778,.137,3.409,steel)
 box(q,0,-1.307,-1.604,2.056,.704,3.201,ivory)
 box(q,0,-.952,-1.626,2.09,.059,3.298,trim)
 box(q,0,-.851,-1.626,2.113,.157,3.308,ivory)
 box(q,0,-.762,-1.58,2.076,.036,3.17,0xf7f6f1)
 recordParcel(q,0,-1.626,2.104,3.308,false,0)
 for(let s of [-1,1]){
  const u=group(s*1.019,-1.734,-1.822,s*pi/2,q)
  post(u,0,0,0,.325,.186,0x292826).rotation.x=pi/2
  post(u,0,0,.095,.207,.027,trim).rotation.x=pi/2
  post(u,0,0,.115,.077,.05,steel).rotation.x=pi/2
  for(let j=0;j<7;j++)post(u,.143*Math.cos(j*tau/7),.143*Math.sin(j*tau/7),.111,.022,.013,steel).rotation.x=pi/2
  box(q,s*1.037,-1.451,-1.821,.135,.081,.825,ivory)
  box(q,s*1.039,-1.068,-1.624,.029,.043,3.19,trim)
  for(let z of [-.38,-3.107])box(q,s*1.055,-.964,z,.031,.174,.073,steel)
  box(q,s*.958,-1.384,.005,.069,.082,.034,0xb34a27)
  box(q,s*.94,-1.824,-.113,.062,.583,.065,steel)
  beam(q,[s*.84,-1.667,-.068],[s*.03,-1.697,1.425],.049,steel)
  for(let k=0;k<8;k++){
   const a=j=>[s*(.118+.06*Math.sin(j*.741)),-1.689-.323*Math.sin(j*pi/8),.69+j*.082]
   beam(q,a(k),a(k+1),.013,0x343231)
  }
 }
 box(q,0,-1.671,1.429,.151,.112,.332,0x5e5d58)
 post(q,.281,-1.758,1.137,.043,.717,steel)
 post(q,.281,-2.118,1.137,.122,.036,iron)
 beam(q,[.281,-1.403,1.137],[.15,-1.403,1.137],.019,steel)
 post(q,.143,-1.366,1.137,.02,.109,iron)
 recordParcel(q,0,.431,1.199,.83,false,2)
 recordParcel(q,0,1.205,.537,.812,false,2)
 // A peaked shed stands on the pad behind the trailer. Its back is
 // hidden from the available cameras. Limit the depth to the pad.
 const shed=group(488.122,0,225.079,0,p)
 box(shed,0,-.915,-.824,1.548,1.966,1.651,0x889598,'side')
 recordParcel(shed,0,-.824,1.548,1.651)
 face(shed,[[-.774,.047,.006],[.774,.047,.006],[0,.482,.006]],0x94a0a0,'side')
 for(let s of [-1,1]){
  face(shed,[[0,.533,.133],[s*.917,.061,.133],[s*.917,.061,-1.767],[0,.533,-1.767]],0x72706a,'roof')
  box(shed,s*.451,.258,.128,1.052,.147,.054,ivory).rotation.z=-s*.476
  box(shed,s*.762,-.847,0,.053,1.857,.067,ivory)
  box(shed,s*.208,-.848,.04,.409,1.691,.051,ivory)
  box(shed,s*.442,-.85,.066,.051,1.781,.066,0xf6f4ee)
 }
 box(shed,0,.013,.073,.922,.071,.054,ivory)
 post(shed,-.049,-.866,.102,.036,.048,steel).rotation.x=pi/2
}
