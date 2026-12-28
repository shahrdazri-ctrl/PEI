// Street View source: Tandem trailer by the college (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ifgyJaTM-vsE-hBpCA65ng&heading=95&pitch=0&fov=39.59
// The west edge remains clear between the tandem trailer and the
// foundation. The white pickup faces the row of three blue lids.
{
 const trailer=group(400.297,.053,264.621,-.033,euston)
 const whiteMetal=0xe9ecea,trim=0xaaa6a1,tyre=0x262425
 parkCustom(trailer,'Tandem axle trailer',2.469,4.201,2.493,whiteMetal)
 builtVehicles.at(-1).subject='Tandem trailer by the college'
 box(trailer,0,.471,0,2.461,.201,4.167,trim)
 for(let i=-4;i<=4;i++){
  for(let j=0;j<4;j++)post(trailer,i*.261,.631+j*.124,-2.084,.012,.014,0x7a7169).rotation.x=pi/2
 }
 box(trailer,0,.824,0,2.441,.561,4.147,0xc6c3c0,'sheet')
 box(trailer,0,1.779,0,2.418,1.421,4.143,whiteMetal,'sheet')
 box(trailer,0,2.496,0,2.449,.092,4.191,trim)
 for(let s of [-1,1]){
  for(let t of [-1,1]){
   box(trailer,s*1.193,1.504,t*2.066,.087,2.012,.057,trim)
   box(trailer,s*1.126,2.516,t*2.11,.083,.044,.038,0xb04c26)
  }
  for(let z of [.337,1.009]){
   for(let [u,r,d,c] of [[1.191,.325,.215,tyre],[1.3,.198,.028,0xb6aba2],[1.325,.116,.037,0x6f685d]])
    part(trailer,tireGeo,s*u,.325,z,r,d,r,c).rotation.z=pi/2
   for(let i=0;i<6;i++)post(trailer,s*1.348,.325+.107*Math.cos(i*pi/3),z+.107*Math.sin(i*pi/3),.023,.041,0xbfa587).rotation.z=pi/2
  }
  box(trailer,1.242*s,.709,.649,.243,.082,1.449,trim)
  for(let j=0;j<4;j++)box(trailer,1.222*s,1.783,-1.68+j*.988,.017,1.398,.012,0xd1d1c8)
  beam(trailer,[s*.896,.388,-2.061],[0,.286,-3.037],.045,iron)
 }
 box(trailer,1.239,1.423,-.914,.06,1.854,.994,trim)
 box(trailer,1.277,1.419,-.915,.042,1.768,.891,whiteMetal)
 for(let y of [.714,1.417,2.198])box(trailer,1.297,y,-1.343,.046,.063,.165,iron)
 box(trailer,1.314,1.337,-.597,.038,.203,.081,iron)
 post(trailer,0,.264,-2.934,.048,.481,iron)
 box(trailer,0,.039,-2.93,.301,.067,.248,0x77716b)
 recordParcel(trailer,0,-2.581,.673,.951,false,2)
 sign(trailer,0,1.403,-2.099,.426,.642,'#ded6ca',(g,t)=>{
  for(let [i,word] of ['NO','PARKING','LOADING','ZONE'].entries()){
   g.fillStyle=i<2?'#bb4239':'#eaded6';g.fillRect(0,i*.151,.426,.151)
   t(word,.213,.078+i*.151,.101,.388,i<2?'#f2f0df':'#ae4539')
  }
 },pi)
 car(403.868,-263.662,.025,0xd9dedc,2,euston)
 cars.at(-1).subject='White pickup at college bins'
 const cover=group(403.798,0,260.783,.025,euston)
 box(cover,0,1.126,0,1.472,.474,.089,0x353234)
 box(cover,0,1.126,-.057,.281,.081,.025,0x514b51)
 for(let x of [-.54,-.22,.102,.415])box(cover,x,1.353,.124,.093,.072,.284,0x292932)
 box(cover,0,1.32,.092,1.476,.042,.267,0x3c3941)
 for(let x of [-.493,.453])box(cover,x,1.017,-.06,.034,.607,.029,0x1c1d1f)
 // Black lamp on a cylindrical concrete footing near the west curb.
 const lamp=group(395.016,0,257.043,0,euston)
 lamp.scale.y=.861
 post(lamp,0,.271,0,.282,.556,0xa59e93,'cement')
 post(lamp,0,2.448,0,.079,4.238,iron)
 for(let [y,r,h] of [[.586,.186,.141],[.848,.124,.487],[1.082,.143,.061],[4.321,.153,.142],[4.501,.17,.042],[5.051,.287,.099],[5.138,.211,.086],[5.222,.102,.081]])post(lamp,0,y,0,r,h,0x363334)
 part(lamp,new T.SphereGeometry(1,12,8),0,4.762,0,.248,.381,.248,0xf5deb2,'lamp')
 for(let i=0;i<6;i++){
  const pt=(r,h)=>[r*Math.cos(i*pi/3),h,r*Math.sin(i*pi/3)]
  beam(lamp,pt(.141,4.386),pt(.269,4.793),.021,iron)
  beam(lamp,pt(.269,4.793),pt(.252,5.047),.021,iron)
 }
 luminaire(lamp,0,4.768,0)
 recordParcel(lamp,0,0,.553,.553,false,2)
}
