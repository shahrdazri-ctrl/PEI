// Street View source: Paved apron at 317 Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=299&pitch=-10&fov=80.73
// The wide opening opposite 317 serves the bins and the loading door
// behind the trailer. Across Kent the asphalt runs past two box trucks.
// Project the paved surface under each lowered sidewalk panel.
{
 const p=euston,save=seed
 seed=409317
 function yard(cuts,tint){
  for(let j=1;j<cuts.length;j++){
   const [l,a,z,y]=cuts[j-1],[u,b,t,h]=cuts[j],n=Math.ceil(Math.abs(t-z)*2)
   for(let i=0;i<n;i++){
    const at=(x,k,j)=>[x+(k-x)*j/n,y+(h-y)*j/n,z+(t-z)*j/n]
    // Sample the east Kent grade across the apron as well as along it.
    // A single chord across both trucks used to cover the walkway.
    const m=Math.ceil(Math.max(a-l,b-u)/.849)
    const pt=(s,k)=>at(l+(a-l)*s/m,u+(b-u)*s/m,k)
    for(let s=0;s<m;s++)face(p,[pt(s,i),pt(s+1,i),pt(s+1,i+1),pt(s,i+1)],tint,'lot')
   }
  }
 }
 yard([[396.215,411.254,253.61,.031],[396.284,411.021,256.407,.049],
  [396.282,410.914,261.424,.047],[396.114,410.832,267.056,.063],
  [396.12,410.69,270.26,.076]],0x968c81)
 yard([[402.237,410.69,270.26,.076],[402.162,410.676,274.038,.078]],0x968c81)
 walkLot(p,396.12,410.69,254,270.26)
 walkLot(p,402.24,410.67,270.26,274)
 yard([[408.898,436.893,242.51,.021],[408.899,436.906,240.283,.067],[408.896,436.911,239.851,.062],
  [409.188,437.066,235.654,.055],[409.239,437.021,234.026,.078]],0xb8a796)
 yard([[421.888,437.034,234.027,.078],[421.988,436.938,230.482,.084],
  [422.14,436.902,227.32,.096]],0xa59887)
 yard([[424.003,431.154,227.321,.096],[424.008,431.107,224.204,.082],
  [425.426,431.136,223.746,.088],[425.423,431.149,221.445,.092]],0xa0978b)
 yard([[431.141,436.908,227.321,.096],[431.103,436.527,222.666,.092],
  [431.495,436.188,218.24,.089]],0x988c80)
 yard([[437.059,441.857,242.582,.032],[437.204,441.896,240.553,.048],
  [438.015,441.935,238.476,.059],[438.971,442.196,233.727,.146]],0xa29786)
 // Small timber posts and rails shield the grass at 317. Stop the
 // barrier at the last post and leave the entrance clear out to Kent.
 for(let j=0;j<6;j++){
  const z=239.95-j*1.104
  post(p,408.802,.402,z,.074,.828,0xeae5da)
  post(p,408.802,.831,z,.067,.048,0xdedfd4)
  recordParcel(p,408.802,z,.146,.146,false,2)
  if(j)beam(p,[408.802,.513,z],[408.802,.513,z+1.104],.024,0x645d57)
 }
 for(let x of [397.548,408.593,442.785]){
  const z=x>440?240.33:239.891,no=x>440
  post(p,x,no?1.216:1.241,z,.024,no?2.432:2.481,0x858574)
  const q=group(x,no?2.221:2.294,z+.048,no?0:.194,p)
  if(!no)q.scale.set(.642,.705,1)
  else{
   q.scale.set(1.103,.766,1)
   for(let y of [.43,1.081,1.567])post(p,x,y,z,.026,.036,0xb42b22)
   for(let j=0;j<29;j++)post(p,x,.134+.061*j,z+.024,.007,.006,iron).rotation.x=pi/2
  }
  box(q,0,0,0,.379,.594,.027,0x999790)
  sign(q,0,0,.02,.36,.581,'#f7f5ef',(g,t)=>{
   g.strokeStyle=no?'#bf4137':'#217962';g.lineWidth=.023
   g.beginPath();g.arc(.18,.166,.129,0,tau);g.stroke()
   t('P',.18,.167,.161,.128,'#252527')
   if(no){g.beginPath();g.moveTo(.093,.06);g.lineTo(.26,.259);g.stroke()
    t('HERE TO CORNER',.155,.478,.037,.239,'#2d3033')
    g.fillStyle='#333539'
    g.fillRect(.285,.465,.039,.031)
    g.beginPath();g.moveTo(.346,.48);g.lineTo(.316,.448);g.lineTo(.316,.511);g.fill()
   }
   else{
    t('15 min',.18,.393,.074,.244,'#292929','normal')
    const s=x>400?-1:1
    g.translate(.18+.104*s,.516);g.scale(s,1)
    g.beginPath()
    for(let [u,v] of [[-.03,-.016],[0,-.016],[0,-.027],[.035,0],[0,.027],[0,.016],[-.03,.016]])g.lineTo(u,v)
    g.fill()
   }
  })
  recordParcel(p,x,z,.065,.065,false,2)
 }
 const pole=group(398.105,0,237.164,-.221,p)
 post(pole,0,4.29,0,.145,8.58,0xa48f70,'barkpole')
 box(pole,0,5.993,0,.579,.132,.267,0x505050)
 for(let y of [6.119,7.933,8.217])post(pole,0,y,0,.162,.043,iron)
 for(let j=0;j<6;j++){
  const pt=i=>[0,7.187+1.309*Math.sin(i*pi/12),i*.414]
  beam(pole,pt(j),pt(j+1),.028,0x898b87)
 }
 box(pole,0,8.508,2.631,.287,.159,.622,0xbab6a5)
 box(pole,0,8.421,2.643,.244,.029,.481,0xfff3dc,'lamp')
 luminaire(pole,0,8.317,2.64)
 beam(p,[397.392,.078,238.466],[398.102,6.11,237.164],.013,iron)
 beam(p,[397.392,.078,238.466],[397.604,1.895,238.077],.028,0xeae1d2)
 recordParcel(p,397.392,238.466,.079,.079,false,2)
 for(let j=0;j<14;j++){
  const a=j*tau/14,b=(j+1)*tau/14
  beam(pole,[.194,7.961+.346*Math.sin(a),.167+.283*Math.cos(a)],[.194,7.961+.346*Math.sin(b),.167+.283*Math.cos(b)],.017,iron)
 }
 // Conduit follows the west wall up through the eave of 317.
 const mast=group(400.468,0,226.542,0,p)
 post(mast,0,2.624,0,.036,4.752,0x777370)
 for(let y of [1.039,2.608,4.251,4.956])post(mast,0,y,0,.058,.046,iron)
 box(mast,-.047,1.476,0,.179,.488,.333,0x918c7d)
 post(mast,-.159,1.512,0,.101,.094,0x615f58).rotation.z=pi/2
 for(let i=0;i<12;i++){
  const pt=j=>[-.071,4.92+.119*Math.cos(j*pi/6),.133*Math.sin(j*pi/6)]
  beam(mast,pt(i),pt(i+1),.013,iron)
 }
 serviceLine(p,[398.102,8.192,237.164],[400.468,4.989,226.542],.641,.018)
 for(let i=0;i<28;i++){
  plant(p,398.825+range(-.819,.739),236.445+range(-1.085,1.09),.747,range(1.1,2.966),pick([0x525f24,0x677429,0x454c1f]))
 }
 // Flaking wheel tracks and the crack through the eastern yard.
 for(let [x,z,l] of [[431.561,239.59,8.313],[417.47,239.038,4.358],[408.706,267.061,9.88]]){
  for(let j=0;j<19;j++){
   const t=z-l/19,k=x+range(-.237,.221)
   ribbon(p,x,z,k,t,range(.009,.033),0x786653,'mark',x>429?.094:.074)
   x=k;z=t
  }
 }
 seed=save
}
