// Street View source: Ramp beside the tree (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=227&pitch=-10&fov=33.22
// Weathered planks on three rails. None of the cross boards meet
// the garden box squarely. The boards overhang the end support.
{
 const a=group(.788,0,.294,.024,service)
 const span=1.418,drop=.505
 const plane=(x,t,y=0)=>[x,1.023-drop*t+y-.009*x,span*t]
 const dry=0xe5ceac,weather=0xb39a7c,raw=0xd9c29f
 for(let x of [-.535,0,.532]){
  entranceBoard(a,plane(x,.013,-.096),plane(x,.974,-.096),.076,.108,weather)
  for(let t of [.048,.319,.616,.926]){
   const [X,Y,Z]=plane(x,t,-.111)
   box(a,X,(Y+.308)*.5,Z,.085,Y-.308,.1,0x89715a,'wood')
  }
 }
 for(let [t,w] of [[.013,1.173],[.919,1.148]]){
  const [x,y,z]=plane(0,t,-.149)
  box(a,x,y,z,w,.104,.068,0xa18560,'wood')
 }
 const lengths=[0,.125,.256,.375,.499,.633,.756,.887,1]
 for(let j=1;j<lengths.length;j++){
  const t=(lengths[j-1]+lengths[j])/2,w=lengths[j]-lengths[j-1]
  const edge=j===1||j===2
  const block=group(...plane(0,t,-.022),0,a)
  block.rotation.x=Math.atan2(drop,span)
  block.rotation.z=-.009
  const d=w*Math.hypot(drop,span)-.008
  box(block,range(-.013,.014),0,0,1.237,.043,d,edge?0xc6b295:pick([dry,raw,0xe7d2b5,0xdec9aa]),'wood')
  box(block,0,.018,d*.498,1.227,.008,.006,0x968069)
  for(let x of [-.528,.004,.535])for(let s of [-1,1]){
   post(block,x,.022,.304*d*s,.007,.005,0x706458)
  }
  for(let i=0;i<(edge?17:5);i++){
   box(block,range(-.582,.547),.022,range(-d*.39,d*.39),
     range(.018,.133),.002,range(.004,.017),pick([0x997750,0xad8f6a,0xbda17b]),'wood')
  }
 }
 for(let i=0;i<3;i++)entranceBoard(a,plane(-.536,.053+i*.186,.021),plane(-.513,.231+i*.186,.021),.166,.038,weather)
 // Small woven panel resting beside the ramp in the Fitzroy views.
 const mesh=group(-.327,.697,.708,-.112,service)
 mesh.rotation.x=-.844
 box(mesh,0,0,0,.692,.556,.057,0x785c44,'wood')
 for(let s of [-1,1]){
  box(mesh,.341*s,0,.029,.043,.583,.054,0x8a6747,'wood')
  box(mesh,0,.268*s,.033,.691,.053,.057,0x89684f,'wood')
 }
 sign(mesh,0,0,.033,.66,.501,'#66503f',g=>{
  for(let s of [-1,1]){
   g.strokeStyle=s===1?'#a4805f':'#947757'
   g.lineWidth=.008
   for(let i=-25;i<51;i++){
    g.beginPath();g.moveTo(i*.024,0);g.lineTo(i*.024+.502*s,.502);g.stroke()
   }
  }
 })
 recordParcel(service,.802,.979,1.258,1.431,false,1)
}
