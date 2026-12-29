// Street View source: Angled retaining wall beside the lower landing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fQPtcZ7yew7MRgEF-BBVig&heading=326.21&pitch=0.84&fov=25.5
// The foot stands well forward of the vent. Follow the narrowing
// return behind it, including the clipped corner and the pale stripe.
{
 const p=group(0,1.2,0,0,euston)
 const old=seed
 seed=233278
 const bottom=1.443
 const concrete=0xb29f8c,pale=0xcebeaa
 // Run two short tangent pieces along the face of the straight
 // wall. The rest swings out towards the grass on the west side.
 const stations=[
  [231.767,323.446,2.979],[231.818,323.435,3.062],[231.915,323.398,3.147],
  [232.079,322.971,3.245],[232.344,322.516,3.397],[232.674,322.113,3.59],
  [233.002,321.811,3.783],[233.277,321.607,3.947],[233.485,321.495,4.082],
  [233.763,321.447,4.258],[233.869,321.432,4.306],[234.096,321.401,4.302],
  [234.202,321.365,4.294],[234.315,321.215,4.284]
 ]
 const backs=stations.map(([x,z,y],i)=>{
  const [u,v]=stations[Math.max(0,i-1)],[a,b]=stations[Math.min(i+1,stations.length-1)]
  const f=.191/Math.hypot(a-u,b-v)
  return [x+f*(b-v),z-f*(a-u),y]
 })
 backs[0]=[231.629,323.307,2.979]
 for(let i=1;i<stations.length;i++){
  const [x,z,y]=stations[i-1],[a,b,h]=stations[i]
  const [u,v]=backs[i-1],[j,k]=backs[i]
  const w=Math.hypot(a-x,b-z)
  const nx=(z-b)/w,nz=(a-x)/w
  const dye=pick([0xb6a38e,0xb29e8a,0xb39f89,0xb5a28f])
  const pt=(f,t,s=0)=>[x+(a-x)*f+nx*s,t,z+(b-z)*f+nz*s]
  const quad=(t,m,l,d,off,c)=>face(p,[pt(0,t,off),pt(1,m,off),pt(1,l,off),pt(0,d,off)],c,'cement')
  quad(bottom,bottom,h,y,0,dye)
  quad(y-.067,h-.067,h-.006,y-.006,.003,pale)
  quad(y-.08,h-.08,h-.067,y-.067,.003,0x8f7a6b)
  face(p,[pt(0,y),pt(1,h),[j,h,k],[u,y,v]],pale,'cement')
  face(p,[[u,bottom,v],[u,y,v],[j,h,k],[j,bottom,k]],0x9d8977,'cement')
  if(i===1)face(p,[[u,bottom,v],pt(0,bottom),pt(0,y),[u,y,v]],concrete,'cement')
  if(i===stations.length-1)face(p,[pt(1,bottom),[j,bottom,k],[j,h,k],pt(1,h)],concrete,'cement')
  // The form boards stay horizontal as the wall changes direction.
  for(let t=1.782;t<y-.088;t+=.156){
   quad(t,t,t+.013,t+.013,.0024,0x92806d)
   quad(t+.013,t+.013,t+.021,t+.021,.0025,0xc6b8a4)
  }
  for(let m=0;m<4;m++){
   const d=range(.03,.96),l=range(.006,.023)
   const t=y+(h-y)*d-.095
   face(p,[pt(d-l,t,.003),pt(d+l,t,.003),pt(d,t-range(.108,.824),.003)],pick([0xac9580,0x948171,0xa18b79]))
  }
  // White leaching appears between two darker courses by the kink.
  for(let m=0;m<w*379;m++){
   const f=r(),q=x+(a-x)*f
   const centre=2.687+(q-233.276)*.58
   const t=q>232.929&&r()<.65?centre+range(-.3,.3):range(1.781,y-.07)
   const l=range(.002,.014),d=l/w
   const wash=Math.abs(t-centre)+Math.abs(q-233.823)*.222<.243&&q>232.988
   const c=wash?pick([0xe1d6c7,0xbeb3a3,0xf2ede2,0xcfc0ab,0xdfd6c5]):pick([0x948170,0x998570,0xbbaa96,0xd4c8b9])
   const s=.0041+.00032*r()
   face(p,[pt(Math.max(0,f-d),t,s),pt(Math.min(1,f+d),t+.47*l,s),pt(f,t+l*range(.5,4.3),s)],c)
  }
  const q=group((x+a)*.5,0,(z+b)*.5,Math.atan2(z-b,a-x),p)
  recordParcel(q,0,-.091,w+.009,.187,false,2)
 }
 // The final turn overlaps the end of the first solid parapet.
 // Close the narrow joint on the back as well as on the sunlit side.
 box(p,234.286,3.893,321.167,.101,.569,.141,0xa38f78,'cement')
 box(p,234.286,4.178,321.167,.102,.016,.158,0xbbaa98,'cement')
 seed=old
}
