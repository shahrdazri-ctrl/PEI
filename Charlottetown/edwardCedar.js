// Street View source: Twin walls of 47 and 49 Edward (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=228&pitch=11&fov=82.7
// 47 and 49 Edward. Positive X on the long elevation runs from the
// corner at Kent to the flowering tree. Keep both floors level.
const cedarFront=group(450.609,2.56,227.887,pi/2-.005,euston)
const cedarSouth=group(-6.563,0,-3.444,-pi/2,cedarFront)
const cedarNorth=group(6.563,0,-3.444,pi/2,cedarFront)
const cedarEntry=group(-3.808,0,-7.773,-pi/2,cedarFront)
{
 const save=seed,p=cedarFront,trim=0xf3eada
 seed=472249
 box(p,0,-1.852,-3.444,13.111,2.271,6.871,0x908478,'cement')
 box(p,0,1.69,-3.444,13.124,4.894,6.888,0x48251d,'cedar')
 recordParcel(p,0,-3.444,13.126,6.888)
 // Each course has its own joint pattern and a projecting lower
 // edge. Leave narrow shadow joints over a dark cedar backing.
 function shingles(q,width,end){
  const base=-.688,h=.134,edge=width/2
  let i=0
  for(let y=base;y<end;y+=h){
   const half=end>5?Math.min(edge,(end-y)*.978):edge
   for(let a=-half;a<half;){
    const w=range(.083,.238),b=Math.min(a+w,half)
    if(b-a>.008){
     const z=range(.017,.023),t=Math.min(y+h-.005,end)
     face(q,[[a+.004,y,z],[b-.004,y,z],[b-.004,t,.006],[a+.004,t,.006]],
      pick([0xa55136,0xa45439,0x9f4d32,0xac593d,0xad5738,0xa35037,0x9e4f36]),'cement')
    }
    a=b
   }
   if(++i%4===0&&y<2.24){
    const u=range(-half+.22,half-.22)
    for(let j=0;j<3;j++)box(q,u+.024*j,y+.034,.023,.011,range(.011,.047),.003,0xc69972)
   }
  }
  for(let s of [-1,1])box(q,s*(edge-.061),1.583,.033,.132,4.731,.093,trim)
  box(q,0,-.75,.047,width+.019,.181,.095,trim)
  box(q,0,2.342,.044,width+.02,.111,.089,trim)
  box(q,0,2.414,.054,width+.04,.031,.12,0xe1d4bd)
 }
 shingles(p,13.126,4.079)
 for(let q of [cedarSouth,cedarNorth]){
  face(q,[[-3.444,4.121,0],[3.444,4.121,0],[0,7.519,0]],0x7d4634,'cedar')
  shingles(q,6.888,7.519)
 }
 // The low rear extension is seen through the tree from Kent. Its
 // return into the back yard is obscured beyond the lattice wall.
 box(cedarEntry,0,-1.77,-2.868,1.78,2.381,5.71,0x8a7e6e,'cement')
 box(cedarEntry,0,.461,-2.856,1.78,2.139,5.712,0xab593d,'cedar')
 face(cedarEntry,[[-.89,1.519,.006],[.89,1.519,.006],[.89,2.119,.006]],0xad5b3a,'cedar')
 box(cedarEntry,-.824,.501,.025,.118,2.106,.075,trim)
 recordParcel(cedarEntry,0,-2.856,1.78,5.712)
 seed=save
}
