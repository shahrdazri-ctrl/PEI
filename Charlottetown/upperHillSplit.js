function mapleFlag(q,l,d){
 return sign(q,0,0,0,l,d,'#e9eee4',g=>{
 g.fillStyle='#c53831'
 for(let a of [0,.753])g.fillRect(a*l,0,.249*l,d)
 g.beginPath()
 for(let [i,[u,y]] of [[0,1],[1,2.85],[2,2.17],[1.55,5.178],[2.673,4.194],[2.809,5.015],[4.12,4.709],[3.722,6.12],[4.292,6.349],[1.85,8.251],[2.058,9],[.204,8.715],[.231,10.094],[-.231,10.094],[-.204,8.715],[-2.058,9],[-1.85,8.251],[-4.292,6.349],[-3.722,6.12],[-4.12,4.709],[-2.809,5.015],[-2.673,4.194],[-1.55,5.178],[-2,2.17],[-1,2.85]].entries())g[i?'lineTo':'moveTo'](l*.5+u*.0813*d,y*.0885*d)
 g.closePath();g.fill()
})
}
// The west pair south of the community mailboxes. In each view the
// upper floor overhangs the base, but only the tan house has brick and a
// hood at the entrance. The second house has raised vertical red boards.
{
 const cladding=(h,x,w,depth,flag)=>{
  const q=group(x,0,flag?-8.971:-9.083,0,p),c=flag?0xceb496:0xe9e4db
  box(q,0,.141,-depth*.5,w,.247,depth,0x957f76,'cement')
  box(q,0,1.569,-depth*.5,w,2.782,depth,flag?0xb6765b:0x9d3a2d,flag?'brick':'wood')
  box(q,0,4.413,-depth*.5+.148,w+.029,2.991,depth+.517,c,'side')
  gable(group(-w*.5,0,-depth*.5+.148,-pi/2,q),depth+.515,w,h,1.205,c,flag?0x8b8077:0x927160)
  for(let u of [-1,1]){
   box(q,u*(w*.5),2.931,.008,.137,h,.155,c)
   box(q,u*(w*.5-.141),3.051,.23,.071,h-.188,.082,0xf2ebe1)
   beam(q,[u*(w*.5-.14),5.591,.264],[u*(w*.5-.14),h,.681],.049,white)
  }
  box(q,0,h,.659,w+.721,.198,.323,white)
  box(q,0,2.954,.235,w+.091,.093,.651,c)
  for(let j=0;j<9;j++){
   let y=3.006+j*.318
   box(q,0,y,.411,w+.063,.031,.044,flag?0xc6a98e:0xd6d0c4)
   box(q,0,y+.034,.419,w+.052,.042,.053,c)
  }
  if(!flag)for(let i=0;i<53;i++)box(q,(i-26)*.157,1.525,.024,.037,2.654,.042,0x8c3727)
  shade(q,0,-depth*.5,w*1.542,depth*1.601)
  shade(q,0,0,w*1.723,3.707)
  let frontX=flag?-1.291:-1.793
  for(let [u,y,z,b,t,n] of [[frontX,1.747,.089,flag?2.411:2.939,1.451,3],[frontX,4.953,.487,flag?1.753:1.029,.944,flag?3:1],[2.283,4.946,.487,flag?1.11:1.044,.943,flag?2:1]])pane(q,u,y,z,b,t,n)
  if(!flag)shutterPair(q,frontX,1.769,.143,2.945,1.462,0xe9e3d7)
  const entrance=flag?2.582:2.958
  entryGlass(q,entrance,.305,.076,white,0x908a7f)
  pane(q,entrance-.827,1.395,.095,.461,2.129)
  steps(q,entrance-.146,.157,.312,1.749,2,.303,null)
  lightFixture(q,entrance+.777,2.082,.089)
  let flank=group(-w*.5,0,-depth*.5,-pi*.5,q)
  for(let [x,y,w,h,n] of [[-3.155,1.643,.717,1.316,1],[-2.681,4.592,.867,.729,1],[1.813,1.738,1.104,.658,2],[3.762,1.738,.904,.664,2]])pane(flank,x,y,.047,w,h,n)
  let inner=group(w*.5,0,-depth*.5,pi*.5,q)
  if(!flag){
   for(let [a,y,t] of [[-.533,1.728,1.964],[-2.937,4.648,1.087],[3.561,1.68,1.023]])pane(inner,a,y,.046,t,1.187,t>1.94?2:1)
   heatPump(inner,-1.708,.697)
   chimney(q,3.719,5.302,-.285,3.975)
   box(q,3.648,2.819,-.114,.413,5.542,.511,0x914935,'redBlock')
   let wing=group(4.392,0,-5.641,pi*.5,q)
   box(wing,0,2.497,.557,1.394,.145,1.337,0xb2a39a)
   door(wing,0,.309,.024,0xdfd3c9)
   steps(wing,0,.084,.323,1.037,2,.287,null)
  }else{
   box(q,entrance-.082,2.712,.793,2.626,.109,1.481,white)
   let cap=group(entrance-.071,2.794,1.565,0,q)
   hip(cap,2.529,1.324,0,.517,0x665247)
   for(let k of [-1,1])box(q,entrance-.083+k*1.132,1.363,1.284,.079,2.732,.076,white)
   // Small Canadian flag on the diagonal wall bracket beside the door.
   beam(q,[2.653,4.136,.562],[2.762,5.595,1.413],.022,0xa39c85)
   let banner=group(2.802,4.808,1.252,.697,q)
   banner.rotation.z=.154
   let l=1.187,d=.689
   mapleFlag(banner,l,d)
   redGardenSeat(q,-.012,1.086,-.072,0x5d514a)
   redGardenSeat(q,-1.686,1.122,.146,0x403f35)
   planter(q,.807,.818,.682,.659,0x736251)
   for(let [u,b,r] of [[-3.731,1.317,1.274],[-2.97,1.711,.993],[-.164,1.315,.541],[.817,1.621,.86]])plant(q,u,b,r,r*1.411,pick([0x963325,0xb33228,0x8d2430]))
   gardenFringe(q,[-4.151,2.293],[.838,2.428],.706,.396,474,[0x70812d,0x78512e,0x8d3626])
   floweringBorder(q,[[-2.419,1.731],[-1.349,1.936],[-.211,1.611]],.635,.354,0x476026,[0xa93e33,0xbf4b48,0xe0d0b9])
  }
 }
 cladding(5.934,-81.419,8.671,11.861,true)
 cladding(5.957,-98.774,8.563,11.932,false)
 apronLot(p,-76.631,-72.897,-23.311,-1.911,0x9a8474,'road')
 apronLot(p,-94.421,-89.662,-27.744,-1.612,0xaa8c7b,'road')
 apronLot(p,-109.539,-105.879,-22.184,-1.284,0xab9681,'lot')
 park(p,-91.935,-13.742,.053,0x20212e,0)
 park(p,-107.654,-6.638,pi+.121,0xbfbfbe,3)
 gardenPickets(p,-73.628,-24.854,-73.628,-8.151,1.051,0x6d8963,.12)
 privacyPanels(p,-86.168,-23.423,-pi*.5,12.183,1.603,0x91816d)
 gardenPickets(p,-106.547,-10.377,-102.927,-10.377,1.101,0xb5a895,.261)
 for(let x=-101.617;x<-98.228;x+=.683)plant(p,x,-8.204,.503,range(.401,.798),0x7c922e)
 for(let x=-95.818;x<-94.541;x+=.582)plant(p,x,-8.029,.547,.533,0x78903a)
 for(let [u,t] of [[-89.415,-3.397],[-88.845,-5.125],[-87.962,-7.427],[-87.419,-8.672]])gardenFringe(p,[u-.27,t],[u+.247,t],.456,.447,63,[0x6b7f2c,0x52642a])
 grove(p,[[-70.792,-7.42,10.807,3.44,0x526123],[-71.051,-14.274,12.6,4.743,0x476228],[-87.762,-12.651,4.103,1.012,0x4a6227],[-105.27,-15.974,8.967,2.794,0x3e5b2c]])
 container(p,-70.046,-8.339,0x314e39)
 container(p,-71.159,-8.546,iron)
}
