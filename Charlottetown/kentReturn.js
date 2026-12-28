// Street View source: Recessed service door behind the benches (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0aK0Ir1yn50yAQcqXTFU_w&heading=133&pitch=-2&fov=25.5
// The higher return outside the double doors. The top belt lines up
// with the long wing. The depth under the two roof cowls is hidden.
{
 const brick=0x995f50,pale=0xd5c9b8,edge=0xc7bcad
 const p=group(292.739,1.2,285.367,pi-.019,euston)
 const width=2.862,depth=6.102
 box(p,width/2,5.622,-depth/2,width,13.644,depth,brick,'redBlock')
 box(p,width/2,12.401,-depth/2,width+.089,.09,depth+.089,0xb2aba0)
 // From the west, masonry continues behind the projecting corner.
 box(p,4.014,5.618,-3.192,2.344,13.636,6.001,0x90564c,'redBlock')
 function course(q,w,y,h){
  const n=Math.round(w/1.08)
  for(let i=0;i<n;i++)box(q,(i+.5)*w/n,y,.022,w/n-.012,h,.096,i%3?pale:edge,'cement')
 }
 const side=group(0,0,-depth,-pi*.5,p)
 for(let [y,h] of [[3.241,.424],[11.525,.399]]){
  course(p,width,y,h)
  course(side,depth,y,h)
 }
 // Dark flush leaf and soldier course just inside the projecting pier.
 const x=1.108
 box(p,x,.929,.029,1.083,2.13,.094,0x291e1c)
 box(p,x,.914,.081,.942,2.066,.024,0x54372f,'sheet')
 box(p,x,-.111,.109,1.061,.055,.206,edge,'cement')
 for(let j=-7;j<=7;j++)box(p,x+j*.079,2.124,.018,.074,.246,.045,j%4?0x8b5244:0x7a483f)
 for(let s of [-1,1])box(p,x+s*.485,.928,.102,.038,2.094,.04,0x48332e)
 box(p,x-.395,.804,.11,.059,.195,.028,iron)
 beam(p,[x-.398,.839,.139],[x-.289,.839,.139],.012,0xa39076)
 const u=3.06
 box(side,u,2.682,.117,.3,.27,.249,0x514b47)
 box(side,u,2.715,.227,.317,.296,.125,0x938980).rotation.x=-.221
 box(side,u,2.555,.173,.261,.049,.204,0xe7d6ad)
 luminaire(side,u,2.549,.299)
 for(let [x,z,r,top] of [[3.409,-2.943,.316,13.979],[3.142,-3.979,.247,13.871]]){
  post(p,x,12.913,z,r*.602,1.007,0x9b9692,'sheet')
  post(p,x,13.414,z,r*.816,.093,iron)
  for(let j=0;j<4;j++)post(p,x,13.448+j*.045,z,r*.745,.025,0x756f6b)
  post(p,x,top-.194,z,r,.287,0xaaa8a3,'sheet')
  post(p,x,top-.054,z,r*1.04,.051,0xccc6bf)
  post(p,x,top-.019,z,r*.899,.044,0xb1aba8)
 }
}
