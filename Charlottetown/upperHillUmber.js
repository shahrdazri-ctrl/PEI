// Street View source: Scalloped gable (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=QLgxvPZ8wqJh7Fh3cHA1TQ&heading=226&pitch=9&fov=100
// Warm grey shake front, pencil trim and scalloped rake boards. The
// stairs drop to the left behind the rail.
{
 const q=group(-257.277,0,.247,0,p)
 const shale=0x887865,tea=0xc29c70,flax=0xf1e7d5,gray=0x5f514b,rail=0x958773
 const w=6.317,d=12.586
 box(q,0,.347,-d/2,w,.686,d,0x847b70,'cement')
 box(q,0,3.327,-d/2,w,5.324,d,shale,'cedar')
 gable(q,w,d,5.936,3.715,shale,gray)
 for(let i of [-1,1]){
  let a=group(1.576*i,7.739,.269,0,q)
  a.rotation.z=-i*.865
  box(a,0,.031,0,4.987,.165,.174,flax)
  for(let j=0;j<23;j++)post(a,j*.209-2.286,-.044,-.008,.086,.097,tea).rotation.x=pi*.5
 }
 pane(q,0,8.014,.084,.726,.773,2,tea)
 for(let k of [-1,1])beam(q,[0,8.581,.186],[k*.503,8.204,.186],.06,tea)
 for(let [u,y] of [[-1.907,5.517],[.001,5.5],[1.897,5.51],[-1.907,2.694],[.006,2.67]]){
  const h=y<4?1.84:1.618
  pane(q,u,y,.056,.873,h)
  for(let i of [-1,1]){
   box(q,u+i*.514,y,.146,.074,h+.237,.105,tea)
   box(q,u,y+(h*.5+.078)*i,.149,1.093,.101,.126,tea)
  }
  if(y>4)box(q,u,5.986,.17,.041,.683,.045,flax)
 }
 const side=group(-3.157,0,-d/2,-pi*.5,q)
 for(let x of [-3.87,1.578])pane(side,x,2.464,.049,.82,1.55,1,tea)
 meterRail(group(3.167,0,-1.306,pi*.5,q),.051,1.433,2,5.77)
 post(q,3.214,4.753,-1.392,.036,2.211,0x736e65)
 chimneypot(q,-2.246,7.269,-9.154,.478,1.619,0x925845)
 door(q,1.91,1.039,.094,flax,true)
 pane(q,1.902,3.467,.082,.813,.465,1,tea)
 for(let i of [-1,1])box(q,1.906+.537*i,2.401,.137,.114,2.764,.158,tea)
 lightFixture(q,1.161,3.079,.121)
 box(q,1.124,2.765,.104,.36,.204,.117,flax)
 sign(q,1.124,2.765,.171,.328,.186,'#ece1d2',(g,t)=>t('29',.164,.093,.15,.281,'#322e2c'))
 box(q,.959,.518,.693,2.983,.984,1.413,rail,'wood')
 for(let j=0;j<23;j++)box(q,-.473+j*.132,.514,1.409,.036,.961,.039,0x7c715e)
 apartmentRail(q,.959,1.013,1.377,2.953,0,rail)
 apartmentRail(q,2.448,1.013,.692,1.394,pi*.5,rail)
 steps(group(-.534,0,.784,-pi*.5,q),0,0,1.021,1.201,6,.257,rail,rail)
 gardenFringe(q,[-3.033,1.762],[2.381,1.818],.358,.472,343,[0x758339,0x688339,0x45632b])
 plant(q,-2.474,1.691,.624,.53,0x557836)
 floweringBorder(q,[[-2.937,1.563],[-1.977,1.636]],.269,.497,0x50662f,[0xc94d50,0xd26762,0xedada4])
 box(q,1.383,2.791,.31,.09,.49,.088,iron)
 apronLot(p,-265.485,-260.789,-18.883,3.056,0xc5bfad,'cement')
 grove(p,[[-266.833,-2.691,9.158,4.068,0x50702f],[-263.811,-22.755,9.022,3.454,0x788335]])
 plant(p,-266.614,-.84,1.912,2.318,0x536329)
 plant(p,-267.978,-2.329,3.03,6.21,0x557433)
 plant(p,-267.461,-.084,1.725,2.832,0x678239)
 permitSign(p,-269.527,1.286)
 for(let x of [-270.782,-270.137,-268.883,-268.17])container(p,x,1.089,x<-270.2||x===-268.883?0x30482a:0x282c34)
}
