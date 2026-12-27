// Street View source: Westbound bike marking (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=uP53B2wSPO1rCWyrYVqnWw&heading=47&pitch=-14&fov=100
// Each corner drain is just inside a different pair of paint lines.
// The longer stop bar on Fitzroy is only on the incoming (east) arm.
{
 const p=weymouth,save=seed
 seed=399431
 const line=(x,z,u,t,w,c=0xe5e1db,level=.045)=>{
  ribbon(p,x,z,u,t,w,c,'plain',level)
  const n=Math.ceil(Math.hypot(u-x,t-z)*w*26)
  const d=Math.atan2(z-t,u-x)
  for(let k=0;k<n;k++){
   const a=range(.006,.995),b=range(-.403,.416)*w
   patch(p,x+(u-x)*a+b*Math.sin(d),z+(t-z)*a+b*Math.cos(d),
    range(.018,.143),range(.008,.031),pick([0xc2b7ac,0x82756c,0x9c948d]),'road',level+.0012).rotateZ(d)
  }
 }
 for(let row of [
  [-132.009,2.181,-131.919,7.778,.379],
  [-129.702,-4.091,-129.713,8.088,.167],
  [-128.069,-4.031,-128.016,8.129,.178],
  [-116.921,-3.611,-116.88,8.209,.171],
  [-115.267,-3.616,-115.269,8.266,.157],
  [-112.614,-3.377,-112.566,2.171,.362],
  [-128.124,-3.911,-116.958,-3.52,.167],
  [-128.013,-5.624,-116.057,-5.276,.167],
  [-127.761,8.341,-117.002,8.228,.168],
  [-127.939,10.078,-116.718,9.951,.169],
  [-127.246,12.266,-117.587,12.186,.393],
  [-122.711,-15.331,-122.662,-5.469,.097],
  [-122.58,12.308,-122.72,22.191,.092]
 ])line(...row)
 for(let [u,v] of [[-22.844,-21.073],[-16.943,-15.177],[26.673,28.367],[32.652,34.438],[38.694,40.418],[44.724,46.39],[50.677,52.379]])line(-122.721,u,-122.776,v,.092)
 for(let [x,z] of [[-127.597,-2.968],[-117.437,-2.964],[-117.533,8.249],[-127.307,8.156]]){
  const a=group(x,0,z,.106,p)
  // Round casting with short ribs over the drain.
  const rim=new T.CylinderGeometry(1,1,1,28)
  part(a,rim,0,.042,0,.351,.016,.351,0x575453)
  part(a,rim,0,.052,0,.323,.011,.323,0x9e9589)
  part(a,rim,0,.061,0,.296,.011,.296,0x433e3b)
  for(let i=-5;i<=5;i++){
   const z=i*.049,l=Math.sqrt(.3*.3-z*z)*2
   box(a,0,.069,z,l,.016,.018,0x8b8278)
  }
  for(let s of [-1,1])box(a,s*.106,.068,0,.022,.019,.562,0x938679)
  const at=k=>[x+.78*Math.cos(k*tau/15)+range(-.065,.048),.044,z+.646*Math.sin(k*tau/15)+range(-.047,.117)]
  let last=at(0)
  for(let i=1;i<=15;i++){
   let next=at(i)
   ribbon(p,last[0],last[2],next[0],next[2],range(.016,.035),0x746662,'plain',.0436)
   last=next
  }
 }
 // Worn bicycle stencil and two westbound chevrons in the near lane.
 const q=group(-120.746,.043,-10.195,0,p)
 const paint=(a,b,c,d,w=.048)=>ribbon(q,a,b,c,d,w,0xdedcd6,'plain',.003)
 for(let s of [-1,1]){
  const ring=(k,r)=>[s*.447+r*Math.cos(k*tau/27),.0037,r*Math.sin(k*tau/27)]
  for(let j=0;j<27;j++)face(q,[ring(j,.187),ring(j,.235),ring(j+1,.235),ring(j+1,.187)],0xd7d4cf)
  for(let z of [-1.374,-1.884])paint(0,z,s*.579,z+.305,.128)
 }
 for(let [x,z,u,t] of [[-.45,0,-.201,.31],[-.45,0,.016,.036],[.016,.036,-.201,.31],[-.201,.31,.186,.343],
  [.016,.036,.186,.343],[.179,.347,.452,0],[.063,.402,.267,.401],[-.186,.322,-.24,.494],[-.24,.494,-.39,.462]])paint(x,z,u,t)
 for(let k=0;k<23;k++){
  let x=range(-131.316,-113.388),z=range(-3.403,7.889),line=[[x,z]]
  for(let i=0;i<13;i++)line.push([x+=range(-.161,.128),z+=range(-.264,.087)])
  pavedPath(p,line,range(.013,.022),0x71645c,'plain',.0357)
 }
 seed=save
}
