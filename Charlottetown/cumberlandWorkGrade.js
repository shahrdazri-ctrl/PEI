// Street View source: East shoulder by the fresh cut (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=28.5&pitch=-28.5&fov=97.98
// Resolve the new east shoulder separately. The white legs are close
// to level at the crossing but climb past the tools and the blue patch.
// Leave the driven lane on its original level through the stop bar.
const rise=z=>.0331+.02*softstep(116.2,113.21,z)+.024*softstep(113.21,108,z)+.05*softstep(108,103,z)+.049*softstep(103,99,z)+.107*softstep(99,93.35,z)
const cut=z=>314.009+.334*softstep(93.34,106,z)+.316*softstep(106,113.139,z)+.562*softstep(113.14,116.425,z)
const edgeLevel=(x,z)=>.0331+(rise(z)-.0331)*softstep(311.962,313.13,x)
const edgePoint=(x,z)=>[x,edgeLevel(x,z),z]
{
 const strip=x=>[311.958,312.172,312.331,312.546,312.792,312.968,313.159,x]
 for(let j=1;j<cumberlandNorth.length;j++){
  const [z0,x0]=cumberlandNorth[j-1],[z1,x1]=cumberlandNorth[j]
  const count=Math.ceil((z1-z0)/.247)
  let last
  for(let n=0;n<=count;n++){
   const t=n/count,z=z0+t*(z1-z0)
   const x=x0+t*(x1-x0)
   const row=[x,...strip(cut(z)+.136)].map(u=>edgePoint(u,z))
   if(last)for(let i=1;i<row.length;i++){
    face(p,[last[i-1],row[i-1],row[i],last[i]],0xa19892,'road')
   }
   last=row
  }
 }
}
