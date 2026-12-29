// Street View source: Low sunlit bough behind the northern lantern (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xmmVfwMzJnUThq_89F8_yw&heading=27.3&pitch=4.56&fov=29.73
// Two individual trees on the lawn north of the hall gate. Work in
// the Euston frame on the same vertical datum as the hall. The stems,
// low arms and upper profile use simmonsTrees. Hidden limbs interpolate
// between the forks and the visible edges of the foliage.
{
 const saved=seed
 const green=[0x596521,0x526225,0x667228,0x525d22,0x798136,0x436123,0x4b6722]
 const ochre=[0x926a35,0x9e6c28,0x82782a,0x986522,0x665229,0x9e7723,0xa56a32]
 const datum=terrain.floor('simmonsWalk.js')+1.2
 const at=(a,x,y,z)=>[a[0]+x,a[1]+y,a[2]+z]
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
 function grow(x,y,z,radius,north){
  const [u,w]=axis(euston,x,z)
  treeSeed(u,w)
  const bark=trunk(u,w)
  const clump=group(x,0,z,0,euston)
  function world([a,h,b]){
   const pos=euston.localToWorld(v(a,h,b))
   const grade=terrain.at(pos.x,pos.z)
   pos.y+=datum-grade
   // The thin lateral roots stay in contact with the sloping lawn.
   if(h<y+.32)pos.y+=(grade-y-datum)*(1-softstep(y+.038,y+.32,h))
   return pos
  }
  function arm(points,radii,n=7){
   bark.woodPath(points.map(world),radii,n)
  }
  function cut(a,b,r){
   arm([a,b],[r*1.26,r],11)
   const q=world(b),t=q.clone().sub(world(a)).normalize()
   const cap=part(root,new T.CylinderGeometry(r,r,.009,12),q.x,q.y,q.z,1,1,1,0x544133)
   cap.quaternion.setFromUnitVectors(v(0,1,0),t)
   q.addScaledVector(t,.005)
   const heart=part(root,new T.CylinderGeometry(r*.69,r*.69,.006,11),q.x,q.y,q.z,1,1,1,0x31261b)
   heart.quaternion.copy(cap.quaternion)
  }
  // Fine upright and downturned sprays alternate on each stem.
  function foliage(pt,size,colour,brightness){
   const [x,h,z]=pt
   if(north){
    // Sparse leaf groups expose the top fork and the two bends
    // above the Kent-side lamp. Preserve daylight below the fork.
    if(h>16.53&&h<18.99&&x<168.25&&z>287.21)return
    if(h<8.48&&x<168.113&&Math.abs(z-288.02)<1.498)return
    size*=h>17.35?.649:h>15.54?.71:h<8.35?.704:.901
   }
   if(!north){
    size*=h>14?.811:h<7.357?.837:.962
    // Fine tips around the opening above the northern globe.
    size*=.444+.556*softstep(.76,2.078,Math.hypot(x-171.649,h-8.451,z-304.215))
    // Preserve the slot through the crown above the main fork and
    // the small opening behind the bright, low arm by the gate.
    if(h<10.19&&h>7.45&&Math.abs(z-299.31)<1.22&&x<171.62)return
    if(z>302.11&&h<7.965&&Math.abs(x-171.65)<.72&&Math.abs(z-304.215)<1.12)return
   }
   const top=world(pt)
   sprays.push([top.x,top.y,top.z,size*.97,size*.82,size,colour])
   const phase=range(0,tau)
   for(let j=0;j<10;j++){
    const a=phase+2.4*j,k=size*range(.62,1.32),rise=range(-.617,.731)
    const origin=top.clone()
    origin.y-=size*(rise>0?.23:.03)
    const tip=world(at(pt,k*Math.cos(a),size*rise,k*Math.sin(a)))
    pushFrond(origin,tip,size*range(1.031,1.701),colour,
     brightness*range(.678,1.542)+rise*.31,0,range(-1.57,1.57))
   }
  }
  // Each spray is supported by a twig. The broad lower clumps have
  // five spreading tips, the exposed upper fan has narrower fingers.
  function fan(base,top,width,heat=.24,hang=false){
   const a=Math.atan2(top[2]-base[2],top[0]-base[0])
   const side=(p,s,h,l)=>at(p,l*Math.cos(a)-s*Math.sin(a),h,l*Math.sin(a)+s*Math.cos(a))
   const low=side(mix(base,top,.39),range(-.196,.196),range(-.1,.16),0)
   const mid=side(mix(base,top,.73),range(-.248,.201),hang?.14:-.11,0)
   const r=.057*width
   arm([base,low,mid,top],[r,r*.69,r*.417,.012],6)
   for(let j=0;j<5;j++){
    const root=j>2?mid:low
    const tip=j===0?top:side(mix(root,top,range(.563,1.221)),(j%2?1:-1)*width*range(.28,1.169),
     range(hang?-.42:-.306,hang?.23:.737)*width,range(-.308,.367))
    if(j&&north&&tip[1]>21.703)tip[1]=21.703+(tip[1]-21.703)*.436
    if(j&&!north&&tip[1]>15.25)tip[1]=15.25+(tip[1]-15.25)*.443
    const fork=side(mix(root,tip,.56),range(-.169,.169),hang?.101:-.077,0)
    if(j>0)arm([root,fork,tip],[.033*width,.015*width,.005],5)
    const energy=.68+.49*softstep(6.02,14.5,tip[1])
    const colour=pick(rnd(heat)?ochre:green)
    foliage(tip,width*range(.531,.823),colour,energy)
    for(let n=0;n<4;n++){
     const foot=mix(j?fork:mid,tip,range(.013,.823)),a=2.4*n+range(-.743,.773)
     const d=width*range(.312,.884)
     const end=at(foot,d*Math.cos(a),width*range(hang?-.743:-.403,hang?.27:.665),d*Math.sin(a))
     // Taper the top of the fan towards the street.
     if(!north&&end[1]>14.8&&end[0]<166.5)end[1]-=(end[1]-14.8)*.527
     if(north&&end[1]>21.77)end[1]=21.77+(end[1]-21.77)*.491
     const joint=at(mix(foot,end,.46),range(-.08,.09),range(-.083,.144),range(-.1,.096))
     arm([foot,joint,end],[.014,.008,.002],4)
     const col=rnd(.61)?colour:pick(rnd(heat)?ochre:green)
     foliage(end,width*range(.37,.65),col,energy)
    }
   }
  }
  const rnd=t=>r()<t
  function roots(){
   for(let j=0;j<12;j++){
    const a=tau*j/12+range(-.119,.132),length=radius*range(1.731,3.785)
    const pt=(t,h,da=0)=>[x+length*t*Math.cos(a+da),y+h,z+length*t*Math.sin(a+da)]
    arm([pt(.13,.578),pt(.261,.19),pt(.47,.036),pt(.729,-.008,.089),pt(1,-.083,.126)],
     [.262*radius,.43*radius,.324*radius,.13*radius,.047*radius],7)
   }
  }
  if(!north){
   const stem=[[x,y-.18,z],[x,y+.128,z],[169.41,4.528,299.038],[169.344,4.853,299.092],
    [169.348,5.21,299.146],[169.328,5.708,299.153],[169.31,6.194,299.036],
    [169.415,6.694,298.916],[169.58,7.78,298.942],[169.739,9.09,298.883],
    [169.51,10.615,298.968],[169.049,12.614,298.897],[167.975,14.369,299.347]]
   arm(stem,[.531,.49,.493,.421,.437,.49,.435,.33,.277,.224,.169,.115,.054],19)
   roots()
   // Bulge on the north face below the fork.
   arm([stem[1],[169.283,4.363,298.689],[169.31,4.592,298.745],stem[3]],[.184,.161,.175,.127],11)
   // The sunlit limb starts behind the fork, runs towards the
   // building and turns over on itself above the northern lantern.
   const arch=[stem[4],[169.604,5.693,299.617],[170.101,5.988,299.922],
    [170.59,6.109,300.067],[171.345,6.338,300.231],[171.926,6.778,300.524],
    [172.275,6.879,300.628],[172.766,6.874,300.684],[173.136,6.786,300.576],
    [173.428,6.628,300.463],[173.904,6.914,300.51],[174.613,7.379,300.262]]
   arm(arch,[.322,.286,.228,.21,.168,.144,.159,.137,.139,.132,.086,.041],12)
   cut(arch[9],[173.749,6.395,300.241],.077)
   cut(arch[3],[170.523,6.162,300.24],.071)
   cut(arch[4],[171.192,6.376,300.413],.039)
   arm([arch[9],[174.033,6.601,300.834],[174.75,6.717,301.252],[175.233,6.684,301.645]],[.066,.041,.029,.011])
   arm([[174.033,6.601,300.834],[174.139,6.468,300.883],[174.55,6.519,301.074]],[.037,.023,.014])
   cut([174.033,6.601,300.834],[174.021,6.475,300.826],.044)
   // Main branch over the globe and the flatter arm above it.
   const south=[stem[4],[169.245,5.902,299.508],[169.033,6.535,299.997],
    [168.87,6.999,300.449],[168.51,7.575,301.51],[168.238,8.249,302.997],
    [168.056,8.749,304.525],[168.333,8.935,305.866],[168.537,9.025,307.446]]
   arm(south,[.402,.366,.313,.271,.235,.176,.148,.104,.046],14)
   arm([south[3],[169.118,7.711,300.972],[169.004,8.319,301.39],[168.431,8.992,302.47],south[6]],
    [.179,.144,.111,.064,.027],10)
   const up=[stem[6],[169.737,6.857,299.753],[170.011,7.168,300.313],[170.367,7.814,301.356],
    [170.883,8.233,302.129],[171.347,8.708,303.281],[172.211,9.114,304.332]]
   arm(up,[.229,.214,.181,.124,.103,.084,.056],10)
   arm([up[3],[170.403,8.147,301.431],[170.574,8.723,301.617],[171.441,9.72,303.386]],[.112,.099,.064,.032])
   // The horizontal arm has two blunt pruning scars and a single
   // tuft hanging well clear of the foliage above it.
   const level=[stem[6],[170.042,6.912,298.573],[170.628,7.287,298.29],
    [171.245,7.4,297.829],[171.619,7.257,296.989],[171.875,7.168,296.242],
    [172.223,7.419,295.507],[172.14,7.52,294.781]]
   arm(level,[.227,.17,.128,.101,.076,.073,.04,.018],9)
   cut(level[3],[171.235,7.59,297.808],.079)
   cut(level[5],[171.865,7.055,296.117],.057)
   arm([level[6],[171.94,7.849,295.648],[171.61,8.357,296.219],[171.097,8.516,296.996],up[1]],
    [.024,.021,.019,.023,.027],5)
   const left=[stem[5],[169.693,6.561,298.442],[170.038,7.514,297.875],[170.217,8.316,297.523],
    [170.076,9.069,296.721],[169.658,9.937,295.343],[169.55,10.474,293.225]]
   arm(left,[.283,.227,.192,.182,.137,.104,.044],12)
   cut(left[3],[170.111,8.643,297.829],.088)
   arm([left[3],[169.573,8.202,298.031],[169.054,8.167,298.791],[168.011,8.233,299.741]],[.081,.067,.049,.028])
   const front=[stem[5],[168.815,6.466,298.586],[168.513,7.042,297.989],
    [168.157,7.634,297.466],[167.779,8.379,296.84],[167.367,9.017,296.47],[166.266,9.843,296.132]]
   arm(front,[.312,.281,.26,.193,.134,.093,.041],12)
   arm([front[3],[168.009,7.985,296.547],[167.829,7.621,295.868],[167.835,7.201,295.552],[167.538,7.309,295.013]],[.107,.082,.056,.044,.017])
   cut(front[1],[168.628,6.603,298.366],.079)
   const high=[stem[6],[168.927,7.35,299.46],[168.831,8.608,299.868],[168.092,9.792,300.337],
    [167.972,10.92,301.658],[167.581,12.695,302.622],[167.629,14.637,301.923]]
   arm(high,[.236,.195,.169,.136,.103,.078,.039],11)
   arm([high[3],[168.177,10.149,301.632],[168.873,11.12,302.599],[169.647,12.046,303.935],[169.601,13.822,305.1]],
    [.118,.102,.084,.061,.044])
   arm([high[2],[168.052,8.627,298.797],[167.544,8.238,297.376],front[4]],[.092,.067,.057,.046])
   // The lower tips cross the arch from the front but stop short
   // of the far pair of posts. A taller spray rises separately.
   fan(level[6],[172.551,7.57,294.407],.537,.66,true)
   fan(arch[10],[175.024,7.812,301.954],.988,.29,true)
   fan(arch[11],[175.557,8.494,300.113],1.163,.37)
   fan(south[6],[168.738,7.11,307.01],.761,.31,true)
   fan(south[7],[169.28,9.22,307.365],.983,.246)
   fan(south[5],[166.624,9.788,304.865],1.419,.367)
   fan(south[6],[168.845,10.842,306.075],1.27,.286)
   fan(up[4],[173.517,8.91,304.255],.931,.32,true)
   fan(up[5],[173.559,9.427,303.58],1.41,.29)
   fan(up[6],[172.207,7.862,305.844],.796,.586,true)
   fan(up[6],[173.928,12.459,304.571],1.063,.263)
   fan(up[4],[174.007,11.151,301.788],1.31,.318)
   fan(left[4],[171.97,10.33,295.497],1.287,.41)
   fan(left[5],[169.512,11.686,293.089],1.428,.21)
   fan(left[4],[172.734,8.734,297.496],1.132,.44,true)
   fan(left[6],[169.903,10.137,291.876],1.024,.24)
   fan(front[6],[164.611,10.174,294.555],1.399,.325)
   fan(front[5],[163.515,10.846,297.38],1.432,.57)
   fan(front[4],[166.698,9.144,294.55],1.159,.342,true)
   fan(front[5],[165.671,12.871,295.489],1.247,.21)
   fan(stem[9],[170.785,11.71,296.261],1.546,.19)
   fan(stem[10],[173.042,12.011,298.487],1.51,.29)
   fan(stem[11],[170.736,14.835,300.102],1.574,.26)
   fan(stem[11],[166.207,13.977,297.065],1.237,.24)
   fan(stem[12],[167.332,15.245,299.908],1.127,.265)
   fan(high[3],[164.827,11.024,300.109],1.53,.561)
   fan(high[4],[164.736,13.039,299.39],1.412,.47)
   fan(high[4],[166.523,12.415,304.287],1.19,.258)
   fan(high[5],[165.121,14.913,300.336],1.121,.32)
   fan(high[6],[167.398,15.668,301.823],1.043,.34)
   fan(high[6],[169.486,14.237,303.057],1.094,.29)
   fan([169.601,13.822,305.1],[169.812,15.218,305.748],1.123,.31)
   fan([169.647,12.046,303.935],[169.406,13.167,306.635],.829,.29)
   fan(south[4],[167.873,8.538,304.188],1.125,.39,true)
   fan(up[4],[169.552,8.813,303.213],.935,.41,true)
   fan(high[5],[167.527,14.598,304.678],1.228,.258)
   fan(front[4],[166.073,8.859,298.451],.966,.356)
   fan(arch[11],[174.836,7.768,302.168],.884,.38,true)
  }else{

   // North of the gate, a much narrower bole leans towards the
   // street. Its uppermost fan stands clear of the lower crown.
   const stem=[[x,y-.12,z],[x,y+.091,z],[168.609,4.202,287.991],[168.586,4.732,288.009],
    [168.485,5.53,288.105],[168.341,6.294,288.189],[168.361,6.854,288.36],
    [168.499,7.519,288.08],[168.488,9.162,287.992],[168.762,10.475,288.08],
    [168.654,12.168,287.764],[168.453,13.777,287.952],[168.548,15.365,287.914],
    [168.604,17.358,287.874],[168.483,18.659,288.192],[168.557,20.214,288.219],[168.467,21.812,288.331]]
   arm(stem,[.613,.506,.429,.371,.336,.349,.334,.299,.278,.236,.186,.155,.125,.099,.079,.044,.024],15)
   roots()
   const west=[stem[4],[168.231,6.246,288.223],[167.878,6.673,288.175],[167.274,7.198,288.739],
    [166.588,7.588,288.807],[165.899,8.037,288.941],[164.669,8.099,289.717]]
   arm(west,[.195,.164,.122,.108,.083,.064,.026],11)
   arm([west[2],[167.642,6.873,287.707],[167.205,7.407,287.304],[167.312,8.248,287.095],
    [166.833,8.552,286.521],[166.173,8.815,285.434]],[.097,.087,.077,.072,.052,.023])
   arm([west[3],[167.011,7.551,288.524],[166.919,8.169,288.176],[166.491,8.626,287.617]],[.072,.052,.033,.022])
   const short=[stem[6],[168.03,7.407,287.546],[167.59,7.585,286.997],[167.893,7.417,286.315],
    [167.913,7.167,285.427],[168.168,6.518,285.064]]
   arm(short,[.148,.105,.092,.069,.051,.026],9)
   const side=[stem[5],[168.664,6.924,288.55],[168.964,7.597,289.264],[169.09,7.945,290.153],
    [169.351,8.193,291.266],[169.639,8.138,292.381],[169.938,8.234,293.482]]
   arm(side,[.191,.15,.121,.105,.083,.068,.024],11)
   arm([side[2],[168.421,7.919,289.747],[168.142,8.533,290.09],[167.891,8.643,290.713]],[.101,.076,.053,.024])
   const high=[stem[8],[168.138,10.461,287.282],[167.523,11.487,286.496],[166.82,12.457,285.915],
    [166.669,13.353,285.365],[166.333,14.502,284.568],[166.091,15.901,284.229]]
   arm(high,[.157,.142,.127,.102,.087,.062,.026],9)
   const lane=[stem[9],[168.226,11.678,288.449],[167.574,12.635,288.658],[167.073,14.342,288.869],
    [166.158,15.064,288.697],[165.448,15.592,288.284]]
   arm(lane,[.16,.135,.116,.086,.063,.035],9)
   const top=[stem[12],[168.001,16.468,287.587],[167.197,17.824,286.809],[166.538,18.369,285.845]]
   arm(top,[.083,.058,.048,.032])
   const outer=[stem[13],[168.328,18.098,288.978],[167.991,18.722,289.748],[167.538,19.635,290.035]]
   arm(outer,[.085,.064,.053,.036])
   arm([stem[14],[169.018,19.462,288.671],[169.036,20.137,289.03],[169.566,20.676,289.467]],[.06,.051,.044,.024])
   fan(short[3],[167.63,6.836,285.834],.521,.57,true)
   fan(short[5],[168.428,6.514,284.961],.472,.493,true)
   fan(short[2],[166.832,7.941,285.84],.837,.359)
   fan(west[3],[166.417,9.127,288.294],1.18,.234)
   fan(west[4],[164.785,7.93,287.811],.821,.31,true)
   fan(west[6],[163.926,8.123,289.637],1.067,.436,true)
   fan([166.173,8.815,285.434],[165.827,9.276,284.46],1.113,.307)
   fan(stem[7],[170.957,8.862,284.354],1.341,.23)
   fan(stem[7],[172.411,8.926,287.746],1.276,.31)
   fan(stem[7],[170.513,7.807,286.706],.92,.45,true)
   fan(side[4],[168.258,7.811,292.528],1.016,.341,true)
   fan(side[6],[170.188,8.539,293.783],1.027,.52,true)
   fan(side[3],[171.618,9.283,291.034],1.367,.374)
   fan(side[3],[166.856,8.813,291.576],1.31,.26)
   fan(stem[8],[172.643,10.924,290.17],1.751,.244)
   fan(stem[8],[164.624,9.892,291.068],1.421,.296)
   fan(stem[9],[168.99,11.584,292.113],1.842,.316)
   fan(stem[9],[166.172,10.814,289.586],1.474,.244)
   fan(stem[9],[164.566,10.982,286.97],1.563,.46)
   fan(stem[10],[172.452,13.102,288.615],1.64,.274)
   fan(stem[10],[170.106,13.741,284.349],1.612,.325)
   fan(stem[11],[171.075,14.804,290.789],1.734,.255)
   fan(stem[11],[167.867,14.319,290.131],1.269,.348)
   fan(stem[12],[169.863,15.784,288.416],1.368,.298)
   fan(high[2],[167.918,11.87,283.287],1.291,.402)
   fan(high[3],[165.109,12.473,284.09],1.278,.324)
   fan(high[5],[165.336,13.672,282.863],1.074,.229)
   fan(high[6],[166.169,15.617,284.274],.787,.225)
   fan(lane[2],[165.815,12.718,288.782],1.413,.33)
   fan(lane[3],[166.178,14.836,286.674],1.113,.26)
   fan(lane[5],[165.31,15.919,288.099],.796,.223)
   fan(top[3],[166.479,18.523,285.702],.649,.296)
   fan(stem[14],[168.926,19.352,286.177],.757,.472)
   fan(stem[14],[167.867,19.81,287.626],.643,.238)
   fan(stem[15],[167.187,20.175,287.433],.704,.458)
   fan(stem[16],[168.365,21.996,288.421],.643,.392)
   fan(stem[15],[169.997,20.806,289.691],.841,.392)
   fan(outer[2],[168.421,19.058,291.547],.778,.365)
   fan(outer[3],[167.381,20.067,290.174],.844,.28)
   fan(outer[1],[170.333,18.534,290.369],1.011,.336)
   fan(outer[3],[168.477,21.216,289.506],.666,.37)
   fan(stem[15],[169.174,21.142,287.218],.546,.414)
   fan(top[2],[167.63,19.838,286.373],.517,.329)
   fan(stem[12],[170.127,15.939,286.127],1.128,.279)
  }
  bark.place()
  // Cross the two narrow rectangles to approximate a rounded trunk.
  for(const [w,d] of [[2.04,1.46],[1.46,2.13]])recordParcel(clump,-.036,.057,w*radius,d*radius,false,2)
  shade(clump,0,0,radius*9.1,radius*9.76)
  // Autumn leaves are concentrated at the butt and in the long
  // shadow across the north side of the walk.
  mapleLitter(clump,litter=>{
   for(let i=0;i<(north?849:4148);i++){
    const a=range(0,tau),d=radius+.086+5.9*(r()**1.445)
    const u=d*Math.cos(a),w=d*Math.sin(a)
    if(x+u<162.61||w+z>303.871||u+x<166.3&&w+z>301.314)continue
    litter(u,w,w+z>300?.027:.005)
   }
  })
 }
 grow(169.435,3.928,299.05,.445,false)
 grow(168.641,3.867,287.953,.377,true)
 seed=saved
}
