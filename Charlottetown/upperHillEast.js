// Street View source: Upper Hill • white cap (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=VyH9jr2HZl54X9SddFrwAg&heading=65&pitch=0&fov=100
// The four houses south of the blue corner, and the two bay fronts.
{
 // Neighbouring foursquares, each with a different enclosed porch.
 const cloud=0xebeae4,gray=0x839081,peat=0x4a4844,shingles=0x565351
 const foursquare=(x,z,w,d,h,sill,col,rise,mat=shingles,skin='side')=>{
  const wall=group(x,0,z,pi,p)
  box(wall,0,sill/2,-d/2,w,sill,d,0x988f83,'cement')
  box(wall,0,(h+sill)/2,-d/2,w,h-sill,d,col,skin)
  for(let i of [-1,1])for(let u of [-d,0])box(wall,i*w/2,h*.5,u,.138,h,.121,cloud)
  for(let [y,edge,thick] of [[h-.373,.202,.104],[h-.27,.294,.115],[h-.196,.614,.09]])box(wall,0,y,-d/2,w+edge,thick,d+edge,cloud)
  hip(wall,w+.276,d+.059,h,rise,mat)
  for(let s of [-1,1])box(wall,0,h-.087,s>0?.363:-d-.362,w+.862,.088,.112,0xe6e3dc)
  box(wall,0,sill,-d/2,w+.117,.112,d+.086,col)
  shade(wall,0,-d*.5,w*1.42,d*1.542)
  shade(wall,0,.015,w*1.732,3.18)
  return wall
 }
 function roofWindow(q,x,y,z,w,h,color,roofCol,arched=0){
  const b=group(x,y,z,0,q)
  box(b,0,h*.45,-1.343,w,h*1.136,2.784,color,'side')
  hip(b,w,2.752,h,.496,roofCol)
  pane(b,0,h*.502,.078,w-.571,h-.474,arched?3:2)
  for(let s of [-1,1])box(b,s*(w*.5-.041),h*.48,.119,.109,h,.104,white)
  if(arched){
   for(let i=-1;i<=1;i++){
    let step=(w-.572)/3
    for(let j=0;j<12;j++){
     let v=t=>[i*step+step*.48*Math.cos(t*pi/12),h-.522+step*.461*Math.sin(t*pi/12),.251]
     beam(b,v(j),v(j+1),.04,cloud)
    }
   }
  }
 }
 // Transoms, two-tall glass panels, thin white muntins and frame.
 function porchGlass(q,x,y,z,w,h,n,style=0){
  let rail=style===2?.297:.526
  box(q,x,y,z,w+.167,h+.133,.087,cloud)
  for(let j=0;j<n;j++){
   let u=x+(j-(n-1)*.5)*w/n,d=w/n
   box(q,u,y,z+.045,d-.053,h-.027,.035,pick(style===2?[0x9b9b97,0x959182,0xbcb5a8]:[0x595b5a,0x585b57,0x73797a]),'glass')
   box(q,u,y+h*.5-.5*rail,z+.074,d-.064,rail-.035,.018,0x8d908d,'glass')
   box(q,u,y+h*.5-rail,z+.095,d,.051,.061,cloud)
   if(style!==2)box(q,u,y-.177,z+.089,d,.049,.042,white)
   for(let k of [-1,1]){
    box(q,u+k*d*.48,y,z+.077,.05,h,.103,white)
    if(style===1)box(q,u+k*d*.17,y+(h-rail)*.5,z+.109,.027,rail,.025,cloud)
   }
  }
  box(q,x,y-.5*h-.064,z+.087,w+.225,.084,.17,cloud)
 }
 function sunRoom(q,x,w,d,h,sill,col,edge,cap=0){
  const z=group(x,0,d,0,q)
  box(z,0,sill/2,-d*.5,w,sill,d,0x777269,'cement')
  box(z,0,(h+sill)*.5,-d*.5,w,h-sill,d,col,'side')
  for(let i of [-1,1]){
   box(z,i*w*.5,(h+sill)/2,0,.157,h-sill,.145,cloud)
   let side=group(w*.5*i,0,-d*.5,i*pi*.5,z)
   porchGlass(side,0,sill+1.323,.043,d-.573,1.456,d>2.5?3:2,cap)
  }
  box(z,0,h-.157,-d*.5,w+.393,.176,d+.326,cloud)
  box(z,0,h-.068,-d*.5,w+.532,.08,d+.537,edge)
  box(z,0,h,-d*.5,w+.612,.086,d+.588,cloud)
  shade(z,0,-d*.5,w*1.7,1.8*d)
  return z
 }
 const w=foursquare(-27.081,13.476,8.304,11.395,6.585,.764,cloud,2.232)
 roofWindow(w,.027,6.44,-1.102,2.236,1.427,cloud,shingles)
 for(let x of [-1.644,1.565])pane(w,x,5.428,.036,.807,1.509,1,0xd8d5c8)
 let win=sunRoom(w,-.055,7.015,1.655,3.981,.723,cloud,0xcec9c5,1)
 porchGlass(win,-1.164,2.422,.039,3.225,1.952,3,1)
 for(let x of [.993,2.614])pane(win,x,2.101,.032,.604,1.961)
 entryGlass(win,1.847,.819,.058,0xece8df,0x555d60)
 steps(win,1.834,.115,.794,1.497,5,.256,0xcbc7bb)
 lightFixture(win,1.842,3.222,.091)
 for(let i of [-1,1]){
  const side=group(i*4.151,0,-5.581,i*pi*.5,w)
  for(let [u,y,h] of [[-2.79,2.367,1.464],[-1.821,2.367,1.463],[1.638,2.666,.771],[3.81,5.069,1.126]])pane(side,u,y,.035,.688,h)
  powerMeter(side,.217)
 }
 apronLot(p,-22.934,-19.451,5.591,23.849,0xab9b8c,'lot')
 park(p,-21.279,11.828,-.088,0xebeae6,4)
 ribbon(p,-28.886,5.737,-28.861,10.583,1.149,0xb4a99d,'cement',.027)
 for(let [x,z,rad,h,c] of [[-30.039,8.425,1.679,3.876,0x374d1b],[-30.291,9.279,1.622,4.287,0x405423],[-29.882,8.261,1.156,1.995,0x314a21],[-25.538,9.435,1.219,.908,0x64492f],[-26.685,10.966,.841,1.322,0x485e2b],[-23.901,8.822,.748,.744,0x4d3a20],[-30.517,6.889,.613,.811,0x706032]]){
  if(h>3)onSite(p,x,z,(x,s)=>bush(x,s,rad,h,c))
  else plant(p,x,z,rad,h,c)
 }
 gardenFringe(p,[-27.719,7.488],[-23.727,8.424],1.486,.782,419,[0x706436,0x887c36,0x5a692f])
 gardenFringe(p,[-29.78,6.301],[-31.872,8.821],1.109,.891,627,[0x8c723d,0x887833,0x676836])
 onSite(p,-30.031,8.12,(x,s)=>bush(x,s,1.553,2.923,0x334d1e))
 grove(p,[[-31.484,21.318,10.124,3.636,0x406128],[-34.14,30.013,13.324,4.236,0x526b25]])
 // INCLUDE upperHillTrailer
 // INCLUDE upperHillBays
}
