// Street View source: Blue fascia over receiving (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=352&pitch=4.5&fov=81.13
// The chrome top return and flush blue panel meet just below the red
// roof reveal. The oval is left of the glazed door, offset on the band.
{
 const awning=group(2.078,4.373,.057,0,south),span=12.72
 box(awning,span/2,0,-.031,span,1.842,.128,0x192a55)
 box(awning,span/2,.965,-.008,span-.041,.143,.159,0xeaeaee)
 box(awning,span/2,1.032,.012,span-.025,.018,.183,0xd2d5dd)
 box(awning,span/2,-.906,-.006,span-.014,.037,.163,0x1c2642)
 for(let j=0;j<11;j++){
  const pitch=span/11
  box(awning,pitch*(j+.5),0,.032,pitch-.006,1.797,.051,pick([0x234995,0x244794,0x214597,0x244692]),'sheet')
 }
 for(let x of [.003,span-.003])box(awning,x-.002,0,-.012,.021,1.79,.139,0x1b3883)
 dairyOval(awning,1.559,.002,.052,2.576,1.402)
}
