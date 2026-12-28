// Street View source: Overhead door at the dairy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=273&pitch=3&fov=86.81
// Local x runs into the drive, away from Fitzroy. Z points through
// the opening towards Holland College. The white front turns to red
// corrugated metal at the corner. The closed overhead door is white.
{
 const p=euston,save=seed
 seed=232451
 const tin=0x953b40,dark=0x572930,zinc=0xb5bec7,lip=0xdce1e4,rubber=0x292934
 function rib(q,a,b,lo,hi,c=tin,pitch=.112){
  const h=hi-lo,y=(hi+lo)/2,w=b-a
  box(q,a+w/2,y,-.076,w,h,.147,c,'sheet')
  for(let x=a+pitch*.5;x<b;x+=pitch)
   box(q,x,y,-.002,.016,h,.022,c,'sheet')
 }
 function flashing(q,a,b,y){
  box(q,(a+b)/2,y-.09,-.058,b-a,.176,.196,zinc,'sheet')
  box(q,(a+b)/2,y-.012,-.058,b-a+.014,.036,.234,lip)
  box(q,(a+b)/2,y-.181,.024,b-a,.017,.054,0x62697a)
 }
 function flood(q,x,y){
  box(q,x,y,.056,.392,.297,.121,rubber)
  box(q,x,y,.127,.335,.188,.036,0xe4cd96)
  box(q,x,y+.122,.141,.391,.041,.112,0x41424a)
  for(let s of [-1,1])box(q,x+s*.175,y,.148,.023,.235,.052,0x5a5961)
 }
 const side=group(228.196,0,112.092,pi/2+.007,p)
 recordParcel(side,8.06,-.246,16.12,.54)
 box(side,8.054,2.723,-.336,16.094,5.441,.331,0x615955)
 box(side,8.054,.423,-.088,16.102,1.037,.162,0x797472,'cement')
 box(side,.115,3.482,-.078,.232,5.012,.168,0xe3e9f0,'paintedBrick')
 box(side,.115,.446,-.069,.23,1.093,.135,0x444b61,'cement')
 rib(side,.232,3.551,.953,5.973)
 rib(side,3.551,6.683,4.336,5.973)
 rib(side,6.683,16.115,.953,5.973)
 flashing(side,0,16.18,6.09)
 // Weather seal, galvanized tracks and exposed wood above the door.
 const door=group(5.116,0,-.092,0,side)
 box(door,0,2.642,0,3.142,3.377,.106,rubber)
 for(let i=0;i<7;i++){
  const y=1.039+(i+.5)*.435
  box(door,0,y,.062,3.012,.424,.032,0xc8cbd1,'sheet')
  box(door,0,y+.194,.081,3.009,.024,.013,zinc)
  for(let s of [-1,1])box(door,s*1.437,y+.207,.097,.063,.068,.024,0x858c94)
 }
 for(let s of [-1,1]){
  box(door,s*1.544,2.643,.06,.056,3.425,.13,lip)
  box(door,s*1.601,2.655,.098,.049,3.463,.049,dark)
 }
 box(door,0,4.196,.028,3.032,.25,.06,0x684b35)
 for(let y of [4.082,4.312])box(door,0,y,.093,3.074,.043,.117,0xc1976b)
 for(let i=0;i<=8;i++)box(door,-1.494+i*.374,4.201,.097,.042,.213,.111,0xc29872)
 box(door,0,.985,.209,3.217,.105,.562,0x939292,'cement')
 flood(side,5.337,5.04)
 // Round rain leader and smaller surface runs. A segmented bend takes
 // the leader over the lip of the parapet.
 const pipe=(q,pts,r,c)=>{for(let i=1;i<pts.length;i++)beam(q,pts[i-1],pts[i],r,c)}
 pipe(side,[[2.12,.505,.129],[2.12,5.966,.129],[2.12,6.113,.073],
  [2.12,6.181,-.039],[2.12,6.187,-.218],[2.12,6.079,-.352]],.106,0x888f9d)
 for(let y=1.12;y<6;y+=1.16)post(side,2.12,y,.129,.117,.048,zinc)
 pipe(side,[[.547,1.852,.07],[3.011,1.852,.07],[3.012,5.397,.07]],.023,zinc)
 for(let y of [2.031,3.446,4.884])box(side,3.012,y,.053,.088,.034,.12,zinc)
 pipe(side,[[10.243,4.741,.067],[10.243,1.083,.067],[10.832,1.083,.067]],.048,rubber)
 box(side,10.249,.954,.209,1.284,.237,.42,0x555252,'cement')
 for(let y of [1.856,3.274,4.646])box(side,10.24,y,.056,.151,.028,.126,0x656268)
 // Timber waste bin to the north of the black pipe.
 const bin=group(14.017,.876,.658,-.076,side)
 for(let i of [-1,1]){
  box(bin,i*.961,.367,0,.048,.649,.921,0x513927)
  box(bin,0,.342,i*.44,1.911,.584,.04,0x754e38)
  box(bin,i*.814,.063,0,.113,.116,1.102,0x554133)
  box(bin,0,.624,i*.452,2.037,.053,.068,0x443631)
 }
 for(let j=0;j<4;j++)box(bin,0,.701+j*.021,j*.189-.266,2.282-j*.117,.036,.154,0x8b7058).rotation.y=.04*j
 recordParcel(bin,0,0,2.021,.951,false)
 // INCLUDE adlGate
 // INCLUDE adlTower
 // INCLUDE adlTanks
 // INCLUDE adlDock
 // INCLUDE adlTrucks
 seed=save
}
