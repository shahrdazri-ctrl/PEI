// Street View source: Double doors with low yellow board (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=324.208&pitch=-2.1&fov=25.58
// Under the landing, behind a deep concrete reveal. Only the left
// leaf carries the large two-colour card. Its writing is indistinct.
{
 const old=seed
 seed=241655
 const p=group(241.654,1.2,320.559,0,euston)
 const al=0xbabfc0,seal=0x343636,light=0xd2d4d0
 const l=-1.868,r=1.879
 recordParcel(p,0,-.044,r-l,.137)
 box(p,0,.896,-.098,r-l,2.423,.091,0x191916)
 box(p,0,-.159,.011,r-l,.037,.194,0x8c8980)
 // Sidelights and doors are independently glazed. The returns of
 // the frames behind the glass read as fine, dark rectangles.
 for(const [a,b,leaf] of [[l,-.897,false],[-.897,-.009,true],[.009,.897,true],[.897,r,false]]){
  const x=.5*(a+b),w=b-a
  const sill=leaf?-.041:-.106
  const head=leaf?1.854:1.926
  const width=w-(leaf?.118:.083)
  for(const [lo,hi] of [[sill,.62],[.678,.805],[.863,head]]){
   const y=(lo+hi)*.5
   box(p,x,y,-.024,width+.033,hi-lo+.022,.032,seal)
   part(p,plane,x,y,-.006,width,hi-lo,1,leaf?0x131923:0x19222c,'glass')
  }
  for(const y of [.644,.838]){
   box(p,x,y,.016,w,.053,.054,y<.7?al:light)
   box(p,x,y-.024,.045,w,.005,.008,0x797d7d)
  }
  box(p,x,leaf?-.099:-.135,.012,w,leaf?.111:.052,.066,light)
  box(p,x,leaf?1.9:1.953,.017,w,leaf?.086:.058,.069,al)
  if(!leaf){
   const u=x-Math.sign(x)*.197
   for(const y of [.026,.955])box(p,x,y,.001,width*.899,.014,.005,0x4c5252)
   box(p,u,.951,.001,.022,1.858,.005,0x454e50)
  }else{
   box(p,x,1.803,.002,width,.029,.008,0x393e3d)
   const u=x+Math.sign(x)*.413
   for(const y of [.112,.736,1.686]){
    post(p,u,y,.066,.012,.088,0x888b8d)
    box(p,u,y,.053,.048,.067,.019,al)
   }
  }
 }
 for(const x of [l+.029,-.897,-.034,.034,.897,r-.029]){
  const joint=Math.abs(x)<.1
  box(p,x,.913,.026,joint?.059:.073,2.113,.071,al)
  box(p,x-.022,.913,.064,.009,2.1,.005,light)
 }
 box(p,0,1.998,.023,r-l,.115,.161,0x89867b)
 box(p,0,1.956,.086,r-l,.036,.063,al)
 for(const y of [.864,1.125,1.205]){
  box(p,.038,y,.088,.078,.021,.055,0x95989b)
  if(y>1)box(p,.079,y,.123,.161,.026,.025,0xd6dbd7)
 }
 post(p,.148,1.165,.124,.016,.088,0xa3a6a5)
 // Preserve dimensions and the main colour blocks without guessing
 // unreadable copy or inventing a name for this entrance.
 sign(p,-.49,1.166,.008,.461,.312,'#455d91',g=>{
  const wash=g.createLinearGradient(0,.24,.42,.094)
  for(const [u,c] of [[0,'#b5554f'],[.28,'#975e70'],[.58,'#535b89'],[1,'#283d7c']])wash.addColorStop(u,c)
  g.fillStyle=wash;g.fillRect(0,0,.461,.312)
  g.fillStyle='#d6c8b1';g.fillRect(.015,.04,.125,.01)
  for(const y of [.105,.127,.15,.243,.267])for(let x=.03;x<.405;){
   const w=range(.025,.073)
   g.fillStyle=y<.2?'#c9d5dc':'#c6aab3'
   g.fillRect(x,y,w,y<.2?.013:.008);x+=w+.013
  }
 })
 sign(p,-.487,1.481,.009,.282,.205,'#ccd2cf',g=>{
  g.fillStyle='#878e97'
  for(let i=0;i<5;i++)g.fillRect(.046,.047+.021*i,.131+.034*Math.sin(i),.006)
 })
 for(const [y,w,h,c] of [[1.506,.108,.118,0xd1d5ce],[1.393,.213,.029,0x919b9e],
  [1.315,.13,.043,0x82a0a7],[1.236,.119,.078,0xe7c444],[1.147,.136,.091,0x355a82]]){
  box(p,.442,y,.003,w,h,.006,c)
 }
 // Yellow board at the left edge of the right sidelight.
 // The small slot below the yellow handle is open.
 const board=group(1.067,-.163,.077,0,p)
 board.scale.y=1.08
 const yellow=0xdcaa1f
 box(board,0,.238,0,.193,.434,.021,yellow)
 for(const s of [-1,1]){
  box(board,s*.078,.492,0,.036,.077,.023,0xe0b32a)
  box(board,s*.075,.042,.001,.041,.083,.021,0xc79719)
 }
 box(board,0,.544,0,.188,.043,.023,yellow)
 for(let k=0;k<3;k++)box(board,0,.367-.024*k,.012,.115-k*.016,.012,.002,0x725820)
 face(board,[[-.061,.119,.012],[.061,.119,.012],[0,.238,.012]],0x655527)
 face(board,[[-.045,.13,.013],[.045,.13,.013],[0,.213,.013]],yellow)
 seed=old
}
