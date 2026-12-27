// Street View source: Cracking against the old curb (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HzExHrZ_ecJ_LvdqBobLlw&heading=341&pitch=-14&fov=84.88
// A darker patch behind the grille by the letter box, an elongated
// repair at the southwest crossing, and the irregular patch surrounding
// the cover. Picked outlines locate the repairs. The granular edge and
// hairline fractures inside each damaged area are procedural.
{
 const asphalt=(x,z,rx,rz,tone,y=.0352,a=0,rough=.136)=>{
  const pts=[[x,y,z]],c=Math.cos(a),s=Math.sin(a)
  for(let j=0;j<59;j++){
   const t=-tau*j/59,rho=range(1-rough,1+rough)
   const u=rx*Math.cos(t)*rho,v=rz*Math.sin(t)*rho
   pts.push([x+u*c-v*s,y,z+v*c+u*s])
  }
  face(p,[...pts,pts[1]],tone,'road')
 }
 asphalt(303.325,118.263,.892,.714,0x897e78,.0359,.155,.109)
 asphalt(303.269,117.715,.813,.532,0x807973,.0364,.067)
 asphalt(302.084,126.471,1.357,.251,0x998e88,.0359,-.072,.126)
 asphalt(301.252,126.539,.481,.355,0x918783,.0364)
 asphalt(300.686,120.097,.387,.203,0x807879,.0356,.07)
 asphalt(298.254,126.784,.781,.317,0xab9b89,.0352,-.189,.288)
 asphalt(298.568,126.314,.303,.193,0x857775,.0359,-.177)
 seam([[303.567,126.33],[302.524,126.483],[301.238,126.551],[300.85,126.407],[298.565,126.314]],.014,.0385)
 asphalt(303.636,128.655,.917,.47,0x96877a,.0356,.287)
 asphalt(315.211,128.127,.697,.574,0x978980,.0359)
 asphalt(315.734,118.273,.812,.461,0x80746c,.0355)
 asphalt(310.453,124.095,2.401,2.156,0xa89e97,.0351,-.312)
 asphalt(309.723,125.157,.636,.599,0x908984,.0357)
 function crack(a,b,w=.031,y=.039,shade=0x665e5c){
  const [x,z]=a,[u,t]=b,dx=u-x,dz=t-z,len=Math.hypot(dx,dz)
  const n=Math.ceil(len/.093)
  let prev=a
  for(let j=1;j<=n;j++){
   const k=j/n,f=j<n?range(-.034,.035)/len:0
   const q=[x+k*dx-dz*f,z+k*dz+dx*f],d=w*range(.439,1.432)
   ribbon(p,...prev,...q,d*2.202,0x79716c,'road',y-.0013+j*.000017)
   ribbon(p,...prev,...q,d,shade,'plain',y+j*.000022)
   prev=q
  }
 }
 function seam(row,width=.022,y=.04){
  for(let i=1;i<row.length;i++)crack(row[i-1],row[i],width,y)
 }
 seam([[302.125,119.338],[303.316,119.506],[304.812,119.353],[304.995,116.894],[305.207,115.69],[305.37,112.927],[305.962,112.31]],.026,.046)
 seam([[304.761,119.671],[304.529,122.21],[304.433,126.67],[304.792,128.292],[304.702,129.205]],.035,.04)
 seam([[310.911,119.259],[311.389,121.043],[312.027,121.663],[312.391,123.441],[311.922,124.726],[311.017,124.833],[310.63,125.201],[309.834,125.122],[308.389,125.76]],.023)
 seam([[313.186,128.833],[312.285,127.227],[311.921,127.103],[311.84,126.027],[312.078,125.36],[311.924,124.73],[313.475,124.071],[313.521,121.616]],.021)
 seam([[304.99,128.541],[306.711,127.847],[307.055,128.113],[308.439,128.336],[309.086,128.899],[311.393,128.913],[312.285,127.227],[313.288,126.824],[314.922,127.694]],.024)
 seam([[315.738,128.311],[316.481,128.338],[317.339,126.265],[318.222,125.911],[318.873,125.928],[319.462,123.772],[319.336,121.38]],.025,.0464)
 for(let [x,z,sz] of [[305.81,114.29,1.038],[305.692,116.981,.884],[305.246,127.16,.649],[309.571,125.093,.539],[312.326,127.051,.767],[315.318,127.708,.714],[318.571,124.714,.578]]){
  let ring=[]
  for(let j=0;j<11;j++){
   const theta=j*tau/11,rho=sz*range(.572,1.08)
   ring.push([x+Math.cos(theta)*rho,z+Math.sin(theta)*rho*1.32])
  }
  seam([...ring,ring[0]],.011,.0468)
  for(let a of ring){
   let b=[x+(a[0]-x)*range(.13,.7),z+(a[1]-z)*range(.24,.74)]
   crack(a,b,.017,.0471)
   if(a[0]>x)crack([a[0]*1.249-x*.249,a[1]*1.277-z*.277],a,.012,.0464)
  }
 }
}
