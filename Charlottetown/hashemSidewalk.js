// Street View source: Concrete joints at the loading zone (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=326.5&pitch=-25.5&fov=88.75
// The walk widens at the corner. Several poured joints and a crack
// to the west of the loading sign are visible from both approaches.
// Keep the north side of the street in the Euston frame here.
const shopWalk=[
 [279.229,115.765,117.086,.13,.116],[280.48,115.922,117.121,.138,.125],
 [281.908,116.093,117.182,.149,.14],[283.207,116.193,117.195,.157,.134],
 [283.681,116.209,117.209,.165,.143],[284.761,116.231,117.231,.178,.148],
 [286.266,116.267,117.26,.197,.15],[287.788,116.274,117.302,.2,.142],
 [289.272,116.283,117.342,.196,.139],[290.82,116.254,117.336,.205,.138],
 [292.341,116.225,117.311,.209,.138],[293.94,116.217,117.298,.201,.137],
 [295.61,116.19,117.291,.185,.13],[297.129,116.184,117.289,.172,.121],
 [298.467,116.173,117.289,.151,.115],[299.816,116.146,117.32,.144,.113],
 [301.312,116.118,117.361,.139,.11],[302.974,116.067,117.388,.088,.047]
]
function shopCross(x){
 let i=1
 while(i<shopWalk.length-1&&x>shopWalk[i][0])i++
 const a=shopWalk[i-1],b=shopWalk[i]
 const t=Math.max(0,Math.min(1,(x-a[0])/(b[0]-a[0])))
 return a.map((c,k)=>c+t*(b[k]-c))
}
function shopWalkFoot(x){
 if(x<=302.974)return shopCross(x)[1]
 return 116.067-.071*softstep(302.974,303.415,x)
}
function shopWalkJoin(x,z,high){
 const edge=shopWalkFoot(x)
 const h=x<=302.974?shopCross(x)[3]:.088+.037*softstep(302.974,303.415,x)
 return high+(h-high)*softstep(edge-.926,edge,z)
}
{
 const keep=seed
 seed=249632
 const q=euston
 const pt=(x,s,b=0)=>{
  const [,z,Z,y,Y]=shopCross(x)
  return [x,y+(Y-y)*s+b,z+s*(Z-z)]
 }
 const lip=(x,t)=>{
  const [u,y,z]=pt(x,1)
  const f=softstep(282.62,285.293,x)*softstep(302.574,299.522,x)
  const a=.036+f*(y-.054)
  return [u,a+(.0357-a)*t,z-.007+t*(.42+.63*f)]
 }
 for(let j=1;j<shopWalk.length;j++){
  const x=shopWalk[j-1][0],u=shopWalk[j][0]-.011
  const f=pt(x,0),g=pt(x,1),h=pt(u,1),k=pt(u,0)
  const tone=pick([0xc2b8ae,0xc9c1b7,0xcfc6bd,0xc1b7ac])
  face(q,[f,g,h,k],tone,'cement')
  face(q,[pt(u-.009,0,-.006),pt(u-.009,1,-.006),
   pt(u+.02,1,-.006),pt(u+.02,0,-.006)],0x5d5752,'cement')
  face(q,[pt(x,-.071,-.012),pt(x,.044,-.012),
   pt(u+.012,.044,-.012),pt(u+.012,-.071,-.012)],0x75695f,'road')
  for(let [a,b] of [[f,g],[g,h],[h,k],[k,f]]){
   face(q,[a,[a[0],.012,a[2]],[b[0],.012,b[2]],b],0xa59b94,'cement')
  }
  for(let t of [.013,.028])face(q,[pt(u-t,0,.0018),pt(u-t,1,.0018),
   pt(u-t-.006,1,.0018),pt(u-t-.006,0,.0018)],0xb4ada5)
  face(q,[lip(x,0),lip(x,1),lip(u+.011,1),lip(u+.011,0)],0xa79f9a,'road')
  if(j%4===1){
   const xy=a=>axis(q,a,(shopCross(a)[1]+shopCross(a)[2])*.5)
   walkStrips.push([xy(x),xy(shopWalk[Math.min(j+3,shopWalk.length-1)][0]),1.022])
  }
  // Two darker slabs and the wet-looking patches at the stop line.
  if([13,14,16,17].includes(j)){
   const mark=(i,t)=>pt(x+(u-x)*Math.min(1,Math.max(0,i)),t,.0033)
   const pts=[[.104,.01],[.953,.014],[.994,.273],[.972,.773],[.834,.882],[.26,.852],[.061,.754],[.025,.421]]
   face(q,pts.map(([a,b])=>mark(a,b)),j===16?0xada9a0:0x9e9489,'cement')
  }
  for(let n=0;n<10;n++){
   const a=range(x,u),t=range(.05,.94),d=range(.008,.044)
   face(q,[pt(a,t,.004),pt(a-d,t-.01,.004),pt(a-.55*d,t+.035,.004)],0x998d80,'cement')
  }
 }
 const crack=(x,t)=>pt(x,t,.005)
 for(let x of [286.27,287.81]){
  let last=crack(x,.999)
  for(let k=1;k<=11;k++){
   const b=crack(x+.059*Math.sin(.361*k)+range(-.037,.047),1-k*.081)
   beam(q,last,b,k<3?.009:.005,0x5a524e)
   if(k===2)beam(q,b,crack(b[0]+.117,.742),.005,0x5a524e)
   last=b
  }
 }
 seed=keep
}
