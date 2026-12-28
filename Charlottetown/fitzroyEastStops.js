// Street View source: No entry facing Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=5HI3u9C_Cxo72sMcYzZ4OA&heading=79&pitch=-8&fov=89.51
// A square do-not-enter plate and red octagon are on opposite faces
// of each post. Only the north stop has the small three-way plate.
{
 const {stop,metal,threeWay}=cornerFittings(p)
 const gray=0x92918b,bright=0xb6b7b2
 const south=group(318.744,0,128.314,pi*.5+.116,p)
 south.rotation.order='YXZ'
 south.rotation.z=-.033
 south.rotation.x=-.012
 // Folded galvanized channel with two lines of perforations and
 // the short strap left hanging from the bolt at mid height.
 box(south,0,1.314,0,.058,2.476,.023,gray)
 for(let k of [-1,1]){
  box(south,k*.033,1.319,-.012,.013,2.483,.039,bright)
  box(south,k*.041,1.319,-.033,.018,2.483,.006,0xd6d3c4)
  for(let j=0;j<53;j++)box(south,k*.024,.158+j*.034,-.014,.009,.012,.006,0x434241)
 }
 post(south,0,1.372,-.002,.011,.138,bright).rotation.z=pi*.5
 beam(south,[.059,1.374,-.004],[.076,1.275,-.04],.008,0x97989a)
 beam(south,[.076,1.275,-.04],[.053,1.224,-.041],.008,0x9d9d93)
 const faceA=group(0,2.284,0,0,south)
 faceA.scale.set(.871,.857,.815)
 stop(faceA,0,true)

 const north=metal(319.093,118.058,3.314,pi*.5-.149)
 north.rotation.order='YXZ'
 north.rotation.z=.061
 north.rotation.x=.06
 const faceB=group(0,2.551,0,0,north)
 faceB.scale.set(.865,.843,.938)
 stop(faceB,0,true)
 const three=group(0,2.095,0,0,north)
 three.scale.set(.86,.904,.84)
 threeWay(three,0)
 for(let y of [.829,1.82])post(north,0,y,0,.035,.139,0xd9dad4)
 recordParcel(south,0,0,.08,.08,false,1)
 recordParcel(north,0,0,.069,.069,false,1)
 // The edge of the original walk continues from the end of the
 // removed slab. The crossing at 253 has no raised curb.
 const bank=(x,z)=>.086+.078*softstep(317.331,319.434,x)+.239*softstep(116.546,113.497,z)
 const top=(x,z)=>[x,bank(x,z),z]
 const dark=[318.821,320.281,321.746,323.223,324.727,326.16,327.614,329.075,330.586,331.178]
 function front(x){return 116.451-.036*softstep(318.733,324.738,x)}
 function back(x){return 117.648-.184*softstep(318.733,324.738,x)}
 for(let j=1;j<dark.length;j++){
  const x=dark[j-1],u=dark[j]-.013
  const t=x=>.108-.049*softstep(320.817,322.938,x)
  const b=t(x),c=t(u)
  const pts=[[x,b,front(x)],[x,b-.016,back(x)],[u,c-.016,back(u)],[u,c,front(u)]]
  face(p,pts,j%3===1?0xb4a08e:0xb7a494,'cement')
  for(let i=0;i<4;i++){
   const [a,y,z]=pts[i],[b,h,t]=pts[(i+1)%4]
   face(p,[[a,y,z],[a,.004,z],[b,.004,t],[b,h,t]],0x92836d,'cement')
  }
  if(x<321.76){
   const f=x=>.046+.089*softstep(317.322,319.047,x)-.091*softstep(319.415,321.971,x)
   face(p,[[x,f(x),back(x)],[x,.045,118.415],[u+.014,.044,118.425],[u+.014,f(u),back(u)]],0x8c9759,'grass')
  }else{
   face(p,[[x,.036,back(x)],[x,.0355,118.57],[u+.014,.0358,118.57],[u+.014,.037,back(u)]],0xa89b92,'road')
  }
 }
 face(p,[[317.29,.037,117.613],[317.387,.041,118.405],[318.842,.048,118.411],[318.843,.12,117.624]],0x958251,'grass')
 // Extend the grass only as far as the visible edge of the stair.
 let row
 for(let j=0;j<=26;j++){
  const z=113.314+(116.455-113.314)*j/26
  const next=[]
  for(let i=0;i<=24;i++){
   const x=320.296+(324.391-320.296)*i/24
   next.push(top(x,z))
   if(row&&i)face(p,[row[i-1],next[i-1],next[i],row[i]],0x899251,'grass')
  }
  row=next
 }
 const disk=group(322.098,.122,128.322,0,p)
 post(disk,0,0,0,.124,.028,0x837261)
 post(disk,0,.016,0,.103,.01,0x776758)
 post(disk,0,.023,0,.089,.006,0x9c8978)
}
