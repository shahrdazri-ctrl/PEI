// Street View source: Paired storm doors at 317 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=298&pitch=-2&fov=39.84
// Two glazed storm doors share a landing and a single centre handrail.
{
 const p=group(0,1.2,233.694,0,euston),trim=0xf7f3e9
 for(let x of [401.546,403.924]){
  const q=group(x,0,0,0,p),s=x<402?1:-1
  box(q,0,.559,.047,1.021,2.145,.102,trim)
  box(q,0,1.621,.073,1.103,.076,.154,trim)
  box(q,0,.554,.099,.813,2.038,.048,0xe2dfd5)
  for(let y of [.347,1.124]){
   box(q,0,y,.132,.656,.703,.037,y>1?0x383737:0x47433d)
   if(y>1){
    for(let u of [-.165,.165])box(q,u,y,.159,.018,.668,.019,0x514b40)
    box(q,0,1.279,.156,.654,.024,.024,0x655f53)
    box(q,0,1.001,.164,.081,.083,.019,0xf0eee5)
    box(q,0,1.007,.178,.042,.041,.013,0x3f5f97)
   }
   part(q,plane,0,y,.189,.652,.696,1,0x43464a,'displayGlass')
  }
  post(q,s*.36,.489,.183,.017,.197,0x68655e)
  box(q,0,-.513,.104,.971,.056,.226,0xa29684)
  if(s<0){
   decal(q,0,1.652,.16,.172,.102,'317','#292823','#eeeae6')
   box(q,0,.89,.195,.268,.06,.018,0xbfaa82)
  }
  const u=s===1?-.074:.475,h=s===1?1.815:1.521
  box(q,u,h,.103,.104,.154,.183,0x4c4c46)
  box(q,u,h+.067,.181,.153,.085,.162,trim)
 }
 for(let [z,w,d,y] of [[.393,3.532,.714,-.611],[.931,3.564,.362,-.858]]){
  box(p,402.746,(y-1.187)/2,z,w,y+1.187,d,0xcfcac0,'wood')
  box(p,402.746,y-.039,z+d/2,w+.045,.025,.021,0x7e786e)
  for(let k=-1;k<=1;k++)box(p,402.746,y,z+d*k/3,w+.057,.044,d/3-.008,0xd8d2c8,'wood')
 }
 for(let x of [401.548,403.932])box(p,x,-.551,.181,.967,.102,.308,0xe8e3df)
 for(let i=0;i<=7;i++){
  const z=.109+i*.117,y=.199-i*.027
  post(p,402.704,(y-.836)/2,z,i===0||i===7?.017:.009,y+.836,iron)
 }
 beam(p,[402.704,.199,.103],[402.704,.012,.946],.021,iron)
 beam(p,[402.704,-.506,.103],[402.704,-.693,.946],.015,iron)
 beam(p,[402.704,.199,.103],[403.397,.199,.103],.017,iron)
 recordParcel(p,402.704,.466,.051,.941,false,2)
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:400.973,x2:404.529,z1:0,z2:1.111,
  sample:(x,z)=>[z>.75?.241:z<.331&&Math.min(Math.abs(x-401.55),Math.abs(x-403.93))<.48?.611:.441]})
 // A-frame on the grass, red flowers and the worn path through the turf.
 const q=euston,save=seed
 seed=3174
 for(let x of [406.938,408.019]){
  for(let s of [-1,1])beam(q,[x,.688,234.859],[x,.037,234.859+s*.331],.019,iron)
 }
 beam(q,[406.938,.688,234.859],[408.019,.688,234.859],.027,iron)
 for(let i=0;i<4;i++)for(let s of [-1,1])beam(q,[406.98+i*.331,.677,234.859],[406.98+i*.331,.372,234.859+s*.119],.009,iron)
 recordParcel(q,407.471,234.859,1.098,.628,false,2)
 for(let i=0;i<9;i++){
  const z=235.044+i*.52
  patch(q,402.748+i*.042,z,range(.483,.709),range(.368,.491),0xb19b7c,'cement',.019)
 }
 for(let i=0;i<117;i++){
  const x=range(404.555,408.712),z=range(233.867,234.418)
  plant(q,x,z,.213,range(.104,.278),pick([0x64752d,0xe1d5aa,0xfcf1dc,0xc33126]))
 }
 for(let j=0;j<13;j++)plant(q,405.245+range(-.377,.377),234.17+range(-.171,.27),.472,range(.409,.811),pick([0x734739,0x705728,0x6d7524]))
 seed=save
}
