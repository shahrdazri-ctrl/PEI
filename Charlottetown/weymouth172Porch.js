// Street View source: Yellow door and hydrangeas (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=AmgRchtqZ5VCTk6T0TWsxA&heading=55&pitch=-1&fov=40.8
// The navy uprights continue around both sides past the two narrow
// windows. The door and its three-pane transom share a yellow frame.
{
 const p=weymouth,save=seed
 seed=398625
 const q=group(-176.756,0,13.031,pi,p)
 const navy=0x29344f,blue=0x344361,cream=0xf4da91,light=0xe2dab4
 const edging=0xe2e5e4,graphite=0x25232a
 box(q,0,.499,-.977,3.016,1.02,1.982,0x92867b,'cement')
 box(q,0,2.161,-1.018,2.982,2.302,1.981,navy,'side')
 box(q,0,1.014,-.957,3.056,.101,2.135,navy)
 box(q,0,3.386,-.968,3.073,.19,2.056,blue)
 box(q,0,3.497,-.944,3.16,.069,2.135,0x192338)
 const window=(wall,x,y,w,h)=>{
  box(wall,x,y,.058,w,h,.067,edging)
  box(wall,x,y,.096,w-.081,h-.094,.018,0x29333e,'glass')
  box(wall,x,y+h*.251,.104,w-.092,h*.39,.021,0x435363,'glass')
  box(wall,x,y+.168,.128,w-.036,.031,.028,edging)
  box(wall,x,y+h*.289,.136,.023,h*.338,.021,edging)
  box(wall,x,y-h*.488,.107,w+.019,.066,.12,edging)
 }
 for(let s of [-1,1]){
  const side=group(1.494*s,0,-.971,s*pi*.5,q)
  window(q,s*1.022,2.536,.576,1.468)
  box(q,1.413*s,2.133,.058,.186,2.151,.143,blue)
  box(q,s*1.027,1.439,.041,.62,.663,.053,edging)
  for(let j=-2;j<=2;j++)box(q,s*1.027+j*.132,1.444,.094,.061,.673,.064,navy)
  box(q,s*1.026,1.743,.146,.617,.086,.143,0x1e2737)
  box(side,0,2.133,.026,1.902,2.131,.053,blue)
  for(let k=-1;k<=1;k++)window(side,k*.581,2.537,.522,1.422)
  box(side,0,1.429,.059,1.729,.663,.067,edging)
  for(let i=-7;i<=7;i++)box(side,i*.117,1.434,.101,.051,.706,.065,navy)
  box(side,0,1.749,.124,1.847,.069,.129,graphite)
 }
 box(q,0,2.163,.013,1.002,2.276,.081,0x242b39)
 box(q,0,2.052,.067,.863,1.984,.069,cream)
 box(q,0,1.464,.112,.727,.731,.036,0xcab377)
 box(q,0,1.449,.132,.688,.701,.024,cream)
 box(q,0,2.434,.108,.67,.981,.041,light)
 box(q,0,2.434,.137,.616,.913,.016,0x37322f,'glass')
 box(q,-.232,2.432,.149,.099,.902,.013,0x81786f)
 box(q,0,1.902,.146,.731,.039,.038,0xddc792)
 box(q,0,3.034,.086,.911,.077,.101,light)
 box(q,0,3.155,.042,.923,.211,.092,cream)
 for(let j=-1;j<=1;j++)box(q,j*.277,3.155,.094,.248,.159,.022,0x3a3836,'glass')
 for(let s of [-1,1])box(q,s*.453,2.142,.061,.041,2.166,.062,navy)
 post(q,.37,1.898,.153,.031,.093,0xa29c91).rotation.x=pi*.5
 box(q,.351,1.881,.193,.106,.036,.034,0x82796c)
 box(q,.599,2.068,.059,.061,.111,.03,0x131923)
 post(q,.599,2.078,.082,.017,.026,0xd6cfbf).rotation.x=pi*.5
 sign(q,-.614,2.556,.128,.163,.417,'rgba(0,0,0,0)',(g,t)=>{
  for(let i=0;i<3;i++)t('172'[i],.041+.035*i,.067+.139*i,.144,.081,'#ded5ae')
 })
 const stone=0x978d7f
 for(let j=0;j<4;j++){
  const z=.224+j*.336,top=.983-j*.194
  box(q,0,top*.5,z,1.376,top,.337,stone,'cement')
  box(q,0,top-.021,z+.003,1.392,.054,.355,0xa1998e,'cement')
  box(q,0,top-.06,z+.168,1.365,.013,.025,0x716862)
 }
 // Sloping rails with the small curled diamond in the wrought iron.
 for(let s of [-1,1]){
  const x=.697*s
  for(let j=0;j<=6;j++){
   let z=.138+j*.199
   const y=1.686-.532*z
   post(q,x,y-.381,z,j%6?.011:.022,.789,graphite)
  }
  beam(q,[x,1.656,.091],[x,.945,1.428],.023,graphite)
  beam(q,[x,.97,.086],[x,.279,1.41],.015,graphite)
  const coil=(j,k)=>{
   const r=.113-.0035*k,a=k*pi*.092
   return [x,.993+r*Math.sin(a),.733+j*(.108+r*Math.cos(a))]
  }
  for(let d of [-1,1])for(let j=0;j<24;j++)beam(q,coil(d,j),coil(d,j+1),.009,graphite)
 }
 recordParcel(q,0,-.988,2.981,1.937,false)
 recordParcel(q,0,.702,1.381,1.421,false)
 seed=save
}
