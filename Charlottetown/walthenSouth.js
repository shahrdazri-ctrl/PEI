// Street View source: Walthen yard sale (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=31EKz2QiE5RYKtRF0-bnJw&heading=31&pitch=0&fov=79.98
// Between the school sign at the second leg of Gerald and Hillcrest.
// A row of angled stalls and then a lot behind the utility pole.
{
 roadRun(p,-123.106,-50.948,-3.754,6.071,tar,[false,false],.0346)
 drivewayPath(p,-123.055,-50.854,-3.765,1.342,[[-122.553,-112.826],[-103.714,-83.005],[-81.902,-77.606],[-60.882,-56.418]])
 drivewayPath(p,-87.066,-50.831,6.074,1.442,[[-77.749,-74.204],[-62.117,-55.625]])
 drivewayPath(p,-123.051,-98.646,6.074,1.442,[[-106.491,-100.554],[-118.454,-114.522]])
 returnKerb(-87.079,6.071,-1,1,2.474,1.246)
 returnKerb(-98.64,6.071,1,1,1.814,1.102)
 apronLot(p,-96.826,-89.55,6.061,9.235,tar,'road',.0354)
 grate(p,-90.019,5.661,.274)
 grate(p,-92.481,7.736,.174)
 for(let i of [-91.56,-91.09,-90.73,-89.138,-88.104,-90.881,-91.75,-94.218]){
  let a=[[i,7.994]]
  for(let j=1;j<=21;j++)a.push([a.at(-1)[0]+range(-.264,.334),8-j*.266])
  pavedPath(p,a,range(.009,.03),0x635850,'plain',.0422)
 }
 for(let j=0;j<29;j++){
  let c=[[range(-121.5,-58.04),range(-3.72,6.037)]]
  for(let i=0;i<18;i++)c.push([c.at(-1)[0]+range(-.05,.64),T.MathUtils.clamp(c.at(-1)[1]+range(-.245,.355),-3.741,6.041)])
  pavedPath(p,c,range(.012,.031),0x604f49,'plain',.0462)
 }
 powerRun(p,[[-119.122,-5.214,10.648,false,true],[-89.718,-5.002,10.732,true],[-45.176,-4.886,10.618,null]],[5.715,6.211,6.624,9.607],.676)
 for(let x of [-119.122,-89.718]){
  beam(p,[x,10.141,-5.142],[x,10.141,-6.311],.05,0x786249)
  beam(p,[x,9.56,-5.184],[x,10.132,-6.017],.031,iron)
  for(let j of [0,.576,1.106])post(p,x,10.254,-5.169-j,.062,.199,iron)
 }
 serviceLine(p,[-89.718,6.564,-5.01],[-85.351,5.853,15.446],.471,.016)
 serviceLine(p,[-45.176,6.268,-4.864],[-63.201,5.876,17.36],.537,.023)
 serviceLine(p,[-119.12,6.298,-5.216],[-102.335,5.485,19.412],.476,.018)
 let parking=group(-89.71,0,-4.854,0,p)
 sign(parking,0,2.639,.003,.331,.478,'#f2efda',(g,t)=>{
  t('P',.165,.169,.236,.22,'#261e20')
  g.beginPath();g.arc(.165,.175,.131,0,Math.PI*2);g.lineWidth=.026;g.strokeStyle='#a52321';g.stroke()
  g.beginPath();g.moveTo(.065,.067);g.lineTo(.257,.28);g.stroke()
  t('8 AM – 5 PM',.165,.38,.059,.296,'#322928')
 })
 for(let i of [-1,1]){
  let s=group(-119.12+i*.206,0,-5.185,i*pi*.5,p)
  box(s,0,2.65,0,.617,.793,.038,0x90948b)
  sign(s,0,2.649,.028,.604,.781,'#edebda',(g,t)=>{
   t('MAXIMUM',.302,.122,.11,.569,'#25252c')
   t('30',.302,.44,.485,.533,'#212225')
   t('km/h',.302,.697,.092,.269,'#27272e')
  })
 }
 // A sedan west of the sale pointing toward Hillcrest and two
 // on the other side with their noses toward the school zone sign.
 park(p,-47.534,4.68,pi*.5-.044,0x232635,0)
 park(p,-62.913,-2.47,-pi*.5+.014,0xb4b0ac,0)
 park(p,-81.569,4.726,pi*.5+.019,0xb0b8bf,3)
 // INCLUDE walthenCottages
 // INCLUDE walthenSale
 // INCLUDE walthenSouthCorner
 // INCLUDE walthenSchool
}
