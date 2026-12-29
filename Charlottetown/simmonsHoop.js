// Street View source: Red hoop seen edge on beside the first post (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mmNFoqGwdv8XZFS6rl-cAw&heading=9.11&pitch=-1.59&fov=25.5
// The narrow oval on the left of the timber frame opens to an
// almost full circle from the other end of the yard. The three
// hanging lines disappear against the tree in the west views.
{
 const p=group(0,1.2,0,0,euston)
 const c=Math.cos(.3),s=Math.sin(.3),red=0x944331,dark=0x633c2d
 function rim(a){
  const r=.325*Math.cos(a)
  return [246.763+c*r,2.82+.325*Math.sin(a),338.44-s*r]
 }
 // Short low red edge almost on the fence cap in projection.
 // Its return is hidden by the stair. The circle is an estimate
 // from the extremes of that edge in the views from the rise.
 function lower(a){
  return [246.79+.2415*Math.cos(a),1.837-.009*Math.cos(a),338.466+.2415*Math.sin(a)]
 }
 const wire=0x955739,clasp=0xb79770
 for(let i=0;i<48;i++){
  const a=i*pi/24,b=(i+1)*pi/24
  beam(p,rim(a),rim(b),.0115,i>18&&i<35?dark:red)
  beam(p,lower(a),lower(b),.019,i<7?0xb86e53:red)
 }
 // The attachment disappears under leaves at the projecting beam.
 // The lighter join at twelve o'clock catches the light from Grafton.
 const saddle=[246.421,3.156,338.718]
 beam(p,saddle,[246.597,3.135,338.57],.008,dark)
 beam(p,[246.597,3.135,338.57],rim(pi/2),.008,dark)
 beam(p,[246.421,3.16,338.718],[246.421,3.094,338.698],.013,clasp)
 for(const [a,l] of [[pi/2,.066],[4.022,.043],[4.712,.044],[5.371,.052]])
  beam(p,rim(a-l),rim(a+l),.015,a===pi/2?clasp:dark)
 const end=[246.818,1.932,338.348]
 beam(p,rim(5.371),[246.987,2.285,338.365],.0079,0xa87748)
 beam(p,rim(4.022),lower(3.361),.0069,wire)
 beam(p,rim(4.712),end,.0078,wire)
 for(const a of [-1.448,.58]){
  beam(p,end,lower(a),.005,dark)
  beam(p,lower(a-.06),lower(a+.06),.022,dark)
 }
 post(p,...end,.015,.036,clasp)
}
