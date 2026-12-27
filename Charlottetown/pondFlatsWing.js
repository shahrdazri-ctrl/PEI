// Street View source: Pond wing and wooden ramp (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xiXgWQqxjCVvhSb438GpMw&heading=142&pitch=-5&fov=55.61
// Lower hip, broad curtained window and stepped entry to the
// left of the twin gables. The right handrail follows a sloping ramp.
{
 const ledge=group(-5.677,0,.116,0,p)
 box(ledge,0,.299,-1.647,3.713,.598,3.294,0xb0a498,'cement')
 box(ledge,0,3.068,-1.644,3.712,4.973,3.291,wall,'side')
 porchRoof(ledge,0,5.592,4.191,.272,1.18,shingle)
 sash(ledge,.152,4.803,2.009,.746,2,2)
 for(let x of [-1.791,1.796])box(ledge,x,3.113,.077,.083,4.989,.086,trim)
 const side=group(-1.876,0,-1.664,-pi*.5,ledge)
 sash(side,.177,4.761,1.092,.986,1)
 const wing=group(-9.064,0,.271,0,p)
 walls(wing,3.481,4.059,3.704,wall,.429)
 hip(wing,3.481,4.059,3.769,.753,shingle)
 box(wing,0,3.678,.237,4.086,.183,.107,trim)
 box(wing,0,3.654,.089,3.929,.079,.321,bright)
 post(wing,-1.684,1.816,.106,.047,3.604,trim)
 beam(wing,[-1.684,3.517,.106],[-1.739,3.644,.26],.048,trim)
 for(let x of [-1.013,1.013])sash(wing,x+.057,2.314,.597,1.391)
 sash(wing,.047,2.314,1.237,1.395,1)
 for(let i=-5;i<=5;i++)box(wing,.043+i*.106,2.377,.196,.095,1.288,.023,i%2?0x8b8780:0x9a9690,'glass')
 const sideEntry=group(-1.748,0,-2.052,-pi*.5,wing)
 door(sideEntry,.328,.38,.029)
 box(sideEntry,.33,.223,.345,1.14,.423,.716,0xb8ac99,'cement')
 lightFixture(sideEntry,1.057,2.277)
 powerMeter(sideEntry,-.689,1.491,3.651)
 whiteEntry(ledge,-.814,.809,true)
 const stoop=group(-6.491,0,.127,0,p)
 for(let x of [-.918,.918]){
  box(stoop,x,.486,.591,.115,.922,1.133,0x756355,'wood')
  box(stoop,x,.879,1.138,.107,1.73,.113,0x736353,'wood')
  box(stoop,x,1.318,.593,.078,.062,1.209,0x837662,'wood')
 }
 for(let j=0;j<8;j++)box(stoop,0,.794,.079+j*.151,1.883,.059,.146,0x948477,'wood')
 for(let j=0;j<4;j++){
  const y=.709-j*.168,z=1.279+j*.287
  box(stoop,0,y-.094,z,1.756,.237,.232,0x43372d,'wood')
  for(let k of [-1,1])box(stoop,0,y,z+.076*k,1.778,.053,.144,0xa19283,'wood')
 }
 const ramp=group(-3.994,0,.964,0,p)
 for(let i=0;i<21;i++){
  const x=-1.598+i*.158,y=.787-i*.0359
  box(ramp,x,y-.065,0,.161,.115,1.318,i%3?0x8d7d6d:0x877566,'wood').rotation.z=-.224
  if(i%2===0)box(ramp,x,y+.431,.647,.089,.87,.07,0x7d6c5e,'wood')
 }
 for(let x of [-1.59,1.592])box(ramp,x,.695-.203*x,.656,.107,1.342-.409*x,.108,0x6a5d4e,'wood')
 for(let y of [.206,1.289])box(ramp,0,y,.652,3.396,.091,.111,0x8c796a,'wood').rotation.z=-.224
}
