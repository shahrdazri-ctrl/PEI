// Street View source: Grey gable at 164 Weymouth (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=qv_eLVwS3C2z354eQLXz9g&heading=44&pitch=6&fov=88.24
// The white sash surrounds project beyond the clapboards. The lace
// on the lower floor hangs inside the meeting rails.
function weymouthSash(p,x,y,w,h,style='clear',trim=0xedece2){
 const q=group(x,y,.003,0,p),a=w-.242,b=h-.231
 box(q,0,0,.026,w,h,.072,trim)
 box(q,0,0,.07,a+.052,b+.052,.028,0x908e82)
 part(q,plane,0,0,.087,a,b,1,style==='sheer'?0x504339:0x232122,'glass')
 if(style==='drape'||style==='sheer'){
  for(let s of [-1,1])for(let k=0;k<6;k++){
   const u=s*a*(.492-.033*k),t=s*a*(.49-.035*k)
   face(q,[[u,b/2,.09],[u-s*.028,b/2,.09],[t-s*.026,-.496*b,.09],[t,-.496*b,.09]],k%2?0x877e70:0x736957)
  }
 }
 if(style==='sheer'){
  for(let s of [-1,1])for(let k=0;k<7;k++){
   const u=s*(.5-k*.049)*a,t=s*(.5-k*.025)*a
   face(q,[[u,b/2,.092],[u-s*.045*a,b/2,.092],[t-s*.019*a,.06,.092],[t,.06,.092]],k%2?0xbcb3a1:0x938979)
  }
  for(let j=0;j<12;j++){
   const t=(j-5.5)*a/12
   face(q,[[t-a*.046,b*.404,.094],[t,b*.356,.094],[t+a*.046,b*.404,.094],[t+a*.046,b*.492,.094],[t-a*.046,b*.492,.094]],0xd9d0bf)
  }
 }
 if(style==='six'){
  for(let s of [-1,1])box(q,s*a/6,b/4,.098,.019,b*.5,.023,trim)
  box(q,0,b/4,.098,a,.019,.023,trim)
 }
 box(q,0,.004,.111,a+.058,.042,.049,trim)
 box(q,0,h/2,.063,w+.061,.053,.146,trim)
 box(q,0,-h/2,.078,w+.049,.063,.165,trim)
}
// Half courses at the corners keep the individual rounded butts
// staggered beneath the upper windows and on the triangular gable.
function weymouthScales(q,start,end,rows,span,front){
 const step=(end-start)/rows
 for(let i=0;i<rows;i++){
  const y=start+step*i,z=front+i*.0014,a=span(i/rows)/2
  for(let k=-Math.ceil(a/.155);k*.155<a;k++){
   const left=(k-(i%2)*.5)*.155
   const u=Math.max(left,-a)+.002,t=Math.min(a,left+.155)-.002
   if(t<=u)continue
   const pt=(f,h)=>[u+(t-u)*f,y+h,z]
   face(q,[pt(0,.018),pt(.19,-.006),pt(.5,-.014),pt(.81,-.006),pt(1,.018),pt(1,step+.016),pt(0,step+.016)],
    pick([0xb0bbcb,0xacb8cd,0xb7c2d5,0xb3bed1]))
  }
 }
}
{
 const save=seed,p=group(167.59,1.2,209.829,-pi/2,euston)
 seed=164209
 const trim=0xedece2,side=0x9cabc0,shale=0x46474b,base=0x626c81
 // Looking along the right return, only the lights in front of the
 // tree are resolved. The rear termination is provisional.
 const left=-5.694,right=2.337,mid=(left+right)/2,w=right-left,d=11.678
 const wall=group(mid,0,-1.263,0,p)
 box(wall,0,1.791,-d/2,w+.023,6.478,d,base,'cement')
 box(wall,0,8.116,-d/2,w,6.206,d,side,'side')
 gable(p,5.101,12.972,11.284,3.793,0x78869a,shale)
 weymouthScales(p,11.366,14.992,28,f=>4.974*(1-f),.008)
 const rear=group(right,0,-8.805,pi/2,p)
 gable(rear,8.163,w,11.244,2.817,side,shale)
 const flank=group(right,0,-1.263,pi/2,p)
 for(let [y,h,l] of [[5.037,.164,.102],[8.096,.128,.126],[8.181,.043,.164],[11.231,.199,.327]]){
  box(flank,d/2,y,.023,d+.1,h,l,trim)
 }
 for(let x of [.059,d-.059])box(flank,x,8.109,.036,.119,6.203,.086,trim)
 for(let [x,y] of [[5.527,6.733],[9.349,6.897],[4.87,10.043],[7.713,10.114]]){
  const lower=y<8
  for(let s of [-1,1])weymouthSash(flank,x+s*(lower?.423:.484),y,lower?.853:.976,lower?1.802:1.584)
 }
 for(let x of [.404,.688,.961]){
  box(flank,x,6.112,.107,.242,.342,.166,0x828790)
  post(flank,x,6.159,.227,.087,.11,0xaaa99f).rotation.x=pi/2
  post(flank,x,5.304,.134,.024,1.345,iron)
  post(flank,x,7.117,.137,.024,1.763,0xb2b5b9)
 }
 for(let u of [1.198,6.843]){
  post(flank,u,7.992,.189,.048,6.123,trim)
  beam(flank,[u,5.002,.189],[u,4.8,.376],.052,trim)
 }
 box(flank,7.699,5.011,.265,.893,.802,.483,0xbbbcb5)
 post(flank,7.677,5.011,.524,.327,.032,0x363636).rotation.x=pi/2
 for(let k=-8;k<=8;k++)box(flank,7.677,5.011+k*.038,.553,2*Math.sqrt(.324**2-(k*.038)**2),.014,.021,0x94979a)
 // The chimney clears the roof to the left of the gable centreline.
 box(p,-1.747,14.156,-4.293,.649,3.967,.707,0x7c3929,'redBlock')
 box(p,-1.747,16.125,-4.293,.706,.124,.78,0x64342d,'redBlock')
 const lip=[[-2.272,-1.264],[-.941,0],[.941,0],[right,-1.264]]
 recordParcel(p,0,-.629,1.869,1.277,false,2)
 for(let i=0;i<3;i++){
  const [x,z]=lip[i],[u,v]=lip[i+1],len=Math.hypot(u-x,v-z)
  const q=group((x+u)/2,0,(z+v)/2,-Math.atan2(v-z,u-x),p)
  if(i!==1)recordParcel(q,0,-.09,len,.177,false,2)
  box(q,0,2.951,-.106,len,4.206,.212,base,'cement')
  box(q,0,8.168,-.083,len,6.327,.166,side,'side')
  box(q,0,5.43,.023,len,.732,.073,trim)
  for(let k=1;k<18;k++)box(q,(k-9)*len/18,5.407,.064,.013,.622,.011,0xc1c5c7)
  for(let [y,h] of [[5.026,.103],[5.764,.081],[8.034,.143],[8.127,.051],[9.114,.075],[11.126,.106]])
   box(q,0,y,.043,len+.057,h,.131,trim)
  for(let s of [-1,1])for(let [y,h] of [[6.532,2.951],[10.137,2.038]])
   box(q,s*(len/2-.054),y,.034,.113,h,.072,trim)
  box(q,0,8.618,.019,len,.919,.075,0x728093)
  weymouthScales(q,8.166,9.064,7,()=>len,.065)
  weymouthSash(q,0,6.814,i===1?1.203:1.117,1.917,i===1?'sheer':'drape')
  weymouthSash(q,0,10.103,i===1?1.157:1.063,1.898,'drape')
  if(i!==0){
   box(q,0,4.647,.012,1.106,.469,.061,0x364048)
   box(q,0,4.647,.054,.042,.463,.031,0x9b9fac)
  }
 }
 box(p,0,11.273,-.474,5.29,.214,1.802,trim)
 box(p,0,11.38,.389,5.369,.067,.173,0xd5d3c8)
 box(p,0,11.48,.347,5.326,.096,.168,trim)
 for(let s of [-1,1]){
  weymouthSash(p,s*.337,12.723,.689,1.317,'six')
  const rake=group(s*1.276,13.121,.332,0,p)
  rake.rotation.z=-s*.974
  box(rake,0,0,0,4.676,.189,.139,trim)
  box(rake,0,-.123,-.023,4.441,.059,.096,0xd3cfbf)
  // Two bowed spandrels and a turned drop below each corner block.
  const arc=(t,r)=>[s*(2.184-r*Math.cos(t)),10.122+r*Math.sin(t),.118]
  for(let j=0;j<16;j++){
   const t=j*pi/32,u=t+pi/32
   face(p,[[s*1.077,11.169,.118],arc(t,1.043),arc(u,1.043)],trim)
   beam(p,arc(t,1.043),arc(u,1.043),.034,0xeae3d5)
  }
  for(let [x,y,r] of [[1.287,10.906,.043],[1.35,10.978,.031],[1.244,10.989,.036],[1.28,10.825,.022]])
   post(p,s*x,y,.127,r,.018,0x4e5256).rotation.x=pi/2
  for(let [y,h,r] of [[10.683,.908,.037],[10.234,.112,.063],[10.131,.097,.037],[10.055,.064,.053],[9.963,.129,.028]])
   post(p,s*2.144,y,.116,r,h,trim)
  const line=[[0,13.534],[.404,13.53],[.622,13.498],[.801,13.421],[1.018,13.23]]
  for(let j=1;j<line.length;j++){
   const [a,b]=line[j-1],[c,d]=line[j]
   face(p,[[a*s,b,.411],[c*s,d,.411],[c*s,13.668-(j>2?.229:0),.411],[a*s,13.668,.411]],trim)
   beam(p,[a*s,b,.411],[c*s,d,.411],.027,trim)
  }
  for(let j=0;j<5;j++)post(p,s*(.121+j*.133),13.589-j*.009,.419,.019,.023,0x6d706d).rotation.x=pi/2
 }
 box(p,0,14.21,.357,.096,1.36,.135,trim)
 box(p,0,13.671,.392,1.775,.061,.136,trim)
 seed=save
}
