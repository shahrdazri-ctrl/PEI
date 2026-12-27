// Street View source: Papa Joe’s (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=UgOyBq9H-yhYToSeprptbw&heading=245&pitch=0&fov=68.24
{
 const coal=0x282c2a,green=0x293532,line=0xdfb349
 const board=group(-141.748,0,-9.523,pi*.5,p)
 for(let x of [-.852,.852]){
  box(board,x,.149,0,.887,.277,1.631,0xb39c83,'cement')
  box(board,x,.313,0,.511,.109,.553,coal)
  box(board,x,3.756,0,.198,7.083,.307,coal)
  for(let k of [-1,1])box(board,x+.155*k,.422,0,.06,.211,.23,0x4d4943)
 }
 box(board,0,6.923,0,4.082,1.628,.686,coal)
 box(board,0,4.924,0,3.068,1.602,.387,green)
 box(board,0,3.183,0,1.665,1.658,.201,coal)
 for(let s of [-1,1]){
  box(board,0,8.104,s*.428,4.527,.159,1.109,0x655349,'roof').rotation.x=s*.619
  face(board,[[s*2.144,7.703,-.834],[s*2.144,8.43,0],[s*2.144,7.703,.834]],coal)
 }
 for(let rot of [0,pi]){
  let b=group(0,0,0,rot,board)
  sign(b,0,6.921,.356,3.993,1.463,'#1d3332',(g,t)=>{
   g.save();g.translate(1.978,.695);g.rotate(-.043)
   g.fillStyle='#f0e3d6';g.font='italic bold 0.724px Georgia,serif';g.textAlign='center';g.textBaseline='middle'
   g.fillText('Restaurant',0,0,3.397);g.restore()
  })
  sign(b,0,4.952,.203,2.982,1.542,'#21362d',(g,t)=>{
   g.beginPath();g.moveTo(.113,.12)
   g.bezierCurveTo(.815,.311,1.076,-.055,1.526,.064)
   g.bezierCurveTo(1.811,.165,2.153,.236,2.887,.123)
   g.quadraticCurveTo(2.746,.785,2.907,1.407)
   g.bezierCurveTo(2.117,1.318,1.841,1.521,1.527,1.452)
   g.bezierCurveTo(1.246,1.301,.71,1.293,.095,1.415)
   g.quadraticCurveTo(.267,.759,.113,.12)
   g.fillStyle='#ece8d8';g.fill()
   t('Papa',1.01,.694,.572,1.016,'#326355','italic 700')
   t('Joe’s',1.991,.687,.711,1.136,'#893e41','italic 700')
   t('IT’S   ALL   GOOD',1.544,1.134,.123,1.703,'#3d4338','700')
  })
  sign(b,0,3.218,.111,1.438,1.509,'#eae6d9',(g,t)=>{
   for(let [i,text] of ['WELCOME','TRY OUR','PEI','LOBSTER','ROLL'].entries())t(text,.718,.191+i*.284,.257,1.304,'#272825','900')
  })
 }
 apronLot(p,-197.933,-139.65,-53.004,-7.826,0xccc1b1,'washed',.0216)
 apronLot(p,-199.211,-138.179,-56.71,-44.515,0xb99f86,'lot',.019)
 apronLot(p,-200.811,-138.063,-66.363,-51.143,0xbaaca1,'washed',.018)
 apronLot(p,-190.065,-173.868,-57.952,-39.604,0x98994a,'grass',.064)
 stallRow(p,-181.962,-10.972,6,3.115,5.217,0,line)
 stallRow(p,-156.918,-10.989,5,2.901,5.394,0,line)
 stallRow(p,-198.634,-11.628,4,3.011,5.711,0,0xc9a467)
 stallRow(p,-153.02,-19.808,11,2.721,5.838,pi/2,0xcfad62)
 stallRow(p,-179.842,-19.847,9,2.774,5.837,pi/2,0xc2a864)
 for(let x of [-157.221])patch(p,x,-10.817,.131,5.03,0xe1b349,'plain',.042)
 patch(p,-160.997,-10.844,1.807,1.855,0x518bc3,'plain',.043)
 for(let i=0;i<15;i++){
  let a=1.887+i*.36,b=a+.363
  ribbon(p,-161.063+.417*Math.cos(a),-10.779+.414*Math.sin(a),-161.063+.417*Math.cos(b),-10.779+.414*Math.sin(b),.093,white,'plain',.047)
 }
 post(p,-161.147,.048,-10.251,.143,.006,white)
 pavedPath(p,[[-161.146,-10.352],[-161.039,-10.797],[-160.551,-10.864],[-160.438,-11.171]],.087,white,'plain',.049)
 for(let [x,z,a,c,k] of [[-165.574,-10.998,.011,0x515b64,1],[-155.219,-11.403,-.031,0xf3f1e2,1],[-175.111,-11.142,.023,0xe4e4da,0],[-181.04,-11.537,-.06,0x20528a,1],[-180.052,-19.841,1.569,0xabaea9,0],[-185.901,-33.8,-1.411,0x963c39,0],[-190.099,-10.963,.021,0x293535,0],[-198.43,-11.014,-.114,0x302e2b,0]])park(p,x,z,a,c,k)
 // The propane storage area next to the two service stairs
 for(let x of [-158.615,-156.753]){
  let tank=group(x,0,-59.171,0,p)
  post(tank,0,1.047,0,.589,3.174,0x427464).rotation.x=pi*.5
  for(let s of [-1,1]){
   part(tank,new T.SphereGeometry(1,14,9),0,1.047,s*1.587,.583,.587,.365,0x456e5c)
   box(tank,0,.371,s*.962,1.081,.341,.201,0x483d31)
  }
  box(tank,0,1.644,.172,.519,.201,.348,0x444943)
 }
 cycloneFence(p,-160.878,-55.271,0,6.741,1.823)
 for(let x of [-160.913,-154.139])cycloneFence(p,x,-55.279,pi*.5,7.751,1.834)
 for(let i=0;i<6;i++)post(p,-161.281+i*1.498,.683,-55.034,.116,1.321,0xe2b542)
 let shed=group(-178.381,0,-56.31,0,p)
 gambrel(shed,3.231,4.652,2.402,1.486,0x696665,0x494244,.374,.669,.176)
 serviceBay(shed,0,.157,.021,2.241,2.054,0x797270,0)
 utility(p,-178.886,-37.107,10.928,true,false)
 utility(p,-200.61,-5.189,11.357,false,false)
 powerRun(p,[[-129.602,-57.515,9.823,null],[-178.886,-37.107,10.928,null],[-200.61,-5.189,11.357,null]],[6.462,7.082,9.183],.739)
 serviceLine(p,[-199.49,9.142,11.533],[-200.61,9.632,-5.189],.317,.02)
}
