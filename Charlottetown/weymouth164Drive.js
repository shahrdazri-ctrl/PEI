// Street View source: Gravel lane beside 166 Weymouth (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=pR_0Eyt5urGQkwa7LW-Z6Q&heading=45&pitch=-7&fov=75.3
// Gravel beside 168 and the short paved apron beside 158 both run
// through existing kerb drops. Keep the grass between the drives.
{
 const p=euston,save=seed
 seed=164166
 const bed=(x,z)=>.021+softstep(162.682,166.942,x)*softstep(182.035,177.659,x)*
  (.153+.139*softstep(197.483,198.859,z)+.181*softstep(202.536,206.275,z)-.32*softstep(211.203,212.934,z))
 const track=x=>196.103-.164*softstep(162.73,169.567,x)
 const tarmac=x=>213.604+.265*softstep(162.718,166.683,x)
 const width=x=>1.31+.146*softstep(162.808,168.979,x)
 const slope=(x,z)=>bed(x,z)*softstep(194.469,194.76,z)*softstep(215.665,215.334,z)
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 for(let [start,end,z,w,rise] of [[165.731,167.047,199.101,1.323,1.261],[165.905,167.239,205.659,1.402,1.32]]){
  banks.push({X,Z,ca:m[0],sa:-m[2],x1:start,x2:end,z1:z-w/2,z2:z+w/2,
   sample:x=>[slope(start,z)+(rise-slope(start,z))*T.MathUtils.clamp((x-start)/(end-start),0,1)]})
  for(let s of [-1,1])recordParcel(p,(start+end)/2,z+s*w/2,end-start,.066,false,2)
  pathSlope(p,162.674,z-.067,start,z,w*.836,slope,'plain',0x594b44,6)
 }
 gardenSurface(p,162.586,182.031,194.462,215.645,(x,z)=>{
  const u=Math.abs(z-track(x)),v=Math.abs(z-tarmac(x))
  const gravel=softstep(1.507,1.139,u)*softstep(181.967,181.043,x)
  const strip=softstep(width(x)+.127,width(x)-.096,v)*softstep(175.512,175.056,x)
  return [slope(x,z),gravel*(.94-.254*softstep(.396,.018,u)),strip,.223]
 },.197)
 walkLot(p,162.411,182.031,194.445,215.647)
 // Continuous triangles through both sidewalk lips.
 for(let [mid,end,half] of [[track,181.54,1.327],[tarmac,175.388,1.298]]){
  const point=(i,s)=>{
   const x=161.313+(end-161.313)*i/46,z=mid(x)+s*half
   return [x,slope(x,z)+.026,z]
  }
  for(let i=0;i<46;i++)for(let j of [-1,0]){
   face(p,[point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j)],
    mid===track?0x756659:0x847979,mid===track?'lot':'road')
  }
 }
 const hatch=park(p,166.236,213.851,pi/2-.018,0x1f1d23,3)
 hatch.position.y+=slope(166.236,213.851)
 for(let [x,z,c] of [[170.619,212.643,0x242833],[171.413,212.691,0x28453a]]){
  const [u,v]=axis(p,x,z)
  bin(u,-v,c,slope(x,z),-pi/2)
  recordParcel(p,x,z,.58,.546,false,2)
 }
 for(let j=0;j<24;j++){
  const x=168.312+.164*j,z=215.393
  box(p,x,slope(x,z)+.366,z,.092,.735,.045,0xb2aba2,'wood').rotation.z=.063*Math.sin(j)
 }
 for(let y of [.25,.659])box(p,170.173,y+.133,215.406,3.909,.05,.064,0x928473,'wood')
 recordParcel(p,170.186,215.398,3.927,.065,false,2)
 for(let [x,z,h,w,c] of [[163.519,204.321,12.893,3.047,0x637232],[174.923,215.318,11.34,3.467,0x415626]]){
  onSite(p,x,z,(u,s)=>{
   tree(u,s,h,w,c,28,1.164,1.23)
   mapleCrown(u,s,w*.949,h*.776,1.91,[0x455421,0x697630,0x465b28,0x7c8332,0x566428])
  })
 }
 for(let [x,z,w,h,c] of [[164.136,201.788,.926,1.459,0x354722],[163.629,204.122,.937,.887,0x506427],
  [164.671,207.343,1.324,2.078,0x354923],[165.393,207.74,1.041,2.33,0x3b5121],
  [163.889,209.993,.897,1.126,0x395322],[163.689,211.28,.544,.764,0x506223],[165.382,215.461,.473,.566,0x5b682d]]){
  onSite(p,x,z,(u,s)=>bush(u,s,w,h,c,slope(x,z)))
 }
 // Hostas spill over the front bed. The two walks interrupt the edging.
 for(let [a,b] of [[199.965,204.956],[206.386,212.015]]){
  for(let z=a;z<b;z+=range(.361,.625)){
   const x=range(163.044,163.777)
   onSite(p,x,z,(u,s)=>bush(u,s,range(.486,.761),range(.497,.826),pick([0x63732b,0x536122,0x4d6024,0x7a8530]),slope(x,z)))
  }
 }
 for(let z=200.875;z<204.861;z+=.333){
  const x=162.978+.07*Math.sin(z*4.8)
  const rock=post(p,x,slope(x,z)+.078,z,range(.138,.196),range(.144,.224),pick([0x7f7467,0x64584e,0x62554c]))
  rock.rotation.x=range(-.22,.23)
 }
 for(let [x,z,w,h] of [[165.492,208.23,1.306,2.567],[165.882,209.287,.893,1.13],[165.124,210.643,.938,.969],[163.935,203.226,.936,1.164],[172.179,215.479,.748,2.084]]){
  onSite(p,x,z,(u,s)=>bush(u,s,w,h,0x405325,slope(x,z)))
 }
 for(let [a,b,h] of [[197.672,198.129,.354],[199.958,204.899,.477],[206.564,211.874,.654]]){
  gardenFringe(p,[163.139,a],[163.237,b],.381,h,Math.ceil((b-a)*93),[0x48552a,0x617324,0x90a242],slope)
 }
 for(let j=0;j<619;j++){
  const x=range(162.853,178.749),z=track(x)+range(-1.566,1.566)
  const a=range(.016,.046),y=slope(x,z)+.034
  face(p,[[x-a,y,z],[x,y+.007,z+a],[x+a,y,z],[x,y+.006,z-a]],pick([0x72472d,0x785d3e,0xa48b4e,0x594732]))
 }
 // Bundle between the existing surveyed poles. At the gable the
 // two low cables cross just under the first pair of power lines.
 for(let [u,v,sag,r] of [[5.011,5.14,.69,.026],[5.13,5.256,.718,.019],[5.197,5.282,.618,.023],
  [5.876,6.02,.574,.015],[6.071,6.212,.609,.021],[6.935,6.761,.605,.011],[7.274,7.107,.613,.013]]){
  serviceLine(p,[161.368,u,198.552],[161.187,v,231.674],sag,r,0x252428)
 }
 seed=save
}
