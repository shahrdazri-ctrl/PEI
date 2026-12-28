// Street View source: Side walk at 147 Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ap58T3ERBIIi0y0okj4nFg&heading=194&pitch=-1&fov=68.51
// Separate walks for the two numbers. The concrete strip to 147
// continues through a palisade gate under the power feed.
{
 const p=euston,high=cumberlandRise,save=seed
 seed=147196
 for(let [a,b,z,n,w] of [[298.851,302.797,190.232,5,.979],[299.001,302.816,196.433,6,1.03],
  [297.932,302.899,162.61,7,.736]]){
  const stone=z<170?0x806348:0xa59784
  pathSlope(p,a,z,b,z+.081,w,high,'plain',stone,n)
  for(let i=1;i<n;i++){
   const x=a+(b-a)*i/n
   box(p,x,high(x,z)+.026,z+.081*i/n,.035,.013,w*.997,0x544632)
  }
 }
 for(let j=0;j<3;j++){
  const x=298.823-j*.317,y=.552+j*.194
  box(p,x,y-.139,196.365,.334,.282,1.125,0x8e7c67,'cement')
  box(p,x+.164,y,196.365,.054,.04,1.148,0xb5a895)
 }
 for(let [x,h] of [[298.784,1.209],[298.024,1.766]])post(p,x,h-.357,196.884,.018,.794,0x826548)
 beam(p,[298.025,1.805,196.884],[298.806,1.238,196.884],.024,0x876e52)
 recordParcel(p,298.438,196.884,.831,.058,false,2)
 function fence(a,b,z,h){
  const n=Math.round((b-a)/.162)
  for(let i=0;i<n;i++){
   const x=a+(i+.5)*(b-a)/n
   box(p,x,high(x,z)+h/2,z,.138,h+range(-.025,.018),.044,pick([0x998776,0x917e66,0x998d80,0x8f806d]),'wood')
  }
  for(let t of [.22,.855])for(let i=0;i<8;i++){
   const x=a+(b-a)*i/8
   beam(p,[x,high(x,z)+t*h,z+.045],[x+(b-a)/8,high(x+(b-a)/8,z)+t*h,z+.045],.044,0x766852)
  }
  recordParcel(p,(a+b)/2,z,b-a,.095,false,2)
 }
 fence(281.133,297.612,197.753,1.311)
 fence(283.783,287.475,184.598,1.467)
 fence(279.486,293.547,170.974,1.123)
 for(let j=0;j<13;j++){
  const z=195.842+j*.147
  box(p,296.557,high(296.557,z)+.714,z,.062,1.454,.131,0x958474,'wood')
 }
 recordParcel(p,296.557,196.72,.079,1.891,false,2)
 for(let x of [297.617,296.583]){
  box(p,x,high(x,197.741)+.816,197.741,.099,1.641,.096,0x847567,'wood')
 }
 for(let j=0;j<2;j++)box(p,296.873,.981+j*.15,196.792,.451,.151,1.721,0x5f5147,'wood')
 const signpost=group(302.446,high(302.446,191.528),191.528,pi/2,p)
 box(signpost,0,1.214,0,.039,2.558,.061,0x817c76)
 for(let k=1;k<=35;k++)box(signpost,0,.11+k*.06,.034,.017,.022,.014,0x333235)
 box(signpost,0,2.422,.042,.319,.43,.024,0xe5e4d9)
 decal(signpost,0,2.451,.059,.275,.287,'Ⓟ','#e7e6dd','#a13228')
 beam(signpost,[-.096,2.546,.075],[.096,2.354,.075],.017,0xaf3226)
 recordParcel(signpost,0,0,.063,.071,false,2)
 const anchor=[299.795,high(299.795,202.915),202.915]
 beam(p,anchor,[301.888,8.894,202.633],.012,iron)
 beam(p,anchor,[300.219,anchor[1]+1.781,202.859],.021,0xc29860)
 for(let z of [158.743,164.015]){
  gardenFringe(p,[297.062,z],[297.135,z+1.927],.322,.492,175,[0x83902a,0xa4a35a,0x4a5d21,0x6a7127],high)
 }
 for(let z of [159.27,159.974,160.859,161.269,163.825,164.551,165.079]){
  const x=297.037,stem=high(x,z)
  for(let j=0;j<19;j++){
   const t=j*2.399,w=range(.145,.317),h=range(.108,.318)
   const leaf=group(x,stem,z,t,p)
   face(leaf,[[0,0,0],[-.061,h*.78,w*.48],[0,h,w],[.061,h*.78,w*.48]],pick([0x677b26,0x455424,0x93a435]))
   if(z<161.5&&j%4===3){
    beam(leaf,[0,0,0],[0,h+.109,w],.007,0x646535)
    part(leaf,new T.IcosahedronGeometry(1),0,h+.116,w,.046,.038,.048,pick([0xb3525b,0xdf8485]))
   }
  }
 }
 for(let [x,z,w,h] of [[295.749,199.654,.966,2.41],[295.932,200.579,.911,2.047],[295.131,198.471,.872,1.918],
  [290.149,171.33,1.561,4.913],[285.857,171.064,1.405,5.821],[273.319,185.496,2.611,10.188],[268.277,185.036,3.158,10.824],[281.04,170.804,2.489,8.617],[287.391,155.728,1.278,2.158]]){
  onSite(p,x,z,(u,s)=>{
   if(h<3)bush(u,s,w,h,0x546022,high(x,z))
   else{
    tree(u,s,h+high(x,z),w,0x506528,19,.717)
    mapleCrown(u,s,w,h+high(x,z),high(x,z)+1.058,[0x6c732b,0x878130,0x485b26,0x475525])
   }
  })
 }
 seed=save
}
