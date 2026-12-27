// Street View source: 26 Maloney Drive (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=S6IwPFGIbs2PrCUTnpzXqw&heading=315&pitch=-1&fov=93.01
// Round, dense crowns for the low-hanging garden maples. Short sprays at
// the outside preserve the silhouette, with more shade towards the core.
function mapleCrown(x,s,width,height,low,def=0){
 const z=-s,old=treeSeed(x,z)
 let palette=def===0?[0x38461e,0x475321,0x455423,0x363e1f,0x4c551e,0x563c19,0x433026]:def
 const count=width>5?132:63
 for(let i=0;i<count;i++){
  let t=(i+.39)/count,u=2*t-1
  let theta=2.39996*i+range(-.21,.21)
  let q=Math.sqrt(1-u*u)*(.949+.13*Math.sin(theta*5+.484*u)-.048*Math.cos(7.42*theta))
  let level=low+(height-low)*(.143+.734*t)+range(-.03,.03)*height
  let w=width*range(.152,.257)
  let a=x+width*q*Math.cos(theta)*.787,b=z+width*q*Math.sin(theta)*.787
  let color=pick(palette)
  sprays.push([a,level,b,w*1.32,w,w*1.32,color])
  let start=v(a-.254*w*Math.cos(theta),level-.28*w,b-.254*w*Math.sin(theta))
  for(let j=0;j<9;j++){
   let ang=j*2.39996+theta
   let tip=v(a+w*Math.sin(ang),level+range(-.89,.97)*w+w*u*.51,b+w*Math.cos(ang))
   pushFrond(start,tip,range(1.051,1.432)*w,color,range(.542,1.493)+t*.37,0,range(-1.42,1.42))
  }
 }
 seed=old
}
mapleCrown(6.02,38.551,4.681,13.57,3.192)
mapleCrown(12.291,28.416,4.17,11.841,2.456)
mapleCrown(27.219,82.141,4.985,10.651,2.266,[0x8b3122,0xbe4327,0x9a5231,0x466022,0x3e4a23])
mapleCrown(32.276,98.342,5.85,12.586,1.985)
mapleCrown(31.81,118.28,6.37,13.41,1.085)
mapleCrown(39,121,5.74,11.75,.77,[0x403516,0x734221,0x57412a,0x49502a])
mapleCrown(-10.731,154,5.162,12.353,1.107,[0x6c511b,0x913715,0x963821,0x594319,0x56592a])
for(let [x,s,w,h,c] of [[-13.25,153,4.316,8.943,0x3a5d27],[-17,161.86,5.4,13.744,0x495722],[-8.55,185.17,4.831,13.611,0x365021],[9.88,183.57,4.549,10.978,0x464a24],[19.456,135.391,1.262,3.772,0x4a6825],[44.88,103.781,4.466,13.476,0x555620]])tree(x,s,h,w,c)
// Boundary vegetation, mostly in shadow between the end wall and driveway.
for(let i=0;i<=11;i++)bush(27.91-i*.59,144.342+.29*Math.cos(i*3.48),1.062+(i%3)*.386,1.271+(i%4)*.357,0x3c4a23)
for(let i=0;i<8;i++)bush(-9.273-i*.694,144.543+i*4.176,1.791,1.358+i%3*.233,0x3e501f)
for(let i=0;i<9;i++)bush(-15.715+i*3.516,184.31-i*.028,2.171,3.312+(i%4)*.704,0x485e1c)
bush(1.172,172.021,.758,1.273,0x67422a)
bush(1.506,171.528,.736,.981,0x634430)
for(let i=0;i<31;i++){
 const s=158.155+Math.sin(i*2.4)*.858,x=3.528+Math.cos(i*2.4)*.378
 rosette(x,.309,-s,.41,.511,.4,i%3?0x7b742a:0x637126,8,1)
}

