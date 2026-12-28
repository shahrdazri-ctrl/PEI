// Street View source: ADL oval on the west wall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=uOYu0332Cq_PF_LPX2SmZA&heading=39.5&pitch=9&fov=64.79
// Raised enamel sign. The line on the rim, angled serifs, slanted
// stems and generous bowl on the D are drawn from the Weymouth crop.
// The same oval appears on the blue fascia at the other entrance.
function dairyOval(p,x,y,z,w,h){
 const o=group(x,y,z,0,p)
 for(let [f,t,d,c] of [[1,.032,.067,0x737781],[.993,.074,.033,0x942132],[.985,.094,.028,0xb32835]]){
  const disk=part(o,new T.CylinderGeometry(1,1,1,72),0,0,t,w*.5*f,d,h*.5*f,c,'sheet')
  disk.rotation.x=pi*.5
 }
 sign(o,0,0,.11,w,h,'rgba(0,0,0,0)',g=>{
  g.scale(w/440,h/240)
  g.fillStyle='#b71c2e'
  g.beginPath();g.ellipse(220,120,215,116,0,0,pi*2);g.fill()
  g.lineWidth=5.7;g.strokeStyle='#fffbf1'
  g.beginPath();g.ellipse(220,120,207,110,0,0,pi*2);g.stroke()
  const letters=new Path2D(
   'M47 167L48 163Q59 160 65 149L118 55L132 52L166 151Q170 160 179 161L179 168L124 168L124 162Q137 159 133 150L128 131L96 131L86 152Q82 162 99 162L99 168L47 168Z '+
   'M103 119L124 119L117 91Z '+
   'M183 56L231 56C283 54 298 83 291 119Q282 168 234 168L172 168L172 163Q184 159 185 150L191 75Q192 64 182 62Z '+
   'M221 67L214 145Q212 159 227 158C249 157 258 143 261 112Q265 70 236 68Z '+
   'M296 56L351 56L351 62Q338 65 338 78L332 148Q331 158 346 157L357 157Q378 156 385 133L393 133L386 168L287 168L288 163Q300 161 301 146L307 75Q307 64 296 62Z')
  g.save();g.translate(1,2.7);g.fillStyle='#812533';g.fill(letters,'evenodd');g.restore()
  g.fillStyle='#fffdf4';g.fill(letters,'evenodd')
 })
}
dairyOval(wall,10.045,4.519,.013,4.434,2.437)
