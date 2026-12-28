// Street View source: White downspout and side entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=12&pitch=0&fov=33.56
// The white downspout runs past an older cable bundle at the
// west corner. Three round meters share one weathered backboard.
function hashemLead(p,path,r,col){
 for(let j=1;j<path.length;j++)beam(p,path[j-1],path[j],r,col)
}
{
 const board=group(-3.77,2.509,.097,0,q)
 const umber=0x917555,grey=0x80817b,lead=0x3a3a3d
 box(board,0,0,-.035,.723,.257,.096,umber,'wood')
 box(board,0,.111,-.008,.736,.038,.166,zinc)
 for(let i of [-1,0,1]){
  const m=group(i*.2+.038,0,.024,0,board)
  box(m,0,0,-.002,.192,.197,.08,0x686761)
  box(m,0,0,.031,.18,.181,.042,grey)
  for(let [d,r,thick,c] of [[.043,.095,.039,iron],[.074,.087,.041,0x76756b],
   [.096,.083,.02,0xb7b8b2],[.118,.073,.03,0xa4ac9e],[.136,.064,.01,0xd5d2c1]]){
   part(m,new T.CylinderGeometry(r,r,thick,21),0,0,d,1,1,1,c).rotation.x=pi/2
  }
  box(m,0,.013,.144,.053,.023,.009,0x4d524c)
  box(m,0,-.014,.144,.032,.007,.009,zinc)
  for(let dx of [-.033,.034])post(m,dx,-.023,.145,.005,.008,zinc).rotation.x=pi/2
 }
 for(let [x,end] of [[-4.034,.918],[-3.917,.92],[-3.525,.924]]){
  box(q,x,1.662,.079,.118,1.529,.061,pearl)
  box(q,x,1.669,.113,.075,1.47,.031,zinc)
  post(q,x,1.666,.136,.022,1.463,lead)
  box(q,x,end,.117,.108,.039,.108,white)
  for(let s of [-1,1])box(q,x+.044*s,1.658,.122,.021,1.489,.055,white)
 }
 for(let [y,c] of [[2.248,0x777565],[1.935,0x75796a]]){
  box(q,-3.779,y,.054,.201,.247,.119,lead)
  box(q,-3.778,y,.087,.229,.211,.147,c)
  box(q,-3.772,y,.156,.212,.212,.046,c===0x777565?0x908e7e:0x919788)
  box(q,-3.731,y-.103,.183,.064,.009,.022,iron)
  box(q,-3.874,y-.011,.157,.025,.074,.059,zinc)
  post(q,-3.779,y+.121,.058,.026,.08,zinc)
 }
 const drain=[[-4.716,5.044,.108],[-4.716,4.951,.149],[-4.676,4.914,.184],
  [-4.252,4.765,.19],[-4.201,4.728,.193],[-4.187,4.67,.193],
  [-4.187,2.526,.193],[-4.174,2.487,.191],[-4.128,2.448,.19],
  [-4.103,2.41,.192],[-4.103,2.329,.192],[-4.185,1.07,.175],
  [-4.185,.788,.177],[-4.18,.73,.198],[-4.175,.622,.502]]
 const vert=(x,y,z,c)=>box(q,x,y,z,.108,.041,.093,c)
 for(let j=1;j<drain.length;j++){
  const A=v(...drain[j-1]),B=v(...drain[j]),L=A.distanceTo(B)
  const section=box(q,...A.clone().lerp(B,.5).toArray(),.083,L+.019,.071,gutter)
  section.quaternion.setFromUnitVectors(v(0,-1,0),B.sub(A).normalize())
 }
 for(let [x,y,z] of [[-4.183,4.678,.193],[-4.183,3.288,.193],[-4.124,2.202,.189],[-4.183,1.057,.179]])vert(x,y,z,aluminium)
 box(q,-4.175,.617,.516,.071,.011,.055,iron).rotation.x=1.032
 part(q,new T.TorusGeometry(.102,.01,5,21),-4.187,1.17,.109,1,1,1,lead)
 part(q,new T.TorusGeometry(.083,.009,5,21),-4.182,1.168,.111,1,1,1,lead)
 box(q,-4.297,2.273,.037,.119,.211,.117,slate)
 box(q,-4.298,2.271,.103,.108,.208,.039,zinc)
 hashemLead(q,[[-4.298,2.183,.121],[-4.274,2.064,.119],[-4.239,2.049,.11],
  [-3.913,2.046,.172],[-3.858,2.079,.167],[-3.849,2.149,.115]],.009,lead)
 hashemLead(q,[[-3.829,1.84,.094],[-3.831,1.766,.123],[-3.859,1.733,.147],
  [-3.918,1.73,.165],[-3.95,1.789,.157],[-3.986,2.408,.151]],.006,lead)
 hashemLead(q,[[-3.034,.989,.11],[-3.03,.856,.173],[-2.964,.834,.166],
  [-2.828,.862,.106],[-2.767,.965,.018]],.006,zinc)
}
