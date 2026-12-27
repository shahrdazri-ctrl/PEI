// Street View source: White peak at the crossing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=l8AksfF3Hhj1LE9GwyPrSA&heading=131&pitch=10&fov=91.88
// Deep burgundy clapboard at the striped crossing. The white triangle
// above the front windows dies into the longer roof over the side entry.
{
 const p=euston,q=group(-42.238,0,11.889,pi,p)
 const red=0x77343b,side=0x89404b,edge=0xefe6d6,peak=0xe7e2d7
 const brick=0xa44f35,cedar=0x996947,top=0x61564d,base=0x615954
 const w=7.719,d=10.241,h=7.484
 const seed0=seed
 seed=695308
 const east=group(-w*.5,0,-d*.5,-pi*.5,q),west=group(w*.5,0,-d*.5,pi*.5,q)
 box(q,0,.812,-d*.5,w,1.647,d,base,'cement')
 box(q,0,4.514,-d*.5,w,5.963,d,red,'side')
 gable(west,d,w,h,3.114,peak,top)
 for(let a of [west,east]){
  box(a,0,4.572,.031,d-.044,5.836,.078,side,'cedar')
  for(let u of [-1,1]){
   box(a,u*5.058,4.518,.058,.098,5.956,.123,edge)
   pane(a,u*1.573,8.564,.033,.818,1.536,1,edge)
   box(a,u*1.574,8.565,.188,.026,1.508,.026,edge)
   box(a,u*5.048,6.987,.163,.414,.186,.129,edge)
  }
  for(let [y,l] of [[1.611,.123],[7.334,.117],[7.459,.074]])box(a,0,y,.079,d+.074,l,.141,edge)
 }
 const sash=(a,x,y,z,w,h,n=1)=>{
  pane(a,x,y,z,w,h,n,edge)
  const gap=w/n
  for(let j=0;j<n;j++){
   let u=x-w*.5+gap*(j+.5)
   for(let k of [-1,1])box(a,u+gap*k/6,y,z+.118,.019,h-.046,.026,0x453b35)
   for(let k of [-1,1])box(a,u,y+k*h/4,z+.116,gap-.035,.018,.021,0x403936)
  }
  box(a,x,y-h*.5-.068,z+.103,w+.151,.078,.124,edge)
  box(a,x,y+h*.5+.095,z+.091,w+.203,.092,.128,edge)
 }
 pediment(q,.023,7.446,.316,5.571,3.241,5.617,red,edge,top,'side',.197)
 face(q,[[-1.984,8.29,.338],[2.033,8.29,.338],[.023,10.659,.338]],peak)
 // The paint on the small triangular panel is visibly worn at both rakes.
 for(let s of [-1,1]){
  for(let j=0;j<79;j++){
   const t=range(.073,.966),x=.021+s*t*(2.034-range(.036,.237)),y=10.593-2.231*t,u=range(.006,.034)
   face(q,[[x-u,y,.345],[x+u,y-.014,.345],[x,y+range(.022,.114),.345]],pick([0xbda991,0xb6a898,0xcabaae,0x958676]))
  }
  box(q,s*3.26,7.414,.276,1.691,.155,.178,edge)
  box(q,s*3.799,4.585,.046,.111,5.851,.115,edge)
  sash(q,s*1.118,6.435,.079,1.929,1.542,2)
 }
 box(q,.023,8.296,.357,4.009,.118,.148,edge)
 box(q,.023,8.429,.368,3.797,.094,.153,edge)
 box(q,0,1.597,.068,7.882,.144,.169,edge)
 sash(q,2.487,3.595,.072,1.195,1.814)
 for(let x of [-1.319,2.377]){
  pane(q,x,1.112,.053,.822,.527,2,base)
  box(q,x,.799,.093,.942,.081,.188,0x766759)
 }
 const bay=group(-1.094,0,.483,0,q)
 box(bay,0,3.619,-.233,3.607,2.347,.574,edge)
 for(let [x,w] of [[-1.263,.603],[0,1.333],[1.263,.603]])sash(bay,x,3.652,.086,w,1.697)
 for(let [y,l,w] of [[2.287,.114,3.592],[2.416,.164,3.613],[2.589,.123,3.818],[4.691,.123,3.685],[4.841,.163,3.917]]){
  box(bay,0,y,-.123,w,l,.723,edge)
 }
 for(let x of [-1.696,-.772,.781,1.694]){
  box(bay,x,2.174,-.197,.208,.177,.392,edge)
  box(bay,x,2.077,-.311,.184,.101,.265,edge)
 }
 box(bay,0,4.945,-.124,3.944,.064,.864,top,'tin').rotation.x=.102
 chimneypot(q,-3.171,11.191,-1.317,.526,3.522,brick)
 drain(q,3.706,7.401)
 // Door and short flight visible obliquely across the crossing.
 sash(west,3.638,3.71,.084,2.214,1.823,2)
 for(let x of [.779,-2.126])sash(west,x,6.369,.11,.837,1.584)
 for(let x of [-1.814,-3.173])sash(west,x,3.461,.092,.811,1.379)
 const a=group(1.116,0,.095,0,west)
 entryGlass(a,0,1.704,.022,0xebe1d1)
 box(a,0,4.591,.711,2.147,.142,1.717,0xe8decb)
 for(let s of [-1,1])box(a,s*.784,.793,1.291,.147,1.601,.147,cedar,'wood')
 box(a,0,4.724,.787,2.266,.094,1.85,top,'tin').rotation.x=.077
 box(a,0,1.529,.711,1.819,.22,1.433,cedar,'wood')
 steps(a,0,1.419,1.628,1.689,8,.231,null,0xb4825d)
 for(let k of [-1,1]){
  let x=k*.793
  box(a,x,2.939,1.298,.143,3.097,.158,0x4b3227,'wood')
  box(a,x,.788,.078,.159,1.577,.165,cedar,'wood')
  for(let y of [.243,.926]){
   box(a,x,1.585+y,.684,.104,.106,1.38,cedar,'wood')
   beam(a,[x,1.622+y,1.294],[x,.161+y,3.224],.068,cedar)
  }
  box(a,x,.612,3.166,.11,1.154,.102,cedar,'wood')
  for(let j=0;j<8;j++)box(a,x,2.022,.151+j*.14,.046,.682,.053,cedar)
 }
 for(let k=0;k<3;k++)powerMeter(west,3.713+k*.335,2.406,3.019)
 const addition=group(-.616,0,-10.068,pi,q)
 walls(addition,6.427,4.526,6.679,red,1.221)
 box(addition,0,6.943,-2.179,6.912,.187,4.997,top,'roof').rotation.x=.174
 for(let u of [-1,1])for(let x of [-1.664,1.188]){
  const f=group(u*3.233,0,-2.256,u*pi*.5,addition)
  pane(f,x,3.632,.054,.92,1.393,1,edge)
 }
 // At the corner a low strip of lawn rises to the exposed foundation.
 face(q,[[-4.69,.516,-.226],[4.255,.516,-.226],[4.379,.064,2.933],[-4.691,.064,2.967]],0xa9af66,'grass')
 face(q,[[4.218,.512,-.221],[4.389,.057,2.94],[4.399,.057,-1.028]],0x76684b)
 for(let i=0;i<4;i++)box(q,4.722,.116,.488-i*1.086,.931,.236,1.059,0xc7b499,'cement')
 borderPath(q,4.73,.868,4.732,2.954,.914,0xc4b199,.068)
 plant(q,4.266,-1.392,1.234,1.324,0x4f5821)
 plant(q,3.971,-4.671,.886,1.563,0x57702d)
 fountainGrass(q,2.411,1.814,1.486,.585,[0x816d4c,0x726e42,0x887c54],147)
 onSite(p,-36.934,10.544,(x,s)=>tree(x,s,9.624,3.128,0x486223,31,1.307,.313))
 for(let j=0;j<8;j++)plant(p,-36.367-.569*Math.sin(j*.46),10.417+j*.787,range(.673,1.811),range(1.337,2.916),pick([0x54652b,0x55651b,0x475524]))
 for(let y of [5.651,6.881])serviceLine(p,[-45.873,y,11.893],[-45.389,y+1.42,-3.383],.243,.015)
 apronLot(p,-54.673,-48.238,8.889,27.009,0x9f8d80,'road',.0218)
 shade(q,.222,-4.606,12.656,14.534)
 shade(q,1.065,1.073,10.215,4.337)
 seed=seed0
}
