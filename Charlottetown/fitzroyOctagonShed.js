// Street View source: Lower roof beside the lawn (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ckr8acH97aWJq4Ox4kOiIw&heading=183&pitch=7&fov=35.57
// The low eave just clears the white downspout and a short railing.
// The head-on view shows a second downpipe looping around the gutter,
// tight to the right corner board with a slanted kick onto the lawn.
{
 const run=back-depth+.369,rise=2.602,length=Math.hypot(run,rise)
 const roof=group(0,6.031-rise*.5,-depth+.041-run*.5,0,q)
 roof.rotation.x=-Math.atan2(rise,run)
 box(roof,0,.027,0,half*2+.583,.116,length+.047,shingle,'roof')
 box(roof,0,-.071,0,half*2+.49,.071,length,zinc)
 for(let s of [-1,1]){
  box(roof,s*(half+.245),-.017,0,.121,.177,length+.087,frost)
  box(roof,s*(half+.303),.037,0,.039,.046,length+.086,lead)
  box(roof,s*(half+.157),-.104,0,.295,.061,length+.038,white)
 }
 box(q,0,3.457,-back-.161,2*half+.573,.145,.348,white)
 box(q,0,3.466,-back-.334,2*half+.604,.117,.107,frost)
 box(q,0,3.511,-back-.406,2*half+.579,.041,.101,zinc)
 function down(wall,path){
  for(let i=0;i+1<path.length;i++){
   const [x,y,z]=path[i],[u,v,w]=path[i+1]
   const mid=group((x+u)*.5,(y+v)*.5,(z+w)*.5,0,wall)
   const t=new T.Vector3(u-x,v-y,w-z)
   mid.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),t.clone().normalize())
   box(mid,0,0,0,.079,t.length()+.028,.086,frost)
   box(mid,-.042,0,.009,.011,t.length(),.047,zinc)
  }
 }
 down(q,[[4.211,6.254,.444],[4.211,6.024,.428],[4.285,5.818,.135],
  [4.288,.574,.107],[4.294,.537,.151],[4.421,.358,.732]])
 for(let y of [1.415,3.776,5.567])box(q,4.283,y,.079,.125,.034,.18,white)
 down(left,[[-back-.358,3.493,.044],[-back-.351,3.257,.044],
  [-back+.003,3.069,.109],[-back+.012,.839,.108],[-back-.908,.607,.403]])
 for(let y of [1.529,2.811])box(left,-back+.012,y,.109,.137,.036,.126,zinc)
 // Boards fade into the narrow gap behind the condenser wall.
 const deck=group(-half+.572,.892,-back-.061,0,q)
 const wood=0x85796a,top=0x9d9584
 box(deck,0,-.114,-1.108,1.743,.228,2.186,wood,'wood')
 for(let i=0;i<15;i++)box(deck,0,.013,-.091-i*.144,1.764,.052,.137,top,'wood')
 for(let z of [-.153,-2.112]){
  box(deck,-.782,.16,z,.103,1.512,.111,wood,'wood')
  box(deck,-.782,.939,z,.153,.056,.153,top,'wood')
 }
 for(let i=0;i<14;i++)box(deck,-.809,.456,-.292-i*.131,.056,.736,.052,wood,'wood')
 for(let h of [.128,.878])box(deck,-.802,h,-1.113,.101,.069,2.123,top,'wood')
}
