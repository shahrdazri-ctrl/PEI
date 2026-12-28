// Street View source: Long grey SUV by the Fitzroy crossing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=C0iPH-HJL9LmnEvwVtqcbg&heading=282&pitch=-5&fov=25.8
// Large grey vehicle at the curb. Its front axle sits a little closer
// to the kerb than the rear. Keep the chrome strip behind the back door
// distinct from the blacked-out rear quarter and the four rear lamps.
{
 const park=group(298.196,.038,118.509,-1.644,euston)
 const paint=0x626974,glint=0x798390,low=0x353d48
 const belt=z=>1.168-.022*z-.139*softstep(.966,2.355,z)+.009*Math.cos(z*2.4)
 const spec={
  paint,glint,low,belt,glass:0x202939,
  tail:[-2.217,-2.459],toe:[2.222,2.492],sill:.261,rocker:.36,
  half:z=>.971-.014*(z/2)**2-.059*softstep(1.666,2.23,Math.abs(z)),
  flank:(y,z,d)=>-.026*softstep(.721,.358,y)+.015*Math.exp(-((d-.081)**2)/.002)
    -.029*Math.exp(-((y-.48-.022*z)**2)/.006)+.012*softstep(.452,.283,y),
  axles:[-1.454,1.463],radius:.376,track:.827,wheelWidth:.253,alloy:.241,rim:.034,
  metal:0xacb0b7,spokes:Array.from({length:5},()=>[.011,.062,.022,true]),
  nose:.991,top:[-2.052,.266],archTop:u=>1.661+.044*Math.sin(pi*u)-.022*u,
  roofWidth:u=>.744-.023*u+.019*Math.sin(pi*u),backSweep:.062,crown:.033,
  glassEdge:[.061,.949,.034,.965],spoiler:.157
 }
 parkCustom(park,'Long grey SUV at the Fitzroy crossing',1.95,4.95,1.84,paint)
 shade(park,0,0,2.88,6.25)
 shade(park,0,0,2.38,5.68)
 const kit=shopCoachwork(park,spec)
 const {panel,cord,blend,side,end,stripe,bead,seal,black,silver,bright,lamp,red}=kit
 const {pane,contour,rail,aerial,mirror,handle,cut}=shopCanopy(park,spec,kit)
 aerial(.102,.087)
 for(let s of [-1,1]){
  // The wrap at the back of the side glass also carries the silver
  // hockey-stick shaped divider in front of the rear load space.
  pane(s,[[-2.205,.026,.05],[-2.104,.018,.573],[-2.018,.009,.947],[-1.34,.012,.927],
    [-1.221,.044,.85],[-1.158,.157,.719]],0x1c2431)
  pane(s,[[-1.176,.089,.367],[-1.088,.093,.883],[-.26,.102,.886],[.286,.109,.881],
    [.371,.104,.721],[.922,.073,.105]],seal,'plain',.009)
  pane(s,[[-1.105,.135,.157],[-1.066,.112,.817],[-.997,.103,.853],[-.401,.112,.878],
    [-.317,.129,.63],[-.273,.138,.182]],0x242c3a)
  pane(s,[[-.224,.152,.281],[-.183,.127,.877],[.205,.122,.864],[.318,.116,.759],
    [.658,.116,.339],[.832,.107,.116]],0x344252)
  const separator=[[-1.313,.021],[-1.204,.068],[-1.169,.711],[-1.109,.928],[-.336,.932],[.266,.912],[.899,.084]]
  contour(s,separator,.023,bright)
  contour(s,[[-2.177,.019],[-1.374,.041],[-.372,.07],[.88,.053]],.019,silver)
  contour(s,[[-.288,.144],[-.36,.879]],.036,black)
  contour(s,[[-1.031,.121],[-1.041,.832]],.017,black)
  rail(s,.044,.966,.039,.021,silver)
  mirror(s,.774,low,true)
  for(let z of [-1.014,.062])handle(s,z,belt(z)-.154,low)
  cut(s,[[.876,belt(.876)],[.859,.986],[.862,.554],[.8,.393],[-1.014,.392]])
  cut(s,[[-.264,belt(-.264)],[-.277,.973],[-.263,.39]])
  cut(s,[[-1.207,belt(-1.207)],[-1.217,.897],[-1.069,.673],[-.975,.4]])
  cord(t=>{
   const z=blend(-1.025,1.011,t)
   return side(s,z,.369+.027*t,.016)
  },22,.015,silver)
  panel(10,2,(u,t)=>side(s,-1.023+2.049*u,.279+.071*t,.023),0x424850,'clearcoat',s>0)
 }
 // INCLUDE hashemSUVTrim
}
