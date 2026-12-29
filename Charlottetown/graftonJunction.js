// Street View source: Grafton at Weymouth looking east (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=GpTI_1Mrg-1VbuVQm2pfyw&heading=46&pitch=-4&fov=94.03
// Lines and dropped pedestrian corners at the Weymouth signals.
// Use short paint segments so the four approaches follow the grade.
{
 const p=euston,cream=0xe3ded5,gold=0xe1b352
 const stripe=(x,z,u,v,d=.104,c=cream)=>{
  const n=Math.ceil(Math.hypot(u-x,v-z)*1.98)
  for(let j=0;j<n;j++)ribbon(p,x+(u-x)*j/n,z+(v-z)*j/n,x+(u-x)*(j+1)/n,z+(v-z)*(j+1)/n,d,c,'mark',.051)
 }
 // Quarter ellipses between individual kerb tangencies. The triangular
 // fills belong to the street so they also register as tyre surfaces.
 for(let [x,z,r,s,w,t] of [[144.276,356.938,3.642,3.88,1.324,1.36],
   [163.427,355.81,-2.483,2.89,1.38,1.404],[142.071,375.277,5.764,-3.55,1.444,.432],
   [163.204,375.521,-3.02,-2.687,1.375,1.236]]){
  const at=(a,f,h)=>[x+(r-w*f*Math.sign(r))*Math.cos(a),h,z+(s-t*f*Math.sign(s))*Math.sin(a)]
  // Carry the two tangent panels under the expansion joints.
  for(let [a,dx,dz] of [[0,0,-.12*Math.sign(s)],[pi/2,-.12*Math.sign(r),0]]){
   const A=at(a,0,.048),B=at(a,1,.087)
   const extend=([u,y,v])=>[u+dx,y-.004,v+dz]
   face(p,[A,B,extend(B),extend(A)],0xb2a595,'cement')
  }
  for(let j=0;j<20;j++){
   const a=pi*j/40,b=a+pi/40
   const height=a=>.048+.038*Math.sin(2*a)**2
   const m=at(a,0,height(a)),n=at(b,0,height(b))
   face(p,[[x+r,.034,z+s],at(a,0,.034),at(b,0,.034)],0xa69891,'road')
   face(p,[at(a,0,.003),m,n,at(b,0,.003)],0xbeb5a8,'cement')
   face(p,[m,at(a,1,.087),at(b,1,.087),n],j%6?0xd7c9b6:0xccc2af,'cement')
   face(p,[at(a,1,.003),at(a,1,.087),at(b,1,.087),at(b,1,.003)],0xa8998d,'cement')
  }
 }
 for(let [x,z,a] of [[161.546,358.043,-.2],[162.694,358.136,.17],[162.578,373.343,-.135],[161.848,374.189,1.171]]){
  const q=group(x,0,z,a,p)
  patch(q,0,0,.919,.479,0xd8b464,'cement',.084)
  for(let j=-6;j<=6;j++)for(let i=-3;i<=3;i++)post(q,j*.068,.094,i*.064,.016,.011,0xc49b49)
 }
 stripe(154.389,272.34,154.523,314.572,.106,gold)
 stripe(154.523,314.572,154.226,354.53,.106,gold)
 stripe(154.173,355.398,148.688,355.445,.399)
 stripe(147.571,357.183,160.781,357.029,.112)
 stripe(147.144,359.459,161.495,358.957,.103)
 stripe(127.538,366.539,143.775,366.721,.115,gold)
 stripe(143.775,366.721,143.593,371.037,.392)
 stripe(146.274,360.543,146.06,371.889,.121)
 stripe(148.114,359.281,148.024,372.995,.113)
 stripe(148.024,372.995,160.786,373.129,.116)
 stripe(148.569,375.128,160.109,375.439,.108)
 stripe(154.031,377.952,158.423,377.874,.433)
 stripe(154.031,377.952,153.938,391.51,.11,gold)
 // Keep the paint off the grate and interrupted over the cutback.
 stripe(160.549,359.019,160.56,360.793,.074,0xbab8ae)
 stripe(160.605,361.773,160.673,366.67,.061,0xb3afa4)
 stripe(160.71,368.339,160.751,373.157,.069,0xc2bdb4)
 stripe(163.147,358.625,163.172,364.285,.066,0xb3afa4)
 stripe(163.193,367.147,163.211,372.853,.067,0xbeb7aa)
 stripe(165.182,359.243,165.263,365.199,.294,0xaaa69c)
 // Milled surface, with traces of an older yellow stripe toward school.
 stripe(230.88,367.161,256.307,367.382,.093,0xb69b68)
 stripe(256.307,367.382,274.8,367.412,.109,0xc8a968)
 for(let [x,z,u] of [[149.48,300.867,147.974],[149.225,331.43,147.8],[149.096,352.801,147.96]]){
  stripe(x,z,u,z,.084,gold)
  stripe(x,z-.398,x,z+.319,.082,gold)
 }
 for(let [x,z] of [[148.596,304.19],[148.687,328.982],[148.651,344.73],[149.332,379.581],[136.061,362.586]]){
  const q=group(x,0,z,z>355&&x<140?0:pi/2,p)
  for(let j=0;j<26;j++){
   const a=pi*j/13,b=a+pi/13
   ribbon(q,.651*Math.cos(a),.663*Math.sin(a),.651*Math.cos(b),.663*Math.sin(b),.061,cream,'mark',.047)
  }
  for(let [a,b,u,v] of [[-.464,-.471,.47,.463],[-.307,-.231,.296,-.231],[-.307,-.231,-.307,.156],[-.307,.156,.023,.156],[.023,.156,.023,-.231]])
   ribbon(q,a,b,u,v,.077,cream,'mark',.049)
 }
 grate(p,160.41,361.242,.298)
 grate(p,147.657,361.037,.302)
 for(let [x,z,r] of [[143.454,363.482,.143],[154.49,373.69,.307]]){
  post(p,x,.037,z,r+.031,.016,0x72645b)
  post(p,x,.047,z,r,.007,0x9a9085)
  for(let j=0;j<8;j++)post(p,x+.74*r*Math.cos(pi*j/4),.054,z+.74*r*Math.sin(pi*j/4),.017,.016,iron)
 }
}
