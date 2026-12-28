// Street View source: Cracked drive beside 52 Edward (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9Ga8TDqias9vLdGWU1DJ_Q&heading=76&pitch=-6&fov=63.61
// The cracked lane meets the sidewalk north of 50. Past the second
// step it pinches against the landing, then fades into grass.
{
 const p=euston,save=seed
 seed=520207
 const edges=[[467.206,205.596,208.812],[470.953,205.578,208.507],
  [473.465,205.647,208.612],[476.17,205.863,208.783],
  [477.674,206.265,208.871],[479.493,206.289,208.738],[481.238,206.373,208.775]]
 const top=x=>.062+.033*softstep(468,467.202,x)
 for(let i=1;i<edges.length;i++){
  const [x,z,v]=edges[i-1],[X,Z,V]=edges[i]
  const n=Math.ceil((X-x)/.222)
  function pt(j,k){
   const s=j/n,t=k/14,a=x+(X-x)*s
   const b=z+s*(Z-z),c=v+s*(V-v)
   return [a+softstep(480,481.239,a)*(.32*Math.cos(k*.773)-.099*k/14),
    top(a),b+t*(c-b)+.031*Math.sin(8.43*a+1.342*k)]
  }
  for(let j=0;j<n;j++)for(let k=0;k<14;k++)
   face(p,[pt(j,k),pt(j+1,k),pt(j+1,k+1),pt(j,k+1)],0xb9b7b4,'lot')
 }
 function scar(x,z,u,v,w,n){
  let a=x,b=z
  for(let j=1;j<=n;j++){
   const t=j/n,X=x+t*(u-x)+range(-.027,.027),Z=z+t*(v-z)+range(-.043,.043)
   const angle=Math.atan2(Z-b,X-a),dx=w*Math.sin(angle),dz=w*Math.cos(angle)
   face(p,[[a-dx,top(a)+.007,b+dz],[X-dx,top(X)+.007,Z+dz],
    [X+dx,top(X)+.007,Z-dz],[a+dx,top(a)+.007,b-dz]],pick([0x625b51,0x4e4b41,0x353331]))
   a=X;b=Z
  }
 }
 scar(469.801,206.377,476.463,206.966,.014,54)
 scar(473.721,206.746,474.863,205.882,.012,11)
 scar(471.182,205.698,471.661,208.391,.009,24)
 scar(474.738,207.724,478.55,207.63,.01,31)
 const patch=[]
 for(let i=0;i<21;i++){
  const a=i*tau/21
  patch.push([479.03+range(.591,.752)*Math.sin(a),.068,208.042+range(.32,.45)*Math.cos(a)])
 }
 face(p,patch,0x605a55,'lot')
 gardenFringe(p,[469.984,206.404],[471.681,206.493],.039,.085,64,[0x6b6034,0x516031])
 gardenFringe(p,[479.357,208.859],[481.736,208.85],.174,.225,147,[0x495d25,0x616435])
 gardenFringe(p,[481.113,206.394],[481.413,208.512],.318,.144,202,[0x5b702b,0x5b5c26])
 walkLot(p,467.1,482.29,205.401,209.249)
 seed=save
}
// The near end of the board fence is visible from the opposite curb.
// Its continuation disappears behind the wall at 50.
{
 const p=euston,save=seed
 seed=480209
 for(let i=0;i<29;i++)
  box(p,480.459+.127*i,.573,208.806,.124,1.139,.039,pick([0xc59867,0xba946a,0xd2a775]),'wood')
 for(let x of [480.425,482.219,484.056])
  box(p,x,.579,208.833,.086,1.172,.092,0x987954,'wood')
 for(let y of [.206,.937])box(p,482.242,y,208.841,3.681,.075,.049,0x866748,'wood')
 recordParcel(p,482.242,208.806,3.682,.084,false,2)
 seed=save
}
