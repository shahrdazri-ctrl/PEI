// Street View source: Side entrance behind the sun porch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gIVxgpOemsdIIPV7cPIPjQ&heading=339&pitch=1&fov=38.83
// Through the narrow gap on Kent. The photographs show the lintel
// and the two low steps beyond the sun porch. The back of the short
// brick return and the depth under the fire escape are estimates.
{
 const q=group(224.61,1.2,224.135,.009,euston),brick=0x98533f,trim=0xe6ddcb
 const w=5.124,d=3.974
 box(q,w/2-.672,1.539,-d/2,w-.06,5.723,d-.038,0x988471,'cement')
 box(q,w/2-.672,6.124,-d/2,w,3.454,d,brick,'redBlock')
 box(q,w/2-.672,7.822,-d/2,w+.236,.171,d+.231,0x57433a,'roof')
 box(q,w/2-.672,7.695,.079,w+.203,.151,.19,0xafa187)
 box(q,w/2-.672,7.574,.108,w+.115,.065,.101,0xa06348)
 const door=group(.181,4.706,.019,0,q)
 box(door,0,1.06,.024,1.126,2.142,.109,trim)
 box(door,0,1.029,.081,.894,2.047,.055,0x4e3228,'wood')
 kentLight(door,0,.993,1.848,.674,1,1)
 box(door,.337,.925,.127,.077,.166,.062,0x9c9079)
 box(door,0,2.224,.078,1.32,.198,.251,0xb7a994)
 for(let s of [-1,1]){
  box(door,s*.584,2.213,.145,.197,.306,.207,trim)
  box(door,s*.217,.504,.118,.336,.718,.021,0x563a2f)
 }
 for(let j=0;j<2;j++){
  const z=.346+j*.482,y=4.655-j*.141
  box(q,-.129,y-.183,z,1.979,.367,j?.369:.633,0xa38d75,'cement')
  box(q,-.129,y,z,2.014,.042,j?.383:.642,0xc1ab91,'cement')
 }
 for(let i=0;i<=6;i++)box(q,-1.016+i*.286,4.429,1.021,.009,.114,.011,0x73614d)
}
