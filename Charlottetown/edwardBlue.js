// Street View source: Blue shingles across from Ghiz Park (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=upSRkVHepN3QX3PBKuTr1Q&heading=311&pitch=6&fov=71.45
// Across Edward from the cedar duplex. The long gable lies along Kent.
// The south wing projects toward the crossing, then drops to one storey.
const edBlue=group(0,2.56,0,0,euston)
const blueKent=group(475.609,0,229.384,0,edBlue)
const blueWest=group(472.658,0,221.457,-pi/2,edBlue)
const blueCourt=group(478.759,0,226.98,pi/2,edBlue)
const blueLow=group(475.522,0,231.352,0,edBlue)
const blueWing=group(483.319,0,224.603,0,edBlue)
{
 const p=edBlue,save=seed,whitewash=0xeeeae0
 seed=475221
 function body(x,u,z,v,h){
  const a=(x+u)/2,b=(z+v)/2
  box(p,a,-2.079,b,u-x-.041,1.204,v-z-.041,0xd5d3ca,'cement')
  box(p,a,(h-1.51)/2,b,u-x,h+1.51,v-z,0x33506a,'cedar')
  recordParcel(p,a,b,u-x,v-z)
 }
 body(472.658,481.492,218.31,224.603,3.45)
 body(472.424,478.759,224.552,229.384,3.43)
 body(472.409,478.635,229.376,231.352,1.448)
 body(481.467,485.54,218.242,224.592,3.928)
 // Broken courses with a darker edge below each shingle. Clip both ends
 // of the courses under the rake. Keep the foundation clear of the skirt.
 function shakes(q,l,r,base,top,peak=0){
  if(peak)face(q,[[l,top-.032,0],[0,peak,0],[r,top-.032,0]],0x395973,'cedar')
  const widthAt=y=>peak?Math.max(0,(peak-y)*(r-l)/2/(peak-top)):r-l+1
  for(let y=base;y<(peak||top);y+=.131){
   const t=Math.min(peak||top,y+.126)
   for(let a=Math.max(l,-widthAt(y));a<Math.min(r,widthAt(y));){
    const b=Math.min(a+range(.102,.231),r,widthAt(y)),h=widthAt(t)
    if(b-a>.009&&t>y+.002){
     const d=range(.016,.024)
     face(q,[[a+.003,y,d],[b-.002,y,d],[Math.max(-h,Math.min(h,b-.002)),t,.007],[Math.max(-h,Math.min(h,a+.003)),t,.007]],
      pick([0x7496b4,0x7d9fb7,0x7296b5,0x769ab9,0x779cb7,0x7195b1,0x82a1b8]),'cement')
    }
    a=b
   }
  }
  for(let x of [l+.05,r-.05])box(q,x,(base+top)/2,.034,.102,top-base,.08,whitewash)
 }
 shakes(blueKent,-3.185,3.15,2.301,3.42,6.6)
 shakes(blueWest,-3.147,3.146,-1.511,3.433,6.624)
 shakes(group(481.492,0,221.457,pi/2,p),-3.146,3.147,3.92,4.03,6.48)
 shakes(blueCourt,-2.404,2.378,-1.51,3.391)
 shakes(group(472.424,0,226.99,-pi/2,p),-2.438,2.391,-1.51,3.41)
 shakes(blueLow,-3.113,3.113,-1.51,1.452)
 for(let s of [-1,1]){
  const q=group(s>0?478.635:472.409,0,230.366,s*pi/2,p)
  shakes(q,-.986,.986,-1.51,1.448)
  face(q,[[-s*.986,1.433,.001],[s*.986,1.433,.001],[s*.986,2.393,.001]],0x7499b9,'cedar')
 }
 shakes(group(480.11,0,224.603,0,p),-1.372,1.357,-1.51,3.424)
 shakes(blueWing,-1.852,2.221,-1.51,3.925)
 shakes(group(485.54,0,221.417,pi/2,p),-3.175,3.175,-1.51,3.901,5.093)
 // The lane affords a narrow view of the shaded wall and small sash.
 const side=group(477.075,0,218.31,pi,p)
 shakes(side,-4.417,4.417,-1.51,3.405)
 seed=save
}
