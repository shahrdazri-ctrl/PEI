// Street View source: 440 Queen Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=3WXtWsEBu5w5o1m58rIfQA&heading=65&pitch=7&fov=99.32
// The close view from Queen resolves 440 on three separate digits,
// a nine-light front door and the wood grain of the short porch.
const gray=group(3.726,0,-4.56,pi/2,blueGable)
{
 const keep=seed
 seed=440343
 const q=gray,cream=0xe8e5d7,frame=0xcfc9b8
 function shakes(e,w,peak=false){
  const count=peak?47:29
  for(let j=0;j<count;j++){
   const y=.35+.146*j
   const half=w*.5-.044-Math.max(0,y+.144-4.634)*1.359
   if(half<.05)break
   for(let x=-half;x<half-.011;){
    const end=Math.min(half,x+range(.104,.281)),yi=y+range(-.009,.008)
    const z=.048+range(-.009,.012)
    const c=pick([0x899ba7,0x8297a5,0x8c9eab,0x8093a2,0x788c98,0x8d9ca9,0x879ba5])
    face(e,[[x,yi,z],[end-.004,yi,z],[end-.004,y+.151,.023],[x,y+.151,.023]],c,'wood')
    if(r()<.265){
     const cx=x+(end-x)*.53,u=Math.min(range(.013,.071),(end-x)*.46)
     face(e,[[cx-u,yi+.005,z+.002],[cx-.009,yi+.006,z+.002],[cx+u,yi+.052,z-.002],[cx,yi+.035,z-.002]],pick([0xad9d87,0xa2a5a1,0x655d56,0x747472]))
    }
    x=end
   }
   face(e,[[-half,y-.009,.021],[half,y-.009,.021],[half,y+.013,.044],[-half,y+.013,.044]],0x434748)
  }
 }
 shakes(q,9.12)
 const driveway=group(0,0,-9.129,pi,blueGable)
 shakes(driveway,7.45,true)
 shakes(blueGable,7.45,true)
 for(let s of [-1,1]){
  box(q,s*4.543,2.483,.063,.091,4.282,.079,cream)
  const x=s*2.477+.048
  const f=group(x,2.014,.079,0,q)
  const h=1.499,w=1.659
  box(f,0,0,0,w+.214,h+.179,.081,frame)
  box(f,0,0,.041,w+.108,h+.119,.047,cream)
  box(f,0,0,.076,w,h,.036,0x3d4244)
  for(let i of [-1,1])for(let k of [-1,1]){
   box(f,i*.412,k*.37,.102,.765,.701,.023,k>0?0x17222b:i===s?0x334048:0x293031,'glass')
  }
  box(f,0,0,.135,.099,h+.011,.059,cream)
  box(f,0,0,.133,w,.04,.048,cream)
  box(f,0,.841,.068,w+.267,.057,.118,cream)
  box(f,0,-.854,.066,w+.246,.061,.213,s===1?0x837763:0xeee8d5)
  for(let [y,h] of [[2.006,1.364],[4.716,1.412]])pane(driveway,s*1.478,y,.091,.713,h,1,cream)
  box(driveway,s*1.478,1.289,.11,.98,.088,.162,s===-1?0xb2a190:cream)
 }
 for(let x of [3.622,4.043]){
  post(q,x,.716,.133,.031,x>4?.634:.438,0x413330)
  post(q,x,x>4?1.026:.927,.132,.047,.027,iron)
  beam(q,[x,.512,.14],[x,.45,.064],.031,0x362d25)
 }
 // The number is in relief to the left of the mail slot and door.
 const doorFrame=group(.061,.631,.074,0,q)
 box(doorFrame,0,1.058,.026,.999,2.193,.118,cream)
 box(doorFrame,0,1.039,.102,.876,2.068,.061,0x9b9587)
 box(doorFrame,0,1.04,.14,.832,2.024,.061,0xd9d4c8)
 box(doorFrame,0,1.452,.185,.679,1.065,.037,0xb9ac82)
 for(let k=-1;k<=1;k++)for(let j=-1;j<=1;j++){
  box(doorFrame,k*.212,1.454+j*.329,.207,.188,.294,.029,0x182228,'glass')
 }
 for(let x of [-.196,.196]){
  box(doorFrame,x,.492,.172,.267,.579,.039,0xbebbae)
  box(doorFrame,x,.492,.193,.227,.526,.015,0xe3e0d6)
 }
 post(doorFrame,-.342,.897,.232,.041,.097,0x242424).rotation.x=pi*.5
 box(doorFrame,0,2.164,.104,1.059,.077,.19,cream)
 post(doorFrame,0,2.261,.103,.045,.08,0x393936).rotation.x=pi*.5
 box(q,-.612,2.551,.125,.08,.146,.107,cream)
 post(q,-.611,2.574,.18,.059,.083,0xeee9d8)
 for(let j=0;j<3;j++)decal(q,-.824+.144*j,2.284,.108,.125,.19,'440'[j],'rgba(0,0,0,0)','#eae8d8')
 box(q,-.615,1.682,.203,.394,.188,.126,0x672526)
 box(q,-.615,1.769,.229,.451,.047,.171,0x893335)
 box(q,-.615,1.727,.264,.338,.022,.018,0x441e1d)
 // Landing, two exposed treads, mat and slatted railings.
 const boards=[0x756b5c,0x655e52,0x807261,0x746a5e,0x766a57,0x887e6c]
 shade(q,.071,1.312,5.023,3.657)
 for(let j=0;j<27;j++)box(q,-1.615+j*.129,.285,1.321,.125,.558,.097,pick(boards),'wood')
 for(let j=0;j<11;j++)box(q,.062,.614,.089+.124*j,3.521,.077,.117,pick(boards),'wood')
 box(q,.062,.657,.804,1.019,.024,.576,0x443c37)
 for(let s of [-1,1]){
  box(q,s*1.641+.067,.28,.693,.102,.577,1.338,0x6e6558,'wood')
  for(let j=0;j<=6;j++)box(q,s*1.631+.069,1.145,.157+j*.185,.061,.944,.121,pick(boards),'wood')
  for(let j=0;j<6;j++)box(q,s*(.758+j*.169)+.069,1.144,1.264,.098,.932,.061,pick(boards),'wood')
  for(let x of [.732,1.628])box(q,s*x+.067,1.121,1.289,.111,1.123,.112,0x665c4b,'wood')
  for(let y of [.716,1.615]){
   box(q,s*1.183+.065,y,1.247,1.045,.079,.113,0x7d745f,'wood')
   box(q,s*1.625+.065,y,.703,.127,.061,1.279,0x6e695a,'wood')
  }
 }
 for(let j=0;j<2;j++){
  const depth=1.518+j*.304,h=.446-.212*j
  box(q,.06,h-.091,depth,1.323,.184,.249,0x685a4f,'wood')
  box(q,.06,h,depth,1.382,.041,.328,0x998675,'wood')
 }
 for(let j=0;j<9;j++)patch(q,.045+.031*Math.sin(j*.86),2.281+j*.475,.562,.461,j%3?0xb9a994:0xab9e91,'cement',.034)
 for(let [x,z,w,h,c] of [[2.015,1.237,.736,.779,0x546132],[2.666,.99,.624,.693,0x42562e],[2.065,1.723,.418,.386,0x637137],[3.672,.42,.317,.524,0x5a612c]]){
  plant(q,x,z,w,h,c)
 }
 gardenFringe(q,[1.163,1.632],[3.634,.822],.492,.289,246,[0x395e25,0x646734,0x60712c])
 const rock=part(street,new T.DodecahedronGeometry(1,0),210.184,.108,8.083,.791,.571,.602,0x81796e,'cement')
 rock.rotation.set(.165,-.693,.217)
 shade(street,210.184,8.083,2.274,1.611)
 recordParcel(street,210.184,8.083,1.312,.901,false,2)
 seed=keep
}
