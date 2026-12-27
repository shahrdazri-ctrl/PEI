// Street View source: Pale boards beyond the air conditioner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=150&pitch=4&fov=30.12
// Short run of pale vertical boards between the end of 236 and
// the trees, seen narrowly under the wire beside 240. Cap heights
// vary a little. The far end is hidden by the adjoining gable.
{
 const faceX=z=>250.719+(z-147.656)*.043
 const foot=z=>.917+.247*softstep(147.611,154.7,z)
 const n=49,start=147.697,finish=154.691,length=finish-start
 const plank=length/n
 for(let i=0;i<n;i++){
  const z=start+(i+.5)*plank
  const base=foot(z)-.122,top=2.751+range(-.023,.019)
  const board=group(faceX(z),base,z,.041+range(-.021,.017),p)
  const color=pick([0x8c8680,0x918b83,0x9e9586,0x948b7e,0x8e8377])
  box(board,0,(top-base)*.5,0,.039,top-base,plank-.004,color,'wood')
  box(board,.002,top-base,0,.044,.016,plank-.004,0xa89f8e)
  if(i%4===0)box(board,.024,1.089,.021,.006,.548,.009,0x6d6358)
 }
 for(let i=0;i<=4;i++){
  const z=start+i*length*.25
  box(p,faceX(z)-.073,1.811,z,.122,1.939,.116,0x77766b,'wood')
 }
 // Bracket at mid-height near the far post.
 const fitting=group(250.987,1.72,152.861,pi*.5,p)
 box(fitting,0,0,0,.116,.224,.057,0x484741)
 beam(fitting,[0,.013,.019],[.049,.112,.256],.026,0x35373a)
 post(fitting,.049,.137,.256,.039,.109,0x66615b)
 gardenSurface(p,250.083,254.515,151.846,154.911,(x,z)=>[
  .92+.238*softstep(151.846,154.765,z),.14,.059+.611*softstep(251.301,253.501,x),1.432],.244)
 // Overhanging branches show in the narrow interval above the boards.
 onSite(p,249.734,151.708,(x,z)=>tree(x,z,12.731,3.634,0x2e4325,22,.996,.285))
 for(let k=0;k<10;k++){
  const z=147.9+.667*k
  gardenFringe(p,[faceX(z)+.107,z],[faceX(z)+.112,z+.664],.193,.142,92,moss,(x,z)=>foot(z)-.03)
 }
}
