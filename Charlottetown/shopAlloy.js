// Street View source: Long grey SUV by the Fitzroy crossing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=C0iPH-HJL9LmnEvwVtqcbg&heading=282&pitch=-5&fov=25.8
// The bright outer lip is separate from the turning face of the rim.
// Local Z points out of the wheel here. Compress only the contact patch.
function shopAlloy(q,s,k,z,spec){
 const {radius,track,spokes,wheelWidth,metal,alloy}=spec
 const x=track*s
 const y=radius+(spec.contact?spec.contact(x,z):0)
 const b=group(x,y,z,pi*.5*s,q)
 const {panel,blend}=bodyPanels(b)
 const h=wheelWidth*.5,black=0x18191c,graphite=0x383a3e,shadow=0x25262b
 const surf=(rows,col,mat='plain')=>{
  const point=(u,t)=>{
   const a=u*tau,j=Math.min(rows.length-2,Math.floor((rows.length-1)*t))
   const f=t*(rows.length-1)-j
   const r=blend(rows[j][0],rows[j+1][0],f)
   const d=blend(rows[j][1],rows[j+1][1],f)
   return [r*Math.cos(a),Math.max(-radius-.002,r*Math.sin(a)),d]
  }
  panel(34,rows.length-1,point,col,mat)
 }
 const R=radius+.009,w=alloy
 const casing=[[.055,-h],[w,-h],[w+.044,-h-.006],[R-.047,-h],[R-.011,-h+.019],[R,-h+.038]]
 for(let d of [-.4,0,.4])casing.push([R,h*d-.006],[R-.007,h*d],[R,h*d+.006])
 casing.push([R,h-.034],[R-.012,h-.018],[R-.041,h],[w+.057,h+.009],[w+.019,h+.011],[w,h-.001])
 surf(casing,0x242528)
 surf([[w+.036,h+.01],[w+.042,h+.012],[w+.046,h+.01]],shadow)
 surf([[w-.006,h+.006],[w-.014,h-.073],[.026,h-.074]],black)
 surf([[w-.016,h-.006],[w-.011,h+.012],[w,h+.013],[w+.009,h+.009],[w+.011,h+.001]],metal,'sheet')
 surf([[.165,h-.057],[.161,h-.045],[.112,h-.043],[.085,h-.05]],0x686868,'sheet')
 surf([[.122,h-.043],[.088,h-.038],[.036,h-.038]],graphite)
 surf([[.081,h-.037],[.068,h+.008],[.057,h+.016],[.029,h+.016],[.023,h+.018],[0,h+.018]],metal,'sheet')
 const n=spokes.length
 for(let j=0;j<n;j++){
  const a=group(0,0,0,0,b)
  a.rotation.z=j*tau/n+s*.147+k*.29
  const [flare,root,tip,split]=spokes[j]
  for(let m of split?[-1,1]:[1]){
   const bend=flare*s+(split?.052*m:0)
   const l=split?root*.37:root,f=split?tip*.53:tip
   const corner=(i,t,bias=0)=>[bend*t+i*blend(l,f,t)+(split?.011*m:0),
    .051+t*(w-.059),h+.008+.009*Math.sin(t*pi)+bias]
   const p=corner(-1,0),r=corner(1,0),u=corner(-1,1),v=corner(1,1)
   for(let i of [-1,1]){
    face(a,[corner(i,0,-.029),corner(i,0),corner(i,1),corner(i,1,-.034)],graphite)
    face(a,[corner(i,0),corner(0,0,.007),corner(0,1,.008),corner(i,1)],i===s?0xd3d6db:metal,'sheet')
   }
   face(a,[p,r,v,u],metal,'sheet')
  }
  post(a,0,.045,h+.017,.009,.007,graphite).rotation.x=pi/2
 }
 post(b,0,0,h+.022,.032,.011,0x505461,'sheet').rotation.x=pi/2
 const low=group(x,y-radius,z,0,q)
 patch(low,0,0,wheelWidth*1.72,.501,0xffffff,'shade',.009)
}
