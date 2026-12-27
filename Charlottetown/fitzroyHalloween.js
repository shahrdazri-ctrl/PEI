// Street View source: Hanging bats at 224 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=128&pitch=-1&fov=30.21
// The entrance on its own has hanging bats, black silhouettes, three
// small white shapes beside the rail and gourds on the lower step.
{
 const indigo=0x171722,lavender=0xa796dc
 const orb=new T.SphereGeometry(1,10,7)
 function web(x,y,z,r){
  part(e,orb,x,y,z,r*.42,r*.626,r*.26,indigo)
  for(let s of [-1,1])for(let j=0;j<4;j++){
   const t=j*.57-.866,a=[x,y+t*r*.34,z],b=[x+s*r*.772,y+t*r*.78+.03,z+.01],c=[x+s*r*(1.007-.157*Math.abs(t)),y+t*r*1.206-.037,z-.029]
   beam(e,a,b,.007,0x343448)
   beam(e,b,c,.007,0x343448)
  }
  for(let s of [-1,1])part(e,orb,x+r*s*.109,y+.017,z+r*.23,.009,.014,.009,trim)
 }
 for(let x of [-.546,.52]){
  const low=x<0?1.451:1.522
  const thread=k=>[x*k,1.752-.12*Math.sin(pi*k)+.196*k,.644+.081*k]
  for(let k=0;k<7;k++)beam(e,thread(k/7),thread((k+1)/7),.009,ink)
  beam(e,[x,2.043,.723],[x,low,.74],.005,ink)
  web(x,low,.711,.147)
  web(x*.55,1.723,.679,.094)
  for(let i=0;i<3;i++){
   const wing=group(x+.083*i-.082,1.453+.104*i,.807,.15,e)
   wing.rotation.z=(x<0?-.403:.295)+.124*i
   for(let s of [-1,1]){
    const color=i%2===0?lavender:indigo
    face(wing,[[0,.052,.002],[s*.139,.066,-.021],[s*.119,-.031,.022],[s*.089,-.013,.019],[s*.059,-.045,.007],[0,-.068,.007]],color)
    part(wing,orb,s*.019,.009,.023,.026,.047,.033,color)
   }
  }
 }
 for(let [x,h,turn] of [[-1.461,.327,-.171],[-1.309,.423,.023],[-1.171,.296,.17]]){
  const g=group(x,-.331,.937,turn,e)
  part(g,orb,0,h*.551,0,h*.258,h*.485,h*.16,0xecf0ff)
  for(let s of [-1,1]){
   part(g,orb,s*h*.09,h*.721,h*.144,.017,.031,.008,indigo)
   part(g,orb,s*h*.229,h*.456,-.011,.038,h*.176,.038,0xe4e8f6).rotation.z=s*.645
  }
  part(g,orb,0,h*.507,h*.159,.019,.034,.008,0x303443)
 }
 pumpkin(e,-.523,-.167,1.238,.082)
 pumpkin(e,-.414,-.175,1.298,.051)
 part(e,orb,-.425,-.117,1.173,.06,.056,.054,0xdad9b9)
 const pane=low[0]
 part(pane,orb,.002,1.449,.146,.102,.094,.012,0xbd7237)
 part(pane,orb,.002,1.583,.152,.084,.073,.012,0x49413a)
 for(let s of [-1,1])face(pane,[[.071*s,1.592,.154],[.073*s,1.687,.153],[.006*s,1.62,.158]],ink)
 const stake=group(-7.505,.829,.517,0,q)
 box(stake,0,.156,0,.017,.372,.012,ink)
 part(stake,orb,0,.304,.033,.17,.152,.015,0xba541e)
 for(let x of [-.051,.051])part(stake,orb,x,.322,.051,.023,.032,.015,0x282230)
}
