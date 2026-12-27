// Street View source: Twin black doors (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=CvmjTYVSEtkPcriR9Y7g7g&heading=35&pitch=7&fov=99.54
// Two black doors, two mailboxes and a log bench below the steep gable.
// The side facing the long driveway has another low entrance and window.
{
 const p=hillsborough,q=group(-55.186,0,14.017,pi,p)
 const blue=0x6d7783,edge=0xecebe4,black=0x202125,oak=0xb58054,slate=0x414349
 const w=8.031,d=13.784,h=5.873,save=seed
 seed=693553
 house(q,w,d,h,4.973,blue,false,0xa6a5a0,.279,'tin')
 for(let [x,y,b,t] of [[-2.096,5.057,.825,1.561],[2.034,5.082,.857,1.556],[-.075,8.011,.694,1.413]]){
  pane(q,x,y,.058,b,t,1,edge)
  for(let k of [-1,1])box(q,x+k*(b*.5+.062),y,.114,.101,t+.169,.088,edge)
  if(x<0){
   box(q,x,y,.186,.022,t-.054,.021,edge)
   for(let j of [-1,1])box(q,x,y+j*t*.243,.187,b,.028,.023,edge)
  }else drape(q,x,y,b,t,.116,0xb8aca1,.384)
 }
 box(q,.021,9.596,.11,.372,.506,.084,edge)
 for(let j=0;j<5;j++)box(q,.021,9.429+j*.077,.167,.282,.035,.028,0x606365)
 const right=group(4.018,0,-d*.5,pi*.5,q)
 door(right,-1.22,.311,.053,0x2e2824)
 steps(right,-1.227,.069,.277,1.043,2,.211,null,0x8b7863)
 pane(right,-3.388,5.079,.09,.846,1.342)
 pane(right,-4.794,1.998,.091,.897,1.518)
 drain(right,6.752,5.913)
 drain(right,-6.763,5.939)
 const annex=group(-.161,0,-13.614,pi,q)
 house(annex,7.292,3.167,3.643,.778,blue,true,0x908679,.33)
 pane(group(-3.653,0,-1.686,-pi*.5,annex),-.037,1.92,.081,1.074,1.367)
 const foyer=group(-.055,0,1.762,0,q)
 walls(foyer,8.102,1.876,3.047,blue,.312)
 porchRoof(q,-.023,3.102,8.689,2.014,1.034,slate)
 box(foyer,.041,.279,.103,8.163,.153,.188,edge)
 for(let [x,y] of [[-1.874,1.872],[2.379,1.866]]){
  pane(foyer,x,y,.08,.862,1.222,1,edge)
  for(let j of [-1,1]){
   box(foyer,x+.143*j,y,.204,.019,1.203,.023,edge)
   box(foyer,x,y+.309*j,.206,.819,.026,.028,edge)
  }
 }
 for(let [x,number] of [[-3.571,'220'],[.812,'216']]){
  const a=group(x,.301,.118,0,foyer)
  box(a,0,1.157,0,1.111,2.296,.132,edge)
  box(a,0,1.138,.104,.983,2.219,.093,black)
  box(a,0,1.391,.167,.714,1.161,.064,0x505961,'glass')
  for(let k=-1;k<=1;k++){
   box(a,.242*k,1.393,.219,.018,1.134,.016,edge)
   box(a,0,1.392+.29*k,.218,.732,.021,.019,edge)
  }
  for(let s of [-1,1]){
   box(a,s*.367,1.389,.219,.039,1.186,.033,edge)
   box(a,0,1.389+s*.583,.213,.753,.034,.036,edge)
   box(a,s*.196,.426,.162,.334,.557,.028,0x28252b)
  }
  post(a,-.428,.963,.184,.038,.107,0x967246).rotation.x=pi*.5
  box(a,.819,1.078,.047,.369,.234,.244,black)
  box(a,.819,1.168,.139,.411,.063,.191,0x353439)
  decal(a,.834,1.621,.029,.327,.226,number,'rgba(0,0,0,0)','#19191a')
  if(x>0)decal(a,-.852,1.621,.029,.327,.226,'218','rgba(0,0,0,0)','#19191a')
  lightFixture(a,.811,2.114,.096)
  box(a,0,-.179,.133,1.206,.224,.382,0x9a8675,'cement')
  for(let j=0;j<4;j++)patch(a,0,.689+.912*j,.954,.817,0xa48b72,'cement',-.268)
 }
 // Timber bench with cylindrical feet, a slab seat and a pale backrest.
 const seat=group(-1.938,0,.657,-.019,foyer)
 for(let s of [-1,1]){
  const x=.481*s
  post(seat,x,.247,.014,.179,.667,oak,'barkpole').rotation.x=pi*.5
  post(seat,x,.243,.359,.168,.026,0xcf9a6a,'wood').rotation.x=pi*.5
  const leg=box(seat,x,.659,-.183,.133,.966,.121,oak,'wood')
  leg.rotation.x=-.182
 }
 for(let i=0;i<4;i++)box(seat,0,.471,.294-i*.145,1.532,.093,.137,0xb7804d,'wood')
 for(let i=0;i<3;i++)box(seat,0,.734+i*.161,-.266-i*.036,1.349,.151,.078,0xd5b48e,'wood').rotation.x=-.182
 shade(seat,0,0,2.383,1.187)
 // Folded discarded boxes beside the bags at the parking sign.
 const boxes=group(3.123,.019,2.712,-.277,foyer)
 for(let j=0;j<4;j++){
  const a=group(.14*j,.249+j*.158,.021*j,.19*j,boxes)
  a.rotation.z=-.133-j*.123
  for(let s of [-1,1]){
   box(a,.242*s,0,.009,.028,.334,.52,0x926342,'wood')
   box(a,0,0,.258*s,.498,.337,.024,0xaa7959)
   const flap=box(a,.308*s,.241,0,.019,.211,.512,0xb78561)
   flap.rotation.z=-s*.836
  }
 }
 const wrap=new T.IcosahedronGeometry(1,0)
 for(let j=0;j<9;j++){
  const x=range(3.543,4.276),z=range(2.627,3.474),b=range(.16,.261)
  part(foyer,wrap,x,b*.66,z,b*1.411,b,b*1.209,pick([0x589dca,0x247acd,0x6dafd8,0x428dc6]))
  part(foyer,wrap,x,b*1.568,z,.074,.066,.062,0x84b3d2)
 }
 permitSign(foyer,4.299,3.681,.053)
 apronLot(p,-64.043,-59.394,7.744,35.062,0xaa8f79,'lot',.0194)
 gardenFringe(p,[-59.255,8.462],[-59.387,24.181],.301,.159,290,[0x80833c,0x799048,0x4e6127])
 park(p,-53.034,5.286,pi*.5+.017,0x15171b,1)
 serviceLine(p,[-47.412,7.247,-5.746],[-51.12,5.059,14.221],.368)
 shade(q,0,-3.985,14.635,19.485)
 seed=save
}
