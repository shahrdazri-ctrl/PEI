// Street View source: Step above the ADL entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=283&pitch=17&fov=89.7
// White cladding reaches the Fitzroy sidewalk in two steps. The red
// metal return above the shorter section is visible from the east.
const south=group(174.201,0,111.511,-.0107,p)
{
 const tall=9.997,width=14.806
 box(south,tall*.5,5.066,-2.831,tall,10.35,5.116,0x686366)
 box(south,width*.5,3.052,-2.865,width,6.402,5.129,0x767378)
 box(south,width*.5,.439,-.111,width,1.114,.173,0x505368,'cement')
 skin(south,0,5.031,.991,3.517)
 skin(south,0,width,3.518,6.635)
 skin(south,0,tall,6.636,10.674)
 box(south,tall*.5,10.435,-.139,tall,.441,.158,zinc)
 box(south,tall*.5,10.613,.011,tall+.03,.14,.071,zinc)
 box(south,tall*.5,10.686,-.06,tall+.051,.053,.236,lip)
 box(south,.017,5.837,-.017,.074,9.731,.128,lip)
 box(south,2.448,1.021,-.006,4.897,.061,.083,0xc2c6cc)
 box(south,tall,8.671,-.077,.102,4.067,.245,zinc)
 box(south,(tall+width)*.5,6.631,-.021,width-tall,.153,.168,lip)
 box(south,width-.014,5.12,.016,.085,3.126,.074,lip)
 box(south,tall*.5,10.235,-2.79,tall-.188,.109,5.327,0x818187,'roof')
 box(south,tall+2.404,6.237,-2.87,4.853,.158,5.237,0x747779,'roof')
 const upperSide=group(9.967,0,-.187,pi*.5,south)
 skin(upperSide,0,4.63,6.248,10.313,red,false)
 box(upperSide,2.345,10.354,.016,4.825,.146,.171,0xc7cbcf)
 box(upperSide,2.345,10.265,.028,4.797,.028,.152,steel)
 const step=group(10.053,0,-4.781,0,south)
 box(step,2.615,8.191,-.832,5.225,4.262,1.427,0x873235)
 skin(step,0,5.227,6.283,10.326,red,false)
 box(step,2.631,10.352,.045,5.266,.154,.156,0xc7cbcf)
 box(step,2.627,10.254,.045,5.248,.041,.148,steel)
 // Small gooseneck mounts at the parapets. On the white face the
 // round end sits below the arm and looks out toward the pole.
 for(let [q,x,y] of [[south,3.264,9.883],[upperSide,3.389,10.01]]){
  box(q,x,y,.059,.201,.103,.108,steel)
  beam(q,[x,y,.048],[x,y-.051,.237],.026,0xb3b7bb)
  const head=group(x,y-.097,.223,0,q)
  head.rotation.x=.617
  post(head,0,0,0,.066,.129,0xe7e5e3).rotation.x=pi*.5
  post(head,0,0,.068,.057,.018,0x3e4650).rotation.x=pi*.5
  post(head,0,0,.08,.034,.012,0x1a2c38,'glass').rotation.x=pi*.5
 }
}
// The blue fascia and the stone inset continue across this wall.
// INCLUDE adlFascia
// INCLUDE adlVeneer
// INCLUDE adlLetters
// INCLUDE adlReceiving
// INCLUDE adlLanding
// INCLUDE adlBank
