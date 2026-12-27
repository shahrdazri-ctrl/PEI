// Street View source: Treetops over the courtyard (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=144.8&pitch=9&fov=45.43
// Four separate crowns break the skyline between the two driveways.
// The tree behind the cottage is taller than its neighbour and a strip
// of sky separates it from the thinner tree above the picnic table.
// The branches are inferred beneath the visible crowns.
{
 const keep=seed
 seed=228156
 const grove=group(235,0,130,0,euston)
 const clump=(x,z,h,w,c,n,girth,bend)=>{
  onSite(grove,x-235,z-130,(a,b)=>tree(a,b,h,w,c,n,girth,bend))
 }
 clump(236.178,174.309,16.396,4.737,0x2f4321,20,1.148,.321)
 clump(229.043,179.087,19.345,4.887,0x293f27,19,1.073,.387)
 clump(218.658,180.268,16.765,3.822,0x35472a,17,1.088,.456)
 clump(221.538,170.144,9.694,3.108,0x354328,14,.714,.694)
 clump(240.67,177.471,11.662,3.984,0x413e2c,18,.882,.648)
 // Loose secondary branches at the edge of the large crowns. Short,
 // irregular fans of leaves leave the high twigs and gaps visible.
 function openTree(x,z,h,w,twigCount,fall){
  const local=group(x-235,0,z-130,0,grove)
  const pt=(x,y,z)=>local.localToWorld(v(x,y,z))
  const start=pt(0,0,0),b=trunk(start.x,start.z)
  const core=t=>pt(w*(.119*Math.sin(4.081*t)-.047*Math.sin(12.278*t))*t,
   h*t,-w*.232*Math.sin(t*4.94)*t)
  b.woodPath([-.06,.04,.24,.384,.561,.751,.844,.99].map(core),
   [.292,.241,.214,.176,.137,.088,.041,.003],8)
  const palette=fall?[0x455133,0x5b552d,0x68432e,0x5e6a35]:[0x263d24,0x455724,0x3c4d29,0x2b3820]
  for(let i=0;i<twigCount;i++){
   const t=i/twigCount,a=i*2.39996+range(-.491,.289)
   const len=w*range(.593,1.026)*(1-.63*t*t)
   const root=core(.236+t*.592)
   const bend=(from,theta,span,rise)=>from.clone().add(v(span*Math.sin(theta),rise,span*Math.cos(theta)))
   const joint=bend(root,a, len*.46,h*range(.043,.097))
   const elbow=bend(joint,a+range(-.28,.42),len*.32,h*range(.064,.102))
   const tip=bend(elbow,a-.442,len*.197,h*range(.038,.083))
   const rad=(1-t*.63)*.062
   b.woodPath([root,joint,elbow,tip],[rad,rad*.674,rad*.355,.005],5)
   for(let j=0;j<7;j++){
    const u=j===0?elbow:joint.clone().lerp(tip,range(.07,.888))
    const dir=a+(j%2?1:-1)*range(.689,1.973)
    const q1=bend(u,dir,len*range(.087,.26),h*range(.009,.043))
    const q2=bend(q1,dir+.38,len*range(.076,.204),h*range(.016,.046))
    b.woodPath([u,q1,q2],[.018,.009,.0018],4)
    if(fall&&t>.476&&r()>.459)continue
    const scale=range(.29,.721)*(fall?.668:1)
    const c=pick(palette)
    sprays.push([q2.x,q2.y,q2.z,scale*.703,scale*.665,scale*.703,c])
    for(let k=0;k<6;k++){
     const to=bend(q2,dir+k*2.399,range(.392,1.13)*scale,range(-.381,.991)*scale)
     pushFrond(k%3?q2:q1.clone().lerp(q2,.521),to,scale*range(.617,1.375),c,range(.639,1.457),0,range(-1.33,1.33))
    }
   }
  }
  b.place()
 }
 openTree(244.56,188.991,18.751,4.417,19,true)
 openTree(248.349,171.775,16.846,4.736,16,false)
 openTree(220.82,167.228,12.273,2.333,12,true)
 // Near-bare twigs in front of the deep shade at the back of the
 // lane. Leave the ends free of foliage to keep the fine silhouette.
 const bare=group(-16.905,0,35.002,0,grove)
 const tip=(x,y,z)=>bare.localToWorld(v(x,y,z))
 const main=tip(0,0,0),twig=trunk(main.x,main.z)
 const limb=(a,b,c,d,r)=>twig.woodPath([a,b,c,d],[r,r*.681,r*.42,r*.026],5)
 const spine=t=>tip(Math.sin(t*4.4)*.51,11.04*t,-.61*t)
 twig.woodPath([-.007,.14,.27,.49,.67,.84,1].map(spine),[.137,.093,.079,.066,.053,.028,.005],6)
 function fork(from,angle,rise,run,weight,level){
  const joint=(a,t)=>from.clone().add(v(run*t*Math.cos(a),rise*t,run*t*Math.sin(a)))
  const mid=joint(angle+.138,.331),corner=joint(angle-.016,.715),end=joint(angle-.127,1)
  limb(from,mid,corner,end,weight)
  if(level>0){
   const branch=(p,d)=>fork(p,angle+d,range(.298,.736)*rise,run*range(.49,.676),weight*.533,level-1)
   branch(mid,range(.357,.993))
   branch(corner,range(-1.181,-.373))
   branch(end,range(-.114,.283))
  }
 }
 for(let j=0;j<13;j++)fork(spine(.194+j*.054),j*2.4,range(1.166,2.606),range(1.206,2.287),.041,3)
 twig.place()
 // Short growth beside the bench and between the two rear buildings.
 for(let [x,z,w,h,c] of [[221.118,165.389,1.641,3.897,0x283621],
  [221.715,169.426,1.866,4.324,0x293d24],[231.45,176.614,2.45,5.554,0x293d21],
  [232.465,173.917,1.622,4.664,0x354321],[243.501,169.96,1.568,3.446,0x27391e]]){
  onSite(euston,x,z,(u,s)=>bush(u,s,w,h,c,.526))
 }
 seed=keep
}
