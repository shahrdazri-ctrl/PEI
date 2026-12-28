// Street View source: Green gable opposite 49 Edward (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZpA53qO_0wRm2CtN0A0iaw&heading=59&pitch=7&fov=70.55
// The long green-grey wall has no visible openings on the north side.
// Its broken shadow at the skirt leaves a dark band above the weeds.
const fifty=group(472.676,2.56,212.382,-pi/2,euston)
{
 const q=fifty,save=seed,paint=0x697069,ironwork=0x373c3b
 seed=502123
 box(q,0,-1.47,-3.776,6.321,1.237,7.448,0x433f3b,'cement')
 box(q,0,.942,-3.784,6.398,3.661,7.568,0x515851)
 recordParcel(q,0,-3.784,6.398,7.568)
 function boards(p,w,b,h,peak=0){
  const half=y=>peak&&y>h?w*(peak-y)/(peak-h):w
  if(peak)face(p,[[-w,h-.027,0],[0,peak,0],[w,h-.027,0]],paint)
  for(let y=b;y<(peak||h)-.002;y+=.126){
   const t=Math.min(peak||h,y+.123),l=half(y),r=half(t)
   face(p,[[-l,y,.031],[l,y,.031],[r,t,.008],[-r,t,.008]],
    pick([0x636d68,0x656f6a,0x626a67,0x646d68,0x686e6c]),'side')
   box(p,0,y,.019,2*l,.009,.025,ironwork)
  }
  for(let x of [-w+.036,w-.036])box(p,x,(b+h)/2,.037,.076,h-b,.091,paint)
 }
 for(let s of [-1,1]){
  boards(s===1?q:group(0,0,-7.568,pi,q),3.199,-.898,2.827,5.932)
  boards(group(s*3.199,0,-3.784,s*pi/2,q),3.784,-.898,2.815)
 }
 // The kitchen-side overhang is only visible looking between the two
 // houses. Project the bracket on the wall and keep the passage open.
 const side=group(3.199,0,-2.888,pi/2,q)
 box(side,0,2.813,.349,2.117,2.342,.701,paint,'side')
 boards(group(0,0,.703,0,side),1.058,1.641,3.986)
 for(let s of [-1,1]){
  const b=group(s*1.059,0,0,s*pi/2,side)
  box(b,-s*.351,2.805,.018,.704,2.343,.055,paint,'side')
  // Close the cheek along the intersection with the main pitch.
  function edge(y){
   return [Math.max(.011,(y-2.861)/.967),Math.min(.706,.847-(y-4.027)/.399)]
  }
  for(let y=1.645;y<5.398;y+=.126){
   const t=Math.min(y+.126,5.398)
   const [l,r]=edge(y),[a,c]=edge(t)
   if(l+r<=0)continue
   face(b,[[s*l,y,.05],[-s*r,y,.05],[-s*c,t,.05],[s*a,t,.05]],0x606a63,'side')
   box(b,s*(l-r)/2,y,.054,l+r,.01,.014,0x424942)
  }
  box(b,-s*.706,2.809,.047,.083,2.357,.064,paint)
  beam(side,[s*.936,1.012,.052],[s*.936,1.648,.691],.033,ironwork)
  box(side,s*.936,1.314,.068,.068,.712,.056,ironwork)
 }
 box(side,0,1.624,.368,2.152,.073,.74,ironwork)
 box(side,2.131,.494,.061,.563,1.362,.081,0x292c29)
 part(side,plane,2.131,.494,.105,.435,1.238,1,0x36424a,'glass')
 box(side,2.131,.517,.118,.492,.045,.046,ironwork)
 seed=save
}
