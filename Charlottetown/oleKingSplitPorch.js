// Street View source: Wind chime, chairs and sidelights (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gqb5CCB7CtW_t4TIhxYyyw&heading=331&pitch=-3&fov=57.91
// The entry is set back from both the chimney face and the room above.
// The pair of sidelights have etched diamonds. One chair faces the
// hanging chime and one faces the little folding table.
{
 const p=euston,save=seed
 seed=755291
 const q=group(76.064,0,181.169,0,p)
 const ivory=0xece9dd,cream0=0xdedaca,iron=0x353336,gold=0xb39964
 box(q,.073,.427,1.203,4.041,.844,2.462,0xae957f,'cement')
 box(q,.073,.816,1.235,4.112,.077,2.523,0xc9af96,'cement')
 box(q,.016,1.006,.246,2.257,.328,.503,0x9e8771,'cement')
 box(q,.016,.916,.49,2.282,.148,.305,0xcfbba5,'cement')
 box(q,0,1.182,.149,1.562,.047,.301,0xb6b3a7)
 box(q,0,2.207,.036,2.271,2.071,.081,cream0)
 box(q,0,3.216,.112,2.341,.073,.09,ivory)
 for(let s of [-1,1]){
  box(q,s*.444,2.214,.105,.072,2.026,.091,ivory)
  box(q,s*.784,2.213,.111,.068,2.024,.114,ivory)
  box(q,s*1.112,2.212,.117,.067,2.033,.107,ivory)
  box(q,s*.961,2.203,.094,.253,1.829,.058,ivory)
  box(q,s*.621,2.427,.112,.194,1.162,.047,0x36464a,'glass')
  box(q,s*.621,1.607,.107,.193,.298,.054,ivory)
  for(let t of [-1,1])for(let j of [-1,1]){
   let x=s*.621,y=2.437
   beam(q,[x+t*.061,y,.146],[x,y+j*.104,.146],.007,0xbdbba9)
   beam(q,[x+t*.061,y,.146],[x,y+j*.276,.146],.004,0xaea992)
  }
 }
 box(q,0,2.188,.134,.814,1.928,.081,ivory)
 box(q,0,2.357,.192,.507,1.269,.031,cream0)
 box(q,0,2.357,.212,.463,1.214,.025,0x263136,'glass')
 for(let h of [1.945,2.339,2.573])box(q,0,h,.232,.49,.024,.026,ivory)
 post(q,-.349,2.009,.235,.041,.154,gold).rotation.x=pi*.5
 box(q,-.339,2.007,.298,.129,.025,.032,0x847552)
 box(q,-1.585,2.146,.076,.387,.182,.143,iron)
 box(q,-1.585,2.24,.083,.412,.039,.187,0x3f4040).rotation.x=.208
 box(q,1.684,2.477,.039,.391,.179,.069,0x857358)
 box(q,1.684,2.479,.079,.352,.142,.025,0x293236)
 for(let s of [-1,1])beam(q,[1.682,2.599,.082],[1.682+s*.199,2.556,.082],.022,gold)
 // Cap and individual suspended tubes in front of the door.
 const chime=group(1.603,3.463,1.726,0,q)
 post(chime,0,-.024,0,.011,.067,iron)
 post(chime,0,-.137,0,.099,.026,0x7a6245)
 for(let j=0;j<6;j++){
  let a=j*pi/3,dx=.074*Math.cos(a),dz=.074*Math.sin(a),length=.314+.046*(j%4)
  beam(chime,[0,-.053,0],[dx,-.216,dz],.005,0x60523e)
  post(chime,dx,-.195-length*.5,dz,.013,length,0xc3c3bb)
 }
 post(chime,0,-.437,0,.005,.737,0x574634)
 post(chime,0,-.482,0,.063,.029,0x785333)
 box(chime,0,-.81,0,.086,.086,.019,0xe0c68c).rotation.z=.785
 const patio=group(0,.855,0,0,q)
 for(let s of [-1,1]){
  const chair=porchSeat(patio,.016+s*1.064,1.166,.542,0x474648,s<0?0xdbd7bf:0xbcb196)
  chair.rotation.y=-s*.407
  for(let j of [-1,1])beam(chair,[j*.221,.683,-.253],[j*.224,1.026,-.316],.013,0xd6cfc3)
 }
 const table=group(-1.54,0,1.319,.158,patio)
 for(let s of [-1,1])for(let j of [-1,1])
  beam(table,[s*.178,.008,j*.139],[-s*.171,.596,j*.139],.018,ivory)
 box(table,0,.601,0,.461,.035,.372,ivory)
 for(let [x,z,y,c] of [[-1.544,1.32,.62,0x755344],[-.437,2.479,0,0x323333],[1.322,1.981,0,0x97452b]]){
  post(patio,x,y+.104,z,.157,.211,c)
  post(patio,x,y+.204,z,.171,.053,c)
  for(let j of [-1,1])floweringBorder(patio,[[x-.132,z+j*.047],[x+.132,z+j*.047]],y+.202,.233,0x577238,[0xd66264,0x862247,0xefb3aa,0xf54451])
 }
 seed=save
}
