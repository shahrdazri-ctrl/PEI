// Street View source: Five low lights on the Vocational Wing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=LhTdKsz9AGWNl_nSLQpOHQ&heading=295.21&pitch=-1.78&fov=25.5
// First group on Grafton. The glazed opening near the ground is
// shorter at BOTH ends. Three stone sills at the top support two
// narrow openings and one wide four-column sash.
function vocationalFront(first,last,lower,middle,upper,walkFrom=first,setting={}){
 const {p=group(0,1.2,346.917,0,euston),foot=.444,head=2.47,midFoot=3.977,midHead=6.67,
  highFoot=8.139,highHead=10.839}=setting
 function wall(a,b,y,h,tone=0x9f614e){
  if(a<b)box(p,(a+b)/2,(y+h)/2,-.146,b-a,h-y,.292,tone,'faceBrick')
 }
 // Solid courses between the openings with the recesses cut out
 // all the way through the wall. The rebates close behind the sash.
 function between(openings,y,h){
  let x=first
  for(const [a,b] of openings){
   wall(x,a,y,h)
   x=b
  }
  wall(x,last,y,h)
 }
 const span=last-first,x=(first+last)/2
 between([[lower[0],lower.at(-1)]],foot,head)
 between([[middle[0],middle.at(-1)]],midFoot,midHead)
 between(upper,highFoot,highHead)
 const plinth=-.366
 box(p,x,(plinth+foot)/2,-.13,span,foot-plinth,.325,vocationalStone(0xa89984),'cement')
 box(p,x,foot-.013,.025,span,.026,.031,vocationalStone(0xb4a38d),'cement')
 wall(first,last,head,midFoot)
 wall(first,last,midHead,highFoot)
 wall(first,last,highHead,11.165)
 // Whitish brick immediately above the keys varies almost course
 // by course. Keep the bond of the red brick through the weathering.
 const w=Math.ceil(span/.073),height=12.41-11.165
 const geo=new T.BoxGeometry(1,1,1,w,33,1)
 const verts=geo.attributes.position,stain=geo.userData.stain=new Float32Array(verts.count*3).fill(1)
 for(let i=0;i<verts.count;i++){
  if(verts.getZ(i)<.49)continue
  const u=x+verts.getX(i)*span,t=verts.getY(i)+.5
  const row=Math.round(16.78*t),k=Math.floor(u/.214+.5*(row%2))
  const rough=.5+.5*Math.cos(k*21.76+Math.sin(row*14.46+k*6.82)*19.27)
  const variation=.72+.13*Math.cos(u*5.7)+.15*Math.cos(row*.625+u*2.49)
  const a=(.31+.69*rough)*variation*(.67+.33*softstep(.03,.27,t))
  stain.set([1+.65*a,1+1.63*a,1+2.02*a],3*i)
 }
 part(p,geo,x,11.165+height/2,-.146,span,height,.292,0xb48268,'faceBrick')
 recordParcel(p,x,-.146,span,.292)
 // Walk in from the Grafton pavement, including the gap between
 // the fence return and the first pier, clear of the play yard.
 walkLot(p,walkFrom,last,0,setting.reach??10.493)
 return p
}
function vocationalCourse(p,joints,high=joints){
 for(let i=1;i<joints.length;i++){
  const a=joints[i-1],w=joints[i]-a,x=a+w/2
  box(p,x,2.673,.052,w-.008,.402,.149,vocationalStone(i%2?0xbba88d:0xbca991),'cement')
  box(p,x,2.896,.051,w-.008,.061,.154,vocationalStone(0xc6b49a),'cement').rotation.x=.119
  box(p,x,2.468,.097,w-.004,.014,.064,0x7e6f5b)
 }
 for(let i=1;i<high.length;i++){
  const a=high[i-1],w=high[i]-a,x=a+w/2
  box(p,x,7.151,.012,w-.008,.269,.082,vocationalStone(i%2?0xbca992:0xc3af98),'cement')
  box(p,x,7.016,.041,w-.004,.014,.028,0x887560)
 }
}
function vocationalJoint(p,x,y,h,z,tilt=0){
 box(p,x,y+h/2,z,.011,h,.008,0x8b806d).rotation.z=tilt
 box(p,x+.011,y+h/2,z,.007,h,.006,0xcfbda7).rotation.z=tilt
}
{
 const a=255.933,b=261.19
 const lower=[256.748,257.422,258.041,259.307,259.931,260.603]
 const middle=[256.495,257.208,257.924,259.386,260.107,260.811]
 const upper=[[256.494,257.534],[257.932,259.369],[259.775,260.821]]
 const p=vocationalFront(a,b,lower,middle,upper,253.706)
 vocationalCourse(p,[a,256.683,257.974,259.341,260.033,b])
 vocationalCoping(p,a,b,[258.439,260.908])
 // Three pale repairs cross the dark base, the last one canted
 // towards the centre. They stop under the folded white sill.
 for(const [x,foot,t] of [[257.254,.108,.052],[258.323,.089,-.143],[259.203,.064,-.139]]){
  const h=.393-foot
  box(p,x,foot+h/2,.037,.059,h,.014,vocationalStone(0xb9ad99),'cement').rotation.z=t
  box(p,x+.011,foot+h/2,.045,.015,h-.016,.004,0xccc2ad).rotation.z=t
 }
 vocationalSash(p,lower,.444,2.47,1.124,[1.17,1.169,1.168,2.17,2.179],
  {cellar:true,depth:.019,width:.12,blind:0xe0ebdf,obscured:[0,1,3,4],sill:.053})
 vocationalSash(p,middle,3.977,6.67,5.091,[4.877,4.874,4.753,4.621,4.632],
  {width:.161,depth:.103,blind:0xcedaba,colours:[,,0xe2e2cd,0xbfc4a5,0xbfc2ac],obscured:[0,3,4]})
 vocationalHead(p,middle[0],middle.at(-1),6.67)
 for(const u of [257.142,257.931,259.363])vocationalJoint(p,u,3.86,.108,.059,u<257.2?.244:0)
 for(const [i,edges] of upper.entries()){
  const [u,v]=edges
  const shade=[0xe6e7d8,0xd7d9c8,0x75888f][i]
  vocationalSash(p,edges,8.139,10.839,9.184,[[8.514,8.254,8.241][i]],
   {top:true,depth:.153,blind:shade})
  vocationalHead(p,u,v,10.839,true)
  vocationalJoint(p,[257.158,258.338,260.279][i],8.023,.107,.021,i?-.043:.364)
 }
 // Small dark catch on the meeting rail of the broad light.
 box(p,258.631,5.147,-.088,.121,.019,.037,0x3c423f)
 for(const x of [258.605,258.673])
  post(p,x,5.155,-.071,.016,.029,0x595e56).rotation.x=pi/2
 // The reveal is deeper under this group. The toe of the light
 // shelf masks part of the last orange cluster when seen from GW3.
 box(p,260.237,1.221,-.124,.477,.061,.176,0xb7bdad)
 box(p,260.244,.632,-.087,.457,.126,.066,0xb1aa98)
 box(p,260.246,.698,-.053,.455,.028,.073,0xc7c0af)
 const round=new T.SphereGeometry(1,14,9)
 part(p,round,260.235,.621,-.046,.101,.062,.012,0x2d2c28)
 for(const [x,y] of [[258.694,.823],[258.818,.821],[258.764,.726]]){
  part(p,round,x,y,-.062,.053,.046,.024,0x526045)
  part(p,round,x,y,-.044,.027,.026,.011,0x2c332b)
 }
 // Parallax between the two closest stations puts the large warm
 // shape 1.40 m behind the wall. The other two share only one
 // bearing. Their depth, folds and means of support are uncertain.
 const old=seed
 seed=259810
 for(const [x,y,r,colours] of [
  [259.81,1.3,.155,[0xc25328,0xb44324,0xcf6125,0xa2371b]],
  [259.28,1.338,.102,[0xc0817c,0xcc9391,0xb1747b,0xb66c66]],
  [258.98,1.675,.093,[0xad5420,0x99441d,0xc4602b,0xb95122]]]){
  const z=-1.403
  const colour=c=>new T.Color(c).multiplyScalar(2.16)
  part(p,round,x,y,z,r,r*.93,r*.89,colour(colours[1]))
  for(let j=0;j<37;j++){
   const a=2.39996*j,b=Math.asin((j+.5)/37)
   const l=r*range(.717,.948),s=r*range(.169,.285)
   const q=part(p,round,x+l*Math.cos(b)*Math.cos(a),y+l*Math.cos(b)*Math.sin(a),
    z+l*Math.sin(b),s,s*.811,s*.796,colour(pick(colours)))
   q.rotation.z=a
  }
 }
 seed=old
}
