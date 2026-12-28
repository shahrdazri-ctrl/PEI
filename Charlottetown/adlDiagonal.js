// Street View source: Old sidewalk at the glass corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9oR8POMUqjdVvnjG2jcdRg&heading=308.5&pitch=-18&fov=90.94
// A second, overgrown walk rounds the corner inside the two sidewalks.
// Separate tapered slabs follow the visible grass seams, with a wider
// end at Fitzroy. The first outer corner is obscured by the road sign.
{
 const a=[[163.561,111.654],[164.071,112.728],[165.057,114.117],[166.026,115.171],[168.161,115.443]]
 const b=[[164.023,110.943],[164.988,112.163],[165.892,113.312],[166.978,114.261],[168.499,115.03]]
 for(let j=0;j<4;j++){
  const p0=a[j],p1=a[j+1],p2=b[j],p3=b[j+1]
  function station(u,v){
   const t=.049+.906*u,r=.055+.89*v
   const x=(1-r)*((1-t)*p0[0]+t*p1[0])+r*((1-t)*p2[0]+t*p3[0])
   const z=(1-r)*((1-t)*p0[1]+t*p1[1])+r*((1-t)*p2[1]+t*p3[1])
   return [x,height(x,z)+.019,z]
  }
  const tint=pick([0xc2b5a3,0xb7ab9f,0xbeb2a2,0xbcb3a6])
  for(let i=0;i<8;i++)for(let k=0;k<5;k++){
   const u=i/8,v=k/5,b=(i+1)/8,c=(k+1)/5
   const rim=[station(u,v),station(b,v),station(b,c),station(u,c)]
   face(p,rim,tint,'cement')
   for(let n=0;n<4;n++){
    if(![k===0,i===7,k===4,i===0][n])continue
    const a=rim[n],b=rim[(n+1)%4]
    face(p,[a,[a[0],a[1]-.05,a[2]],[b[0],b[1]-.05,b[2]],b],0x8e857a,'cement')
   }
  }
  gardenFringe(p,p0,p2,.046,.055,119,blades,height)
  gardenFringe(p,p0,p1,.079,.059,156,blades,height)
  gardenFringe(p,p2,p3,.066,.043,135,blades,height)
 }
}
