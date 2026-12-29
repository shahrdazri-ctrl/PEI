// Street View source: Seven courses above the little opening in the timber end (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ioEcLOhlShb86gQw48_P3Q&heading=336.36&pitch=-0.65&fov=25.5
// At the east end of the yard the small opening looks straight
// along the addition. Across Grafton the light falls on the end
// grain, picking out the seams all the way up to the raking board.
{
 const old=seed
 seed=252667
 const p=group(0,1.2,345.346,0,euston)
 const left=251.994,right=253.811,lo=252.666,hi=253.193,head=1.956,sill=1.316
 const pine=[0xb28d66,0xc2a47c,0xb69877,0xc0a27d,0xbd9973,0xb7976e]
 const silver=[0xe1d5bd,0xded3c0,0xcebea4,0xe2d4c0,0xd8c9ae]
 const cut=0x977d60,brown=0x856849
 // Project the greyed fibres over the individual boards. Keep the
 // long streaks broken where they meet the shadow line at the lap.
 function course(a,b,y,t){
  const w=b-a,x=(a+b)/2,h=t-y
  box(p,x,(y+t)/2,-.044,w,h-.001,.087,pick(pine),'wood')
  box(p,x,t-.004,.001,w,.006,.004,cut)
  box(p,x,y+.005,.002,w,.007,.005,0xd4bc9f,'wood')
  const r0=range(.096,.31),r1=range(.75,.912)
  const v=(i,x,y)=>[x,y,.0025+i*.001]
  const n=Math.ceil(w/.174)
  for(let i=0;i<n;i++){
   const q=a+i*w/n,l=q+w/n
   const edge=(x,t)=>y+h*(t+.047*Math.sin(x*13.64+y*27.35)+.044*Math.cos(x*7.98+y*6.8))
   face(p,[v(0,q,edge(q,r0)),v(0,l,edge(l,r0)),v(0,l,edge(l,r1)),v(0,q,edge(q,r1))],pick(silver),'wood')
  }
  for(let i=0;i<7*w;i++){
   const f=range(a,b-.092),l=Math.min(b,f+range(.069,.46)),g=y+h*range(.17,.83)
   const t=range(-.008,.008)
   face(p,[[f,g,.004],[(l+f)/2,g-.004,.004],[l,g+t,.004],[(l+f)/2,g+.002,.004]],
    pick([0xb6a583,0xbda47d,0xc4b596,0xe5d8c5]))
  }
 }
 for(let i=0;i<26;i++){
  const t=2.755-.10475*i,y=t-.10475
  if(t>head)course(left,right,Math.max(y,head),t)
  if(y<sill)course(left,right,y,Math.min(t,sill))
  if(y<head&&t>sill)for(const [a,b] of [[left,lo],[hi,right]])
   course(a,b,Math.max(y,sill),Math.min(t,head))
 }
 // A continuous lining behind the joints. The cut-out goes all
 // the way through, with a pale edge on all four sides.
 for(const [a,b,y,t] of [[left,lo,.024,2.886],[hi,right,.024,2.886],
  [lo,hi,.024,sill],[lo,hi,head,2.886]])
  box(p,(a+b)/2,(y+t)/2,-.094,b-a,t-y,.036,brown,'wood')
 for(const x of [lo-.012,hi+.012]){
  box(p,x,(sill+head)/2,-.046,.024,head-sill+.037,.132,0xb2936b,'wood')
  box(p,x-.005,(sill+head)/2,.019,.006,head-sill+.028,.005,0x977650)
 }
 for(const y of [head+.012,sill-.012])
  box(p,(hi+lo)/2,y,-.055,hi-lo+.047,.024,.145,0xbda178,'wood')
 for(const [a,b,c] of [[left,252.831,0xdacdb5],[252.837,right,0xd2c4ad]]){
  box(p,(a+b)/2,2.818,-.034,b-a,.124,.097,c,'wood')
  box(p,(a+b)/2,2.76,.015,b-a,.009,.005,0x908066)
 }
 // The wall above the belt is boarded vertically. Each top edge
 // follows the underside of the roof back to the higher brickwork.
 const top=x=>3.054+.324*(x-left)
 face(p,[[left,2.874,-.097],[right,2.874,-.097],[right,top(right),-.097],
  [left,top(left),-.097]],brown,'wood')
 for(let j=0;j<13;j++){
  const a=left+j*(right-left)/13,b=left+(j+1)*(right-left)/13-.003
  const u=top(a),v=top(b),h=2.879
  face(p,[[a,h,0],[b,h,0],[b,v,0],[a,u,0]],pick(pine),'wood')
  face(p,[[a,h,0],[a,u,0],[a,u,-.088],[a,h,-.088]],cut,'wood')
  box(p,a+.004,(h+u)/2,.001,.006,u-h,.004,0xa48259)
  if(j>3)for(let i=0;i<3;i++){
   const x=range(a+.011,b-.011),y=range(h+.005,u-.035)
   face(p,[[x-.003,y,.002],[x+.005,y+.013,.002],[x+.001,Math.min(u,y+.18),.002]],
    pick([0xc3a989,0xa68560,0xd2b896]))
  }
 }
 const outer=251.847
 box(p,(left+outer)/2,1.47,-.069,left-outer,2.901,.179,0xbd9269,'wood')
 box(p,251.92,2.913,.002,.156,.045,.129,0x806752,'wood')
 function knot(x,y,z,w,h,k){
  for(const [s,d,c]of [[1,0,0xaa8768],[.78,.002,0xc4a582],[.54,.003,0x735538]]){
   const o=part(p,cyl,x,y,z+d,w*s,.003,h*s,c,'wood')
   o.rotation.order='ZXY'
   o.rotation.x=pi/2
   o.rotation.z=k
  }
 }
 for(const [x,y,w,h,k] of [[252.416,2.095,.032,.018,.21],[252.231,2.381,.027,.013,-.32],
  [253.117,2.087,.027,.019,-.6],[252.573,2.621,.019,.011,.17],[252.209,2.148,.019,.025,.18],
  [252.071,1.722,.014,.012,-.11],[252.918,2.366,.015,.023,-.71],[252.487,1.496,.024,.011,.09]])
  knot(x,y,.005,w,h,k)
 knot(251.916,1.953,.022,.022,.018,.33)
 knot(251.92,1.987,.022,.012,.015,-.51)
 knot(253.366,3.121,.004,.019,.032,.071)
 for(const x of [252.035,252.802,252.866,253.689])for(const y of [2.78,2.841])
  post(p,x,y,.019,.006,.008,0x775e49).rotation.x=pi/2
 recordParcel(p,(outer+right)/2,-.054,right-outer,.147,false,2)
 seed=old
}
