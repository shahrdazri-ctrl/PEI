// Street View source: Geneva rear court (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Lo4WLtkxCVf1Nyu6McAGdA&heading=245&pitch=0&fov=100
// Court marks terminate at a timber enclosure. The gates are arched
// individually, with a shadow joint, iron straps and a shared latch.
{
 const sand=0x98857b,gold=0xe4b752
 face(p,[[-53.674,.026,-9.464],[-53.674,.026,-2.56],[-21.223,.026,-3.178],[-21.31,.026,-9.722]],sand,'road')
 apronLot(p,-43.771,-21.373,-11.462,-9.44,0xa08d7f,'lot',.027)
 let gate=group(-37.417,0,-7.232,0,p)
 for(let s of [-1,1]){
  let o=group(s*1.408,0,-1.545,pi*.5,gate)
  for(let k=0;k<20;k++)box(o,-1.463+k*.154,.965,0,.144,1.816,.07,pick([0xa39685,0xbcafa2,0xbaaa9c]),'wood')
  for(let h of [.306,1.523])box(o,0,h,.041,3.143,.101,.069,0x928776,'wood')
  box(gate,s*1.451,.971,.025,.154,1.919,.173,0x887a66,'wood')
  let q=group(.687*s,0,0,-s*.054,gate)
  for(let k=-4;k<=4;k++){
   let high=1.927-.012*k*k+range(-.009,.021)
   box(q,k*.149,(high+.067)*.5,.057,.142,high-.067,.077,pick([0xbaac99,0xc3b5a4,0xa69481,0xbbae9d,0xbda88e]),'wood')
  }
  for(let h of [.414,1.456]){
   box(q,0,h,0,1.36,.111,.058,0x917b62,'wood')
   box(q,.542*s,h,.106,.344,.057,.015,0x605341)
  }
  box(q,-s*.374,.896,.117,.571,.059,.061,0x776d5d)
  box(q,-s*.174,.899,.111,.047,.185,.08,iron)
  container(gate,.647*s,-.93,s>0?0x276139:iron)
 }
 box(gate,0,.894,.227,1.138,.092,.081,0x8c7c60,'wood')
 box(gate,-.108,.807,.281,.074,.138,.049,0xceaf6c)
 shade(p,-37.391,-7.369,5.36,3.027)
 recordParcel(gate,0,-1.459,3.031,3.173,true,1)
 stallRow(p,-35.652,-6.661,5,2.823,5.223,.016,gold)
 ribbon(p,-35.729,-9.373,-21.477,-9.611,.091,gold,'plain',.041)
 // A gap at the ramp, then the narrow line of five older spaces.
 stallRow(p,-52.971,-5.454,5,2.803,4.819,.017,0xd6b06a)
 for(let [x,z,dir,c,k] of [
  [-22.917,-6.713,pi+.102,0x853537,0],[-25.717,-6.882,pi+.015,0xaf353b,1],
  [-28.437,-6.928,pi-.062,0xb1ad9d,0],[-31.276,-6.393,.029,0xf3f1ee,8],[-34.204,-6.891,.041,0xefeeed,1],
  [-40.307,-5.373,pi-.063,0xcd6b21,3],[-43.299,-5.414,pi+.019,0xbec4c7,0],
  [-45.949,-5.264,pi-.023,0x752529,1],[-48.721,-5.371,pi-.049,0x1b2032,0],[-51.527,-5.27,pi+.042,0x202023,4]
 ])park(p,x,z,dir,c,k)
 let mail=group(-61.299,0,-4.729,0,p)
 face(mail,[[-1.363,.031,-.586],[-3.462,.031,2.398],[3.517,.031,2.312],[1.413,.031,-.586]],0x968478,'road')
 communityPost(mail,0,0,0)
 hydrant(p,-68.571,-4.58)
 // Two mature trees overshadow the ends of the bays.
 onSite(p,-15.712,-7.801,(x,s)=>tree(x,s,13.627,5.153,0x597127,31,1.393,.757))
 onSite(p,-54.417,-5.247,(x,s)=>tree(x,s,12.421,4.471,0x344b21,32,1.281,.773))
 gardenFringe(p,[-17.011,-7.816],[-16.811,-6.696],.817,.417,103,[0x5a722d,0x80882d,0x857526])
}
