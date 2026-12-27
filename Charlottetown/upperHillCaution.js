// Street View source: Upper Hill • blue with fretwork (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=s2Q7SlNTQbQNghN9-JAvdg&heading=65&pitch=0&fov=100
// Yellow diamond by the maple and the drainage cut next to the drive.
{
 const r=group(-219.267,0,11.653,2.859,p)
 for(let [u,h,w] of [[-222.554,7.901,3.787],[-221.517,5.017,2.207],[-218.913,4.922,1.722]])plant(p,u,14.028,w,h,0x416032)
 plant(p,-219.918,12.788,1.527,1.888,0x445c28)
 post(r,0,1.574,0,.036,3.149,0x83817c)
 box(r,0,2.957,0,.686,.686,.047,0xd8a223).rotation.z=pi*.25
 sign(r,0,2.957,.032,.941,.941,'rgba(0,0,0,0)',g=>{
  g.translate(.47,.47)
  g.beginPath();g.moveTo(-.449,0);g.lineTo(0,-.449);g.lineTo(.449,0);g.lineTo(0,.449);g.closePath()
  g.strokeStyle='#34321f';g.lineWidth=.012;g.stroke()
  g.fillStyle='#1c201b';g.beginPath();g.arc(-.087,-.175,.057,0,tau);g.fill()
  g.lineCap='round';g.strokeStyle='#24211b';g.lineWidth=.057
  for(let path of [[[-.049,-.093],[.044,.034],[.172,.158]],[[-.095,.136],[.042,.019]],[[.118,-.063],[-.039,-.099],[-.149,.012],[-.214,-.03]]]){
   g.beginPath();for(let [u,v] of path)g.lineTo(u,v);g.stroke()
  }
  g.fillRect(-.177,.172,.351,.021)
 })
}
