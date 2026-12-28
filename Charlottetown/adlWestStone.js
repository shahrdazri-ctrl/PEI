// Street View source: Dark stone above the pickup (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fQMRDG7NWEECwX0u1mfrZg&heading=38&pitch=6&fov=78.4
// Dark split-face courses on the lower Weymouth wall. The measured ends
// of the white coping are almost parallel to the street.
{
 const old=seed
 seed=78143
 const p=group(168.414,0,78.04,-pi/2-.0043,euston)
 const w=14.065
 box(p,w/2,3.074,-4.814,w,6.424,9.492,0x514f53,'cement')
 box(p,w/2,3.566,-.087,w,5.617,.104,0x37363d,'cement')
 const rock=[0x69686c,0x42434a,0x60595b,0x606370,0x57565f,0x3b414a,0x72665f,0x686870,0x5a5c61]
 for(let j=0;j<58;j++){
  let x=0
  while(x<w-.008){
   const width=Math.min(w-x,range(.171,.447)),n=width>.241&&r()<.286?2:1
   for(let k=0;k<n;k++){
    const y=.788+(j+(k+.5)/n)*.096,d=range(.049,.095)
    const piece=box(p,x+width/2,y,d*.5-.041,width-.005,.096/n-.005,d,pick(rock),'cement')
    piece.rotation.z=range(-.014,.014)
    if(r()<.286){
     const a=x+.042,b=x+width*.754,t=y+.026/n
     face(p,[[a,t,d-.04],[b,t-.009,d-.039],[b+.021,y-.016/n,d-.038],[a-.029,y,d-.04]],pick(rock),'cement')
    }
   }
   x+=width
  }
 }
 box(p,w/2,6.431,-.031,w+.028,.168,.228,0xdbe0e6)
 box(p,w/2,6.517,-.041,w+.071,.043,.266,0xebeeef)
 box(p,w/2,6.334,-4.832,w,.166,9.493,0x8c9097,'roof')
 box(p,6.259,5.846,.075,.337,.242,.117,0x313139)
 for(let x of [6.099,6.421])box(p,x,5.845,.142,.031,.224,.04,0x9499a1)
 box(p,11.648,6.852,-1.199,.632,.935,.752,0x888c94)
 for(let i=0;i<6;i++)box(p,11.65,6.769+i*.069,-.816,.457,.029,.036,0x4c505c)
 // The projecting dock seal is visible looking back from the car park.
 const end=group(0,0,0,-pi/2,p)
 box(end,-4.782,3.486,-.058,9.575,5.914,.163,0xe4e9eb,'paintedBrick')
 box(end,-4.77,6.472,-.093,9.611,.134,.212,0xc5ccd2)
 const door=group(-4.248,0,.05,0,end)
 box(door,0,3.086,.083,3.051,3.173,.161,0xb3b4b9)
 for(let x of [-1.3,1.3]){
  box(door,x,3.124,.216,.414,2.954,.409,0x282733)
  for(let i=0;i<12;i++)box(door,x,1.824+i*.228,.427,.419,.029,.044,0x41404a)
  box(door,x,1.408,.19,.331,.619,.216,0x2b2b35)
 }
 box(door,0,4.523,.259,3.076,.702,.493,0x282833)
 box(door,0,4.525,.513,.281,.122,.032,0x79848f)
 for(let i=0;i<6;i++)box(door,0,2.056+i*.354,.176,2.182,.347,.035,0xdadade,'sheet')
 for(let x of [-6.344,-1.211]){
  box(end,x,5.714,.123,.324,.187,.201,0x4f4c54)
  box(end,x,5.681,.238,.254,.104,.043,0xd5d4b8)
 }
 seed=old
}
