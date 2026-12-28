// Street View source: Trees behind the last row (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=311.5&pitch=3.5&fov=25.9
// The tall pine has widely spaced horizontal boughs. Its two leaders
// divide below a small gap in the crown. Work outwards from the measured
// trunk and terminal shoots and allow daylight between the lower tiers.
{
 const keep=seed
 seed=271835
 const p=euston
 const point=(x,y,z)=>p.localToWorld(v(x,y,z))
 const centre=y=>point(272.017+.031*y+.114*Math.sin(y*.744),y,42.624+.155*y)
 const root=centre(0),pine=trunk(root.x,root.z)
 pine.woodPath([-.09,.19,1.315,2.17,3.395,4.171,5.614,6.337,7.234,8.61,9.67,10.497,11.37].map(centre),
  [.317,.272,.214,.198,.168,.146,.128,.118,.101,.097,.077,.059,.014],9)
 const tiers=[[2.089,2.862,3.054],[2.986,3.722,4.246],[4.118,4.51,4.136],[5.067,5.623,3.628],[5.959,6.66,4.121],
  [7.055,7.596,3.533],[7.938,8.268,2.802],[8.496,9.01,2.697],[9.091,9.493,1.863],[9.903,10.479,1.632]]
 function needles(wood,a,b,w,c,lum){
  const angle=Math.atan2(b.z-a.z,b.x-a.x)
  for(let i=0;i<6;i++){
   const origin=a.clone().lerp(b,(i+.36)/6)
   const t=angle+(i%2?1:-1)*range(.34,1.413),width=w*range(.445,.759)
   const tip=origin.clone().add(v(width*Math.cos(t),width*range(.089,.485),width*Math.sin(t)))
   if(i%2===0)wood.woodPath([origin,tip],[.012,.003],4)
   pushFrond(origin,tip,width*.83,c,lum*range(.815,1.515),1,range(-.67,.57))
   pushFrond(origin,tip.clone().add(v(0,.188*w,0)),width*.717,c,lum*range(.783,1.374),1,range(.42,1.497))
  }
 }
 const shade=[0x2e451f,0x2f4a24,0x3a5329,0x425c26]
 for(let [j,[h,y,d]] of tiers.entries()){
  for(let k=0;k<9;k++){
   const a=k*tau/9+j*2.4+range(-.12,.119),radius=d*range(.712,1.043)
   const start=centre(h+range(-.12,.14))
   const end=point(272.246+radius*Math.cos(a),y+range(-.214,.219),43.296+radius*Math.sin(a))
   if(j===4&&k===0)end.copy(point(267.615,6.43,42.979))
   if(j===2&&k===1)end.copy(point(276.411,4.157,45.153))
   if(j===2&&k===6)end.copy(point(268.265,4.557,43.971))
   if(j===8&&k===3)end.copy(point(272.961,9.587,45.908))
   const bend=start.clone().lerp(end,.383).add(v(range(-.089,.11),-.11,range(-.08,.086)))
   const mid=start.clone().lerp(end,.744).add(v(0,range(-.287,.075),0))
   pine.woodPath([start,bend,mid,end],[.056-.003*j,.032-.0016*j,.02,.008],5)
   const colour=pick(shade),wide=d*.32
   for(let [a,b] of [[start,bend],[bend,mid],[mid,end]]){
    needles(pine,a,b,wide,colour,.704+.034*j)
    const o=a.clone().lerp(b,.68)
    sprays.push([o.x,o.y,o.z,wide*.431,.255,wide*.424,colour])
   }
  }
 }
 for(let [x,y,z] of [[270.878,12.653,44.195],[273.522,12.354,45.098],[272.042,12.339,44.177]]){
  const base=centre(10.495),tip=point(x,y,z),elbow=base.clone().lerp(tip,.524)
  elbow.y-=.114
  pine.woodPath([base,elbow,tip],[.052,.028,.006],6)
  for(let k=0;k<7;k++){
   const a=base.clone().lerp(tip,.135*k),l=.86-.098*k,az=k*2.399
   const b=a.clone().add(v(l*Math.cos(az),range(.124,.433),l*Math.sin(az)))
   pine.woodPath([a,b],[.021,.004],5)
   needles(pine,a,b,.533,pick(shade),1.02)
  }
 }
 // Shorter interior boughs overlap in projection. Keep the longer
 // arms separate near the tips, especially on the left at mid-height.
 for(let j=0;j<27;j++){
  const a=j*2.3999,y=2.477+j*.301,b=centre(y)
  const d=range(.97,2.133)*(1-.42*softstep(7.891,10.883,y))
  const u=b.clone().add(v(d*Math.cos(a),range(-.05,.364),d*Math.sin(a)))
  pine.woodPath([b,u],[.029,.008],5)
  needles(pine,b,u,.992,pick(shade),.83)
 }
 pine.place()
 // Foliage visible either side of the pine. The full depths of the
 // broad crowns are estimates from the changing silhouettes on Fitzroy.
 for(let [x,h,z,w,col,count,sag] of [
  [262.694,8.112,41.46,2.21,0x495524,19,.811],
  [278.736,5.57,44.426,1.68,0x6b7735,15,.261],
  [282.608,10.806,39.372,5.347,0x2d421f,28,.798],
  [290.423,16.892,41.121,5.517,0x747332,19,.373],
  [295.386,16.736,37.661,4.264,0x857530,19,.271],
  [258.961,13.98,30.12,4.314,0x66392e,22,.796],
  [284.451,7.793,80.645,3.563,0x667624,21,.471],
  [283.647,5.204,90.832,1.352,0x38511e,17,.815]
 ])onSite(p,x,z,(u,s)=>tree(u,s,h,w,col,count,.873,sag))
 onSite(p,283.694,90.823,(u,s)=>bush(u,s,.735,1.641,0x304b1f,.502))
 recordParcel(p,283.647,90.833,.338,.376,false,1)
 seed=keep
}
