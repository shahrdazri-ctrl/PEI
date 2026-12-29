// Street View source: Kent Street west of Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=3_cyaoqMgAShxLQL4KfwDA&heading=227&pitch=0&fov=100
// The travel lane and angled parking share one pavement. Keep the route
// centred on the through lanes as the curb flares out to the south.
const kentWestCuts=[[180.5,240.06,252.35],[204,240.35,252.69],[223.8,240.42,252.95],
 [242,240.61,253.26],[266,240.79,253.57],[281.6,240.94,253.88],
 [294.76,241.11,253.99],[296.72,241.19,252.81],kentCuts[0]]
{
 const p=euston,save=seed
 seed=227137
 const south=x=>256.46+(x-180.5)*.0097
 const sections=kentWestCuts.map(([x,l,z])=>[x,l,x<=294.76?south(x):z])
 const road=curvingRoad(p,sections,0xa29995,.036,[false,false],[[],[]],14)
 const drives=[[182.275,186.423],[219.28,223.48],[241.18,246.32],[278.99,284.58]]
 road.walk(0,180.5,297.4,1.321,drives)
 road.walk(1,180.5,294.76,1.472,[[265,269],[202,205]])
 road.walk(1,294.76,297.4,.161)
 // West approach of the former Cumberland crossing. The sidewalk
 // carries on behind the triangular grass island and utility vault.
 for(let j=0;j<6;j++)patch(p,295.53+j*1.552,258.287,1.539,1.411,0xd7cabc,'cement',.101)
 for(let x=185.54;x<295;x+=8.97){
  const z=246.32+(x-180.5)*.0117
  patch(p,x,z,3.011,.102,0xd9d0bf,'mark',.046)
 }
 // The apron crosses the sidewalk. Keep the paved surface continuous
 // underneath each dropped panel so both wheel tracks can cross it.
 function drive(rows,tone){
  for(let j=1;j<rows.length;j++){
   const [a,b,z]=rows[j-1],[c,d,t]=rows[j],n=Math.ceil((z-t)/.55)
   const at=(l,r,k)=>[l+(r-l)*k/n,.04,z+(t-z)*k/n]
   for(let i=0;i<n;i++)face(p,[at(a,c,i),at(b,d,i),at(b,d,i+1),at(a,c,i+1)],tone,'lot')
  }
 }
 drive([[278.99,284.58,241.1],[279.04,284.49,239.53],[279.83,283.74,236.71],[279.93,283.54,230.3]],0xc5b6ae)
 drive([[241.18,246.32,240.76],[241.29,246.19,239.25],[241.93,245.64,237.17],[242.08,245.56,230.6],[241.6,244.74,222.32]],0xe2d1c1)
 drive([[219.28,223.48,240.56],[219.37,223.39,239.01],[219.63,222.94,235.62],[219.62,222.85,230.5],[219.82,222.86,224.22]],0xc1b2aa)
 for(let [x,z] of [[290.95,251.61],[247.47,243.38],[243.61,242.93]]){
  post(p,x,.044,z,.415,.011,0x6d625a)
  post(p,x,.052,z,.375,.009,0x554e4b)
  for(let i=-6;i<=6;i++)box(p,x+i*.051,.06,z,.022,.006,2*Math.sqrt(.117-(i*.051)**2),0x726b66)
 }
 const inlet=group(238.98,.041,254.71,0,p)
 face(inlet,[[-.86,0,-.76],[-2.01,0,2.287],[1.37,0,2.287],[2.03,0,-.76]],0xbfb0a4,'cement')
 box(inlet,0,.005,0,.869,.01,.891,0x393635)
 for(let i=-6;i<=6;i++)box(inlet,i*.067,.016,0,.036,.011,.857,0x786b5f)
 for(let i=-2;i<=2;i++)box(inlet,0,.022,i*.196,.855,.013,.024,0x786b5f)
 seed=save
}
