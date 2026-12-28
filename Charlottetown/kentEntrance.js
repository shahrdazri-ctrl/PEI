// Street View source: 300 Kent Street entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=qdNb1uxM_4_42Wc-0VpdHg&heading=125&pitch=7&fov=84.67
// Faceted two-level stone bay at 300 Kent. Window heads and arch apex
// are fit separately from the west end cornice and across-street grade.
{
 const p=group(366.3,1.2,265.82,pi-.025,euston)
 const stone=0xe2dccf,light=0xe5ded1,al=0xd4d4cb,dark=0x1e2835
 // Radial stone voussoirs around the top light. Separate chord segments
 // keep the glazing and the curved trim against the same outline.
 const arch=x=>10.401+Math.sqrt(4.25**2-x*x)
 for(let i=0;i<28;i++){
  const a=-3.084+i*6.168/28,b=a+6.168/28
  face(p,[[a,9.37,.679],[b,9.37,.679],[b,arch(b),.679],[a,arch(a),.679]],0x203855,'glass')
  face(p,[[a,arch(a),.702],[b-.006,arch(b-.006),.702],[b*1.075-.006,arch(b)+.351,.702],[a*1.075,arch(a)+.351,.702]],i%3?stone:light,'cement')
  beam(p,[a,arch(a),.749],[b,arch(b),.749],.064,light)
 }
 for(let x of [-3.075,-2.055,-1.023,0,1.023,2.055,3.075]){
  const top=arch(x)
  box(p,x,(top+9.37)/2,.737,.074,top-9.37,.094,al)
 }
 for(let y of [10.504,11.848,13.217])box(p,0,y,.753,6.181,.067,.094,al)
 // Straight centre and angled cheeks, with short returns into the brick.
 const corners=[[-5.01,.451],[-4.979,3.452],[-1.845,4.412],[1.845,4.412],[4.979,3.452],[5.01,.451]]
 for(let j=1;j<corners.length;j++){
  const [x,z]=corners[j-1],[u,t]=corners[j],w=Math.hypot(u-x,t-z)
  const q=group((x+u)/2,0,(z+t)/2,Math.atan2(z-t,u-x),p)
  const door=j===3
  box(q,0,3.847,-.248,w,9.163,.328,0x2b3139)
  for(let [a,b,n] of [[-.963,-.171,2],[2.479,3.939,3],[6.854,8.33,3]]){
   for(let i=0;i<n;i++)for(let k=0;k<4;k++)
    box(q,(k-1.5)*w/4,a+(i+.5)*(b-a)/n,0,w/4-.012,(b-a)/n-.012,.243,((i+k)%3===1?light:stone),'cement')
  }
  for(let [y,h,d] of [[2.507,.118,.345],[3.944,.162,.328],[7.112,.147,.314],[7.657,.161,.43],[7.941,.227,.578],[8.259,.128,.715]])
   box(q,0,y,.053,w+.102,h,d,stone,'cement')
  for(let s of [-1,1]){
   const x=s*(w*.5-.225)
   for(let i=0;i<15;i++)box(q,x,-.387+i*.538,.036,.444,.527,.297,stone,'cement')
   if(j===2||j===4)box(q,x,5.515,.25,.201,.27,.146,0xe7e4db,'lamp')
  }
  for(let [a,b,n] of [[-.211,2.459,door?4:2],[4.011,6.883,door?4:2]]){
   part(q,plane,0,(a+b)/2,-.024,w-.699,b-a,1,a>2?0x293952:0x222d34,'glass')
   for(let k=0;k<=n;k++)box(q,(w-.81)*(k/n-.5),(a+b)/2,.022,.048,b-a,.087,al)
   for(let y of a>2?[4.104,4.883,6.366,6.843]:[1.959,2.434])box(q,0,y,.033,w-.804,.056,.071,al)
  }
  if(door){
   for(let s of [-1,1]){
    for(let h of [-.114,.715,1.899])box(q,.471*s,h,.073,.943,.161,.142,light)
    for(let x of [.061,.917])box(q,s*x,.863,.079,.095,2.164,.145,light)
    box(q,s*.131,.743,.17,.044,.42,.112,iron)
   }
   decal(q,0,2.189,.081,1.736,.345,'300      KENT','#232324','#f7e7ce')
  }
  for(let k=0;k<18;k++)box(q,w*((k+.5)/18-.5),8.724,-.045,.023,.858,.026,iron)
  box(q,0,9.157,-.045,w+.029,.074,.078,iron)
 }
 box(p,0,8.149,2.216,9.76,.176,3.149,0x9e988a,'roof')
 recordParcel(p,0,2.381,9.591,3.741)
}
