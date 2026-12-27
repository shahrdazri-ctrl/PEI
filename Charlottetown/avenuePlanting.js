// Street View source: Poplars beside the terrace (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lU8nTH6m94EJmGo1GQTfwQ&heading=167&pitch=0&fov=100
// Narrow poplars and sunflower bed at the end of the cream terrace
for(let i=0;i<4;i++){
 const x=-3.957-i*3.389,s=109.316-i*.684,h=15.636-i*.754
 tree(x,s,h,2.542,0x384925)
 for(let j=1;j<12;j++){
  let w=.976+.618*Math.sin(pi*j/12),y=1.193+h*j/13.5
  rosette(x,y,-s,w,1.863,w,pick([0x51632b,0x46512c,0x314322]),17,2)
 }
}
tree(-12.093,113.89,10.924,3.611,0x465421)
tree(-16.847,6.323,10.862,4.268,0x3b4d23,24,1.32)
tree(-13.649,12.314,10.318,4.226,0x2e4020,24,1.26,.14)
{
 const save=seed
 seed=5643987
 for(let j=0;j<124;j++){
  const s=range(-.799,12),x=-11.668-.123*s+range(-.864,.899),h=range(.124,.342)
  rosette(x,h*.357,-s,h*.71,h*.85,h*.78,pick([0x62762e,0x435a2a,0x748035,0x62713b]),6,1)
 }
 for(const [x,s] of [[-15.423,.187],[-14.327,-.042],[-19.423,.017],[-21.778,1.394],[-22.109,.767]]){
  rosette(x,.21,-s,.443,.438,.526,0x889442,14,2)
  for(let d=0;d<5;d++)beam(root,[x,.02,-s],[x+range(-.31,.333),range(.44,.968),-s+range(-.38,.398)],.009,0x80704b)
 }
 seed=save
}
for(let k=0;k<13;k++){
 let s=94.783+.348*k,x=range(-3.613,-2.652),h=range(1.181,2.172)
 beam(root,[x,.017,-s],[x+.173,h,-s+.023],.021,0x4e6822)
 for(let t of [.347,.567,.709])rosette(x+.1*t,h*t,-s,.226,.187,.226,0x425c1c,8,2)
 if(k%3!==1){
  post(root,x+.17,h,-s,.103,.064,0xeca117).rotation.z=pi/2
  post(root,x+.208,h,-s,.057,.038,0x663813).rotation.z=pi/2
 }
}
for(let s of [25,28,36,38,39,44,52.192,55,56,78,93])bush(-1.977-(s-24)*.017,s,.513,.704,0x495525)
for(let i=0;i<8;i++)bush(-5.981-.627*i,21.248,.968,1.379,0x563827)
for(let i=0;i<7;i++)bush(-14.953,14+i*1.345,.64,.789,0x3e5425)
for(let i=0;i<3;i++)fir(-14.754-i*.841,21.081,.68,4.329,0x2d3921)
for(let i=0;i<11;i++)bin(.767,106.849+.703*i,i>8||i===0?0x395439:0x262b2d)
for(let i=0;i<11;i++)wheelie(-.25-.746*i,115.038+.077*Math.cos(i*4.735),-.037+.066*Math.sin(i*2.4),0x25292b,.945,.091+.017*i)
for(let i=0;i<9;i++)wheelie(-3.654-.638*i,121.524+.154*Math.sin(i*1.961),2.997+.077*Math.sin(i*2.49),0x3e552f,.957,.145+.017*i)
for(let i=0;i<2;i++){
 let s=i?106.603:109.56
 beam(root,[-.668,0,-s],[-.767,1.668,-s+.165],.033,0xddad65)
}
{
 let p=group(-.467,.013,-114.004,-.32)
 post(p,0,.441,0,.114,.891,0x963827)
 for(let y of [.194,.672,.766])post(p,0,y,0,.166,.067,0xb64731)
 post(p,0,.876,0,.077,.202,0x933220)
 post(p,0,.596,0,.097,.486,0xa03828).rotation.z=pi/2
 post(p,0,.588,.137,.108,.134,0x395344).rotation.x=pi/2
}
{
 // Slatted fences and trees glimpsed through the lanes behind the apartments
 fence(root,-14.391,-65.345,-14.941,-70.363,1.168,0x867060)
 fence(root,-15.067,-70.361,-15.064,-73.774,1.047,0x766556)
 fence(root,-18.562,-98.583,-18.562,-101.762,1.291,0x413421)
 fence(root,-18.4,-106.117,-18.4,-110.548,1.317,0x554233)
 for(let [x,s,h,w,c] of [[-14.792,67.378,9.594,5.721,0x303e1d],[-18.174,62.794,10.176,4.432,0x45612c],[-23.643,66.226,7.543,3.699,0x53733c],[-32.274,104.449,9.308,4.619,0x3a4128],[-46.815,103.784,12.145,6.644,0x336526],[-53.336,107.468,12.082,6.497,0x4b651d],[-46.832,114.976,11.382,5.111,0x364521]])tree(x,s,h,w,c)
 for(let i=0;i<5;i++)bush(-6.362-i*1.71,66.606,1.822,2.788,0x384421)
 for(let i=0;i<4;i++)bush(-17.643,60.653+i*2.062,2.115,1.72,0x364721)
 post(root,-19.338,5.798,-106.275,.113,11.596,0x7e7566,'barkpole')
 for(let j of [7.582,8.838,10.879])wire([-19.338,j,-106.275],[-.218,j-.773,-108.14])
 // No parking signs, the worn yellow marker and old metal cart fence
 for(let s of [118.946,127.302]){
   post(root,-10.817,1.256,-s,.024,2.31,0x92938e)
   box(root,-10.817,2.274,-s,.048,.428,.314,white)
   decal(root,-10.779,2.277,-s,.279,.312,"P",'#eeeeea','#b12c1c',pi*.5)
 }
 post(root,-4.384,.498,-133.018,.344,.123,0x67403b)
 post(root,-4.384,.555,-133.018,.294,.028,0x826554)
 post(root,-4.384,1.401,-133.018,.021,1.734,0xdaa745)
 beam(root,[-4.384,2.243,-133.018],[-4.372,2.336,-133.096],.017,0xd8ae57)
 for(let x of [-1.734,-4.239,-7.051]){
  post(root,x,.562,-114.513,.021,1.152,0x615a4b)
 }
 beam(root,[-1.7,.78,-114.513],[-7.115,.78,-114.513],.034,0x544a39)
}
