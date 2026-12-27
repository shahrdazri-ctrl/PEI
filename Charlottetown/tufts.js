// Street View source: 26 Maloney Drive (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=S6IwPFGIbs2PrCUTnpzXqw&heading=315&pitch=-1&fov=93.01
// Sets of fine blades, small runner leaves and gravel. The position buffer is
// relative to the patch centre so the culler can drop them beyond walking range.
{
 let old=seed
 seed=981
 let xyz=[],rgb=[]
 const tc=new T.Color()
 function splat(x,y,s,k,w,h,n,color){
  tc.set(color).multiplyScalar(range(.68,1.279))
  let tip=x+Math.sin(k)*n,td=-s+Math.cos(k)*n
  let dx=w*Math.cos(k),dz=-w*Math.sin(k)
  xyz.push(x-12-dx,y,126-s-dz, x-12+dx,y+.002,126-s+dz,tip-12,y+h,td+126)
  for(let d of [.393,.669,1.16])rgb.push(tc.r*d,tc.g*d,tc.b*d)
 }
 for(let j=0;j<11242;j++){
  let s=range(112.52,138.146),x=edge(s)+range(-.008,11.742)
  const [g,t,c]=get(x,s)
  const k=r()*tau
  let y=yardHeight(x,s)-.004-c*g*.016-.009*t
  if(x>14.891&&s>123.49&&s<131.163)continue
  if(g>.363||t>.294){
    if(r()>.443)continue
    splat(x,y+.019,s,k,range(.003,.031),.003,range(.009,.044),pick([0x74645a,0x736c64,0x5b5046,0xd3bf9e,0x8b8778]))
    continue
  }
  let patch=Math.sin(x*3.65+s*2.297)+Math.sin(s*5.816)*Math.cos(x*3.11)
  let col=pick([0x525f20,0x556129,0x7d8230,0x637326,0x7c842b,0x81792d])
  if(patch>1.271)col=pick([0xa09d48,0xa08640,0x898343])
  if(patch<-.578||s>134.573&&x<11.592)col=pick([0x333f0e,0x414f26,0x486231])
  let h=range(.026,.073)+patch*.012
  for(let a=0;a<3;a++){
   const th=k+a*2.33
   splat(x,y,s,th,range(.004,.015),h*range(.56,1.136),range(.017,.053),col)
   if(r()<.147)splat(x,y+.013,s,th,range(.012,.029),h*.477,range(.039,.081),col)
  }
  if(r()>.963){
    splat(x,y+.034,s,k+.1,.021,.015,.049,pick([0xb07821,0xc7b464,0x805022,0x765034]))
    splat(x,y+.033,s,k+.3,.019,.009,.062,0x806024)
  }
 }
 const tg=new T.BufferGeometry()
 tg.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 tg.setAttribute('fields',new T.Float32BufferAttribute(rgb,3))
 tg.computeVertexNormals()
 part(root,tg,12,0,-126,1,1,1,white,'tuft')
 seed=old
}
