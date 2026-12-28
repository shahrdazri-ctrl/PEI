// Street View source: Two ridges above the service lane (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=KHkcyXrh7MCkHBucfpLAzg&heading=177.5&pitch=12.5&fov=39.18
// The front ridge runs almost at right angles to the street. The
// Cumberland dormer interrupts the gutter immediately over the sign.
// Slope coordinates run left to right as seen from outside.
function shopSlope(owner,l,r,h,H,F,R,ends=1,c=tile){
 const run=r-l,rise=H-h,m=Math.hypot(run,rise)
 const slope=group((l+r)*.5,(h+H)*.5,(F+R)*.5,0,owner)
 slope.rotation.z=Math.atan2(rise,run)
 const len=F-R
 box(slope,0,-.058,0,m+.023,.115,len,c,'roof')
 box(slope,0,-.123,0,m+.021,.024,len-.013,pearl)
 for(let [s,bit] of [[1,1],[-1,2]])if(ends&bit){
  const z=s*(len*.5-.039)
  box(slope,0,-.124,z,m+.033,.211,.091,white)
  box(slope,0,-.039,z+s*.045,m+.048,.031,.039,aluminium)
  box(slope,0,-.22,z-s*.009,m+.019,.036,.119,gutter)
  box(slope,0,-.011,z+s*.003,m+.076,.021,.112,0x515253)
  for(let i=1;i<Math.floor(m/.703);i++){
   box(slope,.703*i-.5*m,-.086,z+s*.05,.013,.012,.012,zinc)
  }
 }
}
function shopGutter(p,x,y,A,B,s){
 const mid=(A+B)*.5,len=A-B
 box(p,x-s*.181,y-.117,mid,.344,.151,len,snow)
 box(p,x-s*.193,y-.191,mid,.388,.021,len-.012,gutter)
 box(p,x+.047*s,y-.071,mid,.118,.128,len+.007,gutter)
 box(p,x+.091*s,y-.02,mid,.075,.031,len+.012,white)
 box(p,x+.119*s,y-.065,mid,.016,.098,len+.017,pearl)
 box(p,x+.082*s,y-.119,mid,.089,.047,len+.017,aluminium).rotation.z=s*.459
 const n=Math.floor(len/.774)
 for(let i=0;i<n;i++){
  const z=A-(i+.5)*len/n
  box(p,x+.064*s,y-.062,z,.138,.117,.016,aluminium)
  box(p,x+.079*s,y-.018,z,.104,.038,.032,aluminium)
 }
 for(let z of [A,B])box(p,x+.058*s,y-.073,z,.128,.141,.012,white)
}
function shopVent(owner,x,y,z){
 const a=group(x,y,z,0,owner)
 box(a,0,0,.017,.239,.346,.069,pearl)
 box(a,0,0,.055,.201,.303,.021,soot)
 for(let i=-4;i<=4;i++)box(a,0,i*.03,.072,.188,.016,.029,slate).rotation.x=.51
 box(a,0,.167,.068,.254,.025,.077,white)
 box(a,0,-.174,.063,.23,.025,.08,gutter)
}
const dormer=group(4.387,0,-5.846,pi/2,q)
{
 const F=.315,R=-9.425
 function plane(s,r,z,w,ends=0){
  const y=top-r*1.063
  if(s>0)shopSlope(q,0,r,top,y,z,w,ends)
  else shopSlope(q,-r,0,y,top,z,w,ends)
 }
 // Both dormers physically cut through the shingle course. The
 // flashing follows two different roof pitches on the west side.
 for(let [s,L,U,r] of [[1,-5.333,-6.359,3.534],[-1,-5.328,-7.927,3.872]]){
  plane(s,4.694,F,L,1)
  plane(s,r,L,U)
  plane(s,4.694,U,R,2)
  shopGutter(q,4.656*s,5.194,F-.072,L,s)
  shopGutter(q,4.656*s,5.194,U,R+.063,s)
  for(let [a,b] of [[F-.076,L],[U,R+.06]]){
   for(let j=1;j<(a-b)/.312;j++){
    box(q,s*4.473,4.986,a-.312*j,.323,.007,.013,aluminium)
   }
  }
 }
 // Ridge caps laid over one another, stepping down either slope.
 for(let i=0;i<41;i++){
  const z=F-.128-i*.237
  for(let s of [-1,1]){
   box(q,s*.044,top-.03,z,.152,.033,.248,i%5?0x515254:0x48494c,'roof').rotation.z=-s*.813
  }
 }
 shopVent(q,-.029,9.171,.018)
 shopVent(rearGable,-.097,9.084,.021)
 // Square brick stack, counterflashing, concrete collar, narrow
 // metal flue and its raised rain cap.
 const chim=group(.076,0,-6.372,0,q)
 box(chim,0,10.337,0,.36,1.101,.45,0x6b6058,'brick')
 for(let s of [-1,1]){
  box(chim,s*.193,10.007,0,.04,.184,.541,zinc)
  box(chim,s*.278,9.926,0,.236,.025,.54,slate).rotation.z=-s*.8
  box(chim,s*.179,10.114,0,.031,.027,.549,aluminium)
 }
 box(chim,0,10.848,0,.452,.061,.527,0x867e73,'cement')
 box(chim,0,10.909,0,.411,.079,.483,0x8d887e,'cement')
 box(chim,0,10.969,0,.391,.063,.45,0x9a968b,'cement')
 post(chim,0,11.119,.006,.092,.259,0xb6bec4)
 post(chim,0,11.238,.006,.095,.031,iron)
 for(let s of [-1,1])post(chim,s*.083,11.285,.006,.008,.119,zinc)
 part(chim,new T.CylinderGeometry(.043,.179,.061,15),0,11.366,0,1,1,1,slate)
 post(chim,0,11.337,0,.18,.017,iron)
 // Small dormer facing Cumberland. Build its cheeks behind the
 // window and cut the roof back between them rather than glazing
 // over a shingle face.
 box(dormer,0,5.594,-.551,1.057,1.144,1.103,siding,'side')
 box(dormer,0,6.111,-.401,1.058,.141,.902,siding,'side')
 triangle(dormer,0,.01,.544,6.154,.68,siding,3)
 for(let s of [-1,1]){
  box(dormer,s*.511,5.432,.006,.076,1.493,.119,white)
  box(dormer,s*.505,4.727,.022,.075,.083,.101,aluminium)
  face(dormer,[[s*.529,6.18,0],[s*.529,6.18,-1.16],[s*.529,5.12,0]],siding,'side')
  box(dormer,s*.549,5.623,-.403,.109,.055,1.551,slate).rotation.x=.8
  if(s>0)shopSlope(dormer,0,.725,6.936,6.087,.239,-1.434,1)
  else shopSlope(dormer,-.725,0,6.087,6.936,.239,-1.434,1)
  box(dormer,s*.63,6.03,-.417,.149,.104,1.161,gutter)
 }
 box(dormer,0,6.912,-.598,.109,.052,1.691,0x4c5152,'roof')
 box(dormer,0,6.195,.06,1.135,.082,.142,pearl)
 box(dormer,0,5.096,-.189,1.112,.185,.422,siding,'side')
}
