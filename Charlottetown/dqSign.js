// Street View source: Dairy Queen (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=QQ5d7200szsvC-WR26Ytdw&heading=244&pitch=1&fov=78.73
let marker=group(252.592,0,30.406,-.023,p)
post(marker,0,2.878,0,.176,5.779,0x3b3e42)
for(let i of [0,pi]){
 const f=group(0,0,0,i,marker)
 dairyMark(f,0,6.766,.162,3.286)
 grillChill(f,0,5.311,.194,3.219)
 sign(f,0,4.108,.225,2.071,1.223,'#242122',(g,t)=>{
   t('TRY OUR',1.035,.223,.193,1.776,'#e7e3cc')
   t('BLIZZARD',1.035,.608,.265,1.92,'#d5cfbc')
   t('OF THE MONTH',1.035,.994,.198,1.833,'#e5dac7')
 })
}
box(marker,0,4.105,0,2.183,1.307,.381,0x38353a)
for(let x of [248.114,253.043]){
 apronLot(p,x-1.133,x+1.133,28.673,32.147,0x745646,'lot',.036)
 apronLot(p,x-1.133,x+1.133,37.812,41.81,0x675045,'lot',.036)
 for(let z of [29.279,30.853,37.931,38.725,40.131,41.217]){
  plant(p,x,z,.926,.958,0x535c20);plant(p,x+.437,z,.52,.86,0x65732c)
 }
}
for(let k=0;k<16;k++)plant(p,247.274,27.724+k*.842,.471,.602,0x536523)
for(let z of [26.074,42.69])parkingLight(p,251.287,z,7.431,.052,false)
hydrant(p,251.114,6.794)
for(let [x,z] of [[250.039,7.192],[251.741,6.981],[250.24,5.927],[252.062,5.912]]){
 bollard(p,x,z,0xa8312e,.877)
 post(p,x,.848,z,.084,.126,0x43833b)
}
cornerStop(p,253.126,6.763,-pi*.497)
signPost(p,253.218,6.519,pi*.5,'EDEN','UNIVERSITY')
powerRun(p,[[201.79,6.189,10.86,null],[232.193,6.021,10.86,true,true],[273.084,6.037,11.07,null]],[6.341,6.777,7.423,10.124,10.498],.583)
powerRun(p,[[191.49,-4.87,10.81,null],[239.414,-6.541,10.23,null]],[9.697],.5)
grate(p,248.117,2.731)
for(let i=0;i<16;i++){
 let a=i/16,b=(i+1)/16
 let fn=t=>[254.494+2.174*Math.sin(t*pi*.5),.115,6.351-2.113*Math.cos(t*pi*.5)]
 beam(p,fn(a),fn(b),.107,0xafa89d)
}
