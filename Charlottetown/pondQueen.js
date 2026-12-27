// Street View source: Solar crossing at Queen and Pond (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=wG5smubyn6lLMXm-lqr62g&heading=50&pitch=-8&fov=54.04
// The two solar heads near Pond are separate from the suspended
// crossing fixture at Maloney. The pole at the fence carries no lamp.
{
 const save=seed
 const p=street
 // First street line from the crossing and second line at the sidewalk.
 ribbon(p,77.122,-5.072,92.236,-5.117,.147,0xe3ded4,'plain',.049)
 ribbon(p,78.814,-6.396,93.164,-6.989,.172,0xe8e2da,'plain',.049)
 ribbon(p,81.239,-9.704,86.855,-9.125,.318,0xe5ded5,'plain',.048)
 // Asphalt repairs and cast-iron covers, matched from both approaches.
 patch(p,85.267,-4.807,16.93,1.453,0xab9f9c,'road',.045)
 patch(p,86.721,-1.79,2.577,1.584,0xb1a5a2,'road',.044)
 grate(p,83.39,-8.17,.223)
 grate(p,87.441,-4.507,.294)
 for(let k=-5;k<=5;k++)patch(p,93.091,.949*k,2.341,.463,0xece7de,'plain',.062)
 for(let s of [-1,1]){
  const a=group(s<0?94.81:94.412,0,s<0?-7.057:7.326,s<0?1.37:-1.517,p)
  post(a,0,1.849,0,.038,3.708,0x818588)
  box(a,0,2.421,0,.59,.788,.052,iron)
  for(let t of [-1,1]){
   sign(a,0,2.421,.031*t,.585,.784,'#f1eee9',g=>{
    g.lineWidth=.019;g.strokeStyle=g.fillStyle='#151617'
    g.strokeRect(.032,.03,.521,.721)
    g.beginPath();g.arc(.348,.192,.048,0,tau);g.fill()
    g.lineWidth=.053;g.lineCap='round'
    for(let [x,y,u,v] of [[.318,.26,.278,.439],[.294,.273,.154,.404],[.296,.28,.439,.397],[.279,.436,.187,.621],[.28,.428,.425,.612],[.109,.697,.511,.697]]){
     g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
    }
   },t===1?0:pi)
   box(a,0,2.955,t*.054,.801,.15,.091,0xe89b28)
   for(let j of [-1,1])box(a,j*.254,2.956,t*.103,.222,.105,.025,0x66573c)
  }
  const top=group(0,3.347,0,s<0?.161+pi:.136,a)
  top.rotation.x=-.421
  box(top,0,0,0,.514,.309,.082,0xe1a748)
  for(let j=-2;j<=2;j++)box(top,j*.091,0,.051,.082,.247,.026,0x394353)
  box(a,0,1.072,.067,.11,.12,.085,0xe5a02b)
  post(a,0,1.073,.122,.035,.034,iron).rotation.x=pi/2
 }
 // Rounded curb from the timber fence. The opposite apron feeds the
 // sidewalk running along the north side of Pond Street.
 for(let j=0;j<17;j++){
  const pt=(t,r,y)=>[78.251+r*Math.sin(t*pi/34),y,-9.583+r*Math.cos(t*pi/34)]
  face(p,[pt(j,3.047,.023),pt(j+1,3.047,.023),pt(j+1,3.047,.123),pt(j,3.047,.123)],0xaa9d93,'cement')
  face(p,[pt(j,3.047,.123),pt(j+1,3.047,.123),pt(j+1,2.869,.132),pt(j,2.869,.132)],0xc4b7a8,'cement')
 }
 for(let [x,w] of [[77.083,1.532],[92.919,1.224]]){
  box(p,x,.056,-6.109,w,.132,1.561,0xd0c4b4,'cement')
 }
 box(p,77.361,.127,-6.115,.482,.016,1.079,0xd3a651)
 // RUE POND ST and RUE QUEEN ST share the stop post.
 cornerStop(p,79.631,-9.409,pi-.071,true)
 signPost(p,79.631,-9.409,0,'POND','QUEEN',-pi*.5-.084)
 utility(p,76.856,-6.529,10.739)
 post(p,76.846,6.118,-6.543,.239,.096,0x3f3734)
 for(let j=0;j<4;j++)beam(p,[76.669,6.15+j*.231,-6.437],[77.156,6.15+j*.231,-6.469],.052,0x352f2b)
 gardenFringe(p,[75.15,-7.118],[80.76,-10.11],.658,.585,586,[0x978353,0x766e34,0x413d25,0x616331])
 for(let j=0;j<8;j++)plant(p,77.23+.248*j,-8.381-j*1.124,.671,range(.716,1.55),0x687c2e)
 seed=save
}
