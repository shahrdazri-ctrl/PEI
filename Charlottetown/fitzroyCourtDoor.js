// Street View source: Gable at 232 Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=137&pitch=4&fov=29.47
// A shallow white gable breaks the horizontal line of the nearer roof.
// At the threshold the half-round fanlight is divided into five lights.
{
 const entry=group(centre,1.802,.047,0,q)
 const w=1.076,h=2.281
 box(entry,0,h*.5,.009,w+.078,h+.053,.133,trim)
 box(entry,0,h*.5,.087,w-.064,h-.023,.074,0x9e9c92)
 box(entry,0,h*.5,.137,w-.153,h-.044,.052,white)
 box(entry,0,.022,.144,w+.061,.045,.331,0x8b8c85)
 for(let s of [-1,1]){
  box(entry,.526*s,1.112,.117,.103,2.267,.176,white)
  for(let [y,height] of [[.359,.427],[1.018,.761]]){
   const x=s*.201
   box(entry,x,y,.166,.318,height,.036,0xcccac0)
   box(entry,x,y,.187,.264,height-.044,.036,trim)
   box(entry,x,y,.199,.223,height-.103,.039,0xe0dfd5)
  }
 }
 const arch=group(0,1.723,.184,0,entry)
 const radius=.327
 const arc=(i,n,r,t)=>[r*Math.cos(pi*i/n),r*Math.sin(pi*i/n),t]
 for(let j=0;j<25;j++){
  const light=pick([0x586059,0x4d5654,0x5c605b])
  face(arch,[[0,0,0],arc(j,25,radius,.001),arc(j+1,25,radius,.001)],light,'glass')
  beam(arch,arc(j,25,radius+.021,.017),arc(j+1,25,radius+.021,.017),.036,0xd2d0c4)
  beam(arch,arc(j,25,radius+.014,.048),arc(j+1,25,radius+.014,.048),.025,white)
 }
 for(let j=1;j<5;j++)beam(arch,[0,0,.031],arc(j,5,radius,.032),.014,white)
 box(arch,0,-.014,.031,.742,.054,.067,trim)
 post(arch,0,.013,.048,.078,.052,white).rotation.x=pi/2
 for(let y of [1.039,1.184])post(entry,.369,y,.207,.036,.066,dark).rotation.x=pi*.5
 box(entry,.361,1.039,.259,.123,.029,.036,dark)
 const mailbox=group(.993,1.041,.093,0,entry)
 box(mailbox,0,0,0,.405,.269,.193,0x303337)
 box(mailbox,0,.124,.018,.443,.047,.246,0x3b3c3e).rotation.x=.187
 box(mailbox,0,.043,.097,.217,.032,.026,0x17191d)
 for(let s of [-1,1]){
  beam(mailbox,[s*.123,-.072,-.02],[s*.123,-.228,.126],.019,dark)
  beam(mailbox,[s*.123,-.228,.126],[s*.123,-.185,.164],.019,dark)
 }
 sign(entry,.981,1.47,-.029,.352,.148,'rgba(0,0,0,0)',(g,t)=>t('232',.176,.073,.142,.331,'#302e2b','bold'))
 const hood=group(centre,4.222,.118,0,q)
 const a=1.166,depth=1.159,rise=.744
 for(let s of [-1,1]){
  const f=group(s*a*.5,rise*.5,depth*.5,0,hood)
  f.rotation.z=-s*Math.atan2(rise,a)
  const w=Math.hypot(rise,a)
  box(f,0,.031,0,w+.105,.093,depth+.184,roof,'roof')
  box(f,0,-.055,0,w+.012,.098,depth+.117,alum)
  box(f,0,-.053,depth*.5+.09,w+.089,.136,.089,white)
  box(f,0,.064,depth*.5+.112,w+.129,.039,.066,dark)
  box(hood,s*a,-.087,depth*.5,.119,.112,depth+.174,trim)
  const x=s*.74
  box(hood,x,-.32,.016,.112,.686,.122,trim)
  box(hood,x,-.137,.554,.095,.113,1.147,white)
  const brace=group(x,-.381,.423,0,hood)
  brace.rotation.x=-.536
  box(brace,0,0,0,.083,.111,1.057,white)
  for(let j=1;j<4;j++)box(hood,x,-.436+j*.066,.131+j*.145,.073,.469-j*.094,.041,trim)
 }
 face(hood,[[-1.106,-.056,depth],[1.106,-.056,depth],[0,.676,depth]],0x686053,'side')
 box(hood,0,-.067,.577,2.28,.089,1.221,alum)
 box(hood,0,-.032,depth+.039,2.31,.106,.121,white)
 box(hood,0,.812,.586,.132,.046,1.378,edge)
 const lantern=group(.692,2.016,.306,0,entry)
 box(lantern,0,.083,-.181,.116,.211,.119,dark)
 beam(lantern,[0,.128,-.193],[0,.177,.019],.026,dark)
 box(lantern,0,-.011,0,.137,.182,.147,0xffddab,'lamp')
 for(let s of [-1,1]){
  box(lantern,0,s*.114,0,.191,.041,.197,dark)
  for(let f of [-1,1])post(lantern,s*.064,0,f*.064,.011,.222,dark)
 }
 post(lantern,0,.146,0,.091,.051,dark)
 post(lantern,0,-.163,0,.035,.085,dark)
 luminaire(lantern,0,0,.07)
 // Low concrete stoop and brown parcel to the left of the entrance.
 for(let [z,w,d,b,y] of [[.534,1.684,1.092,-.542,-.032],[1.217,1.603,.369,-.502,-.188]]){
  box(entry,0,(y+b)*.5,z,w,y-b,d,0x8b867f,'cement')
  box(entry,0,y-.019,z,w+.031,.06,d+.026,0xa29b90,'cement')
 }
 const parcel=group(-.608,.131,.622,-.159,entry)
 box(parcel,0,0,0,.414,.321,.326,0x926744)
 box(parcel,0,.164,0,.059,.006,.322,0xa1764b)
 box(parcel,0,.083,.166,.061,.165,.007,0x765536)
 box(parcel,.121,.059,.167,.098,.077,.011,0xe1cfad)
 recordParcel(entry,0,.496,1.578,1.041,false,2)
}
