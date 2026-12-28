// Street View source: Iron arch and twin trees (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=97&pitch=1&fov=25.75
// The rear hoop shows in profile above the stone uprights. The four
// main rails are separate, with spacers through the depth of the span.
{
 const q=group(478.879,0,265.373,.766,euston),metal=0x272730
 for(let s of [-1,1]){
  const x=1.535*s
  box(q,x,.52,0,.309,1.061,.306,0x696662,'cement')
  for(let [h,d,w,c] of [[.354,.72,.316,0x928c82],[.749,.051,.326,0x858176],[.94,.309,.324,0x9b9486]]){
   box(q,x,h,0,w,d,w,c,'cement')
  }
  box(q,x,1.108,0,.232,.029,.308,0x47454a)
  recordParcel(q,x,0,.323,.323,false,2)
  for(let z of [-.118,.118]){
   post(q,x,1.407,z,.026,.593,metal)
   for(let y of [1.147,1.521,1.681])post(q,x,y,z,.046,.049,metal)
  }
 }
 function arch(t,h,z){
  const a=pi*t
  return [1.53*Math.cos(a),1.61+(h-1.61)*Math.sin(a)**.77,z]
 }
 for(let z of [-.118,.118])for(let h of [2.648,2.823,2.963,3.258]){
  for(let j=0;j<36;j++){
   const pt=k=>arch(k/36,h,z)
   beam(q,pt(j),pt(j+1),h===3.258?.021:.014,metal)
   if(z<0&&j%4===0)beam(q,pt(j),arch(j/36,h,-z),.011,metal)
  }
 }
 for(let z of [-.118,.118])for(let s of [-1,1]){
  for(let j=1;j<=6;j++){
   const at=h=>arch(s<0?1-j/28:j/28,h,z)
   beam(q,at(2.648),at(3.258),.014,metal)
   const [x,y]=at(2.823)
   part(q,new T.TorusGeometry(.049,.008,4,12),x,y+.056,z,.68,1,1,metal)
  }
 }
 // Name on the face of the ironwork. The original outline is partly
 // hidden by foliage. Set individual serif letters along each rail.
 sign(q,0,2.772,-.144,2.85,1.127,'rgba(0,0,0,0)',g=>{
  g.fillStyle='#1d1c24'
  g.textAlign='center'
  g.textBaseline='alphabetic'
  for(let [text,w,base,h,size] of [['Joseph A. Ghiz',2.182,.356,2.963,.237],['Memorial Park',1.906,.665,2.648,.163]]){
   g.font='bold '+size+'px Georgia,serif'
   for(let i=0;i<text.length;i++){
    const x=w*((i+.5)/text.length-.5),a=1-(x/1.53)**2
    g.save()
    g.translate(1.425+x,base+(h-1.61)*(1-a**.385))
    g.rotate(Math.atan(.77*x*(h-1.61)/2.341*a**(-.615)))
    g.fillText(text[i],0,0,w/text.length)
    g.restore()
   }
  }
 },pi)
 box(q,0,3.271,0,.809,.034,.292,metal)
 for(let [x,h] of [[-.107,.276],[.181,.221]]){
  post(q,x,3.343,0,.016,.142,metal)
  for(let i=0;i<6;i++)
   part(q,new T.IcosahedronGeometry(1,1),x+.052*Math.cos(i*pi/3),3.24+h+.038*Math.sin(i*pi/3),0,.31*h,.24*h,.035,metal)
 }
}