// The dark fence is visible down the side path between the apartment blocks.
fence(root,16.202,-147.358,16.959,-155.282,1.837,0x5b4941)
for(let j=0;j<35;j++){
 const x=15.583-.061*j,s=147.021+.174*j
 box(root,x,.861,-s,.122,1.699,.169,j%3?0x574738:0x5d453d,'wood')
}
for(let k=0;k<5;k++)bush(17.295+k*.819,146.438+.197*k,1.095,1.825+.405*(k%3),0x48572b)
tree(18.676,152.741,7.923,3.418,0x47541f)
mapleCrown(18.676,152.741,3.318,7.514,1.228)
bush(12.018,133.331,1.711,2.617,0x3c4721)
bush(10.49,132.369,1.289,2.207,0x474621)
tree(21.304,134.638,5.199,1.969,0x4d692a)
for(let i=0;i<6;i++){
 let s=148.276+2.991*i,x=-25.824-1.327*i
 bush(x,s,1.636,1.799+i*.107,0x444b20)
}
for(let [x,s,h,w,c] of [[-31.728,164.572,11.78,4.324,0x41502b],[-28.553,165.831,13.751,5.061,0x555524],[-26.81,162.684,12.831,5.397,0x475a22],[-20.923,165.672,12.963,5.281,0x525a24]]){
 tree(x,s,h,w,c)
 mapleCrown(x,s,w,h,1.045)
}
tree(-8.54,113.612,8.719,2.749,0x493e21)
bush(-23.418,111.126,2.762,3.737,0x37491d)
for(let i=0;i<6;i++)bush(-47.371,110.563+1.741*i,3.38,4.172,0x384021)
fence(root,-11.95,-182.817,4.281,-182.837,1.572,0x5b4e43)
for(let k=0;k<5;k++){
 const x=-8.627+k*3.482
 bush(x,183.65,1.829,2.907+k%3*.708,0x3a421c)
}

// Low retaining boards beside the two taxis and the narrow strip of sumac.
{
 const old=seed
 seed=517921
 const wall=group(-9.92,.011,-171.58,-.15)
 for(let j=-2;j<3;j++){
  const z=j*1.97
  const c=pick([0x928679,0x746c5a,0x7e7360,0x837969,0x756a58])
  box(wall,0,.19,z,.2,.32,1.955,c,'wood')
  box(wall,.004,.41,z,.21,.115,1.95,c,'wood')
  box(wall,.141,.246,z-.887,.141,.51,.132,0x836c56,'wood')
  post(wall,.217,.293,z-.887,.025,.035,iron).rotation.z=pi*.5
 }
 for(let j=0;j<42;j++){
  let s=142.223+j*.87
  let x=-6.087-(s-140)*.151+range(-.372,.432)
  if(s<166.192)rosette(x,.544,-s,.952,.931,.933,pick([0x65692b,0x4f5326,0x534325,0x4d5c24]),15,2)
  if(s>165.14)rosette(x-.489,.723,-s,.8,1.943,.97,pick([0x384a23,0x3a4b25,0x314413,0x4c541e]),13,2)
 }
 for(let i=0;i<693;i++){
  let s=141.263+r()*38.6,x=-5.571-(s-140)*.148+range(-.933,.329)
  let q=range(.019,.065)
  face(root,[[x-q,.044,-s],[x+q*.61,.049,-s+.061],[x+q,.04,-s-.055]],pick([0x895826,0x694129,0x56592c,0xb08c56,0x522f1f,0x946c42]))
 }
 seed=old
}

// Curtain of mature trees visible above the low shrubs, with occasional bare tips.
for(let [x,s,h,w,c] of [[-19.38,179.421,13.513,5.372,0x2e4321],[-20.152,174.319,14.064,4.393,0x46532a],[-16.284,171.988,10.875,3.843,0x35491e],[-12.976,180.161,11.951,4.215,0x31421c],[.417,184.116,7.393,4.136,0x3e5023],[-3.819,182.521,6.118,3.326,0x485f29],[-18.031,157.871,7.182,3.215,0x39491c]]){
 tree(x,s,h,w,c)
 mapleCrown(x,s,w,h,.862,[0x45571f,0x3a4f1d,0x374b1f,0x32411f,0x4e5829])
}
for(let k=0;k<8;k++){
 const s=165.588+k*1.941
 const x=-13.435+.392*Math.sin(k*2.399)
 bush(x,s,1.47,2.46+.59*Math.cos(k),0x485825)
}
for(let [x,s] of [[-9.117,148.628],[-13.328,162.115],[-11.525,174.22],[-7.821,182.433]]){
 const prev=treeSeed(x,s),{woodPath,place}=trunk(x,-s)
 for(let j=0;j<7;j++){
   const lean=range(-2.21,2.21),h=range(2.804,7.534)
   const P=t=>v(x+lean*t, t*h,-s+(j-3)*.674*t)
   woodPath([P(0),P(.388),P(.611),P(.84),P(1)],[.048,.043,.032,.016,.006],5)
   for(let i=1;i<6;i++){
    let a=.269+i*.111
    let tip=P(a).add(v(range(-.581,.561),range(.62,1.61),range(-1.16,1.06)))
    woodPath([P(a),P(a+.038).lerp(tip,.53),tip],[.022,.012,.005],4)
    if(j%3)rosette(tip.x,tip.y,tip.z,.464,.457,.419,pick([0x5e6f24,0x636627,0x57522e,0x405a27]),10)
   }
 }
 place();seed=prev
}
