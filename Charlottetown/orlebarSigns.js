// Street View source: Stop at Orlebar (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=CR1jFefq7EGxwf8p7Es1Ew&heading=155&pitch=-6&fov=99.32
// The stop is strapped to the lamp pole. Two yellow guards run down
// to the edge of the walk from the existing 225 Euston corner pole.
{
 const save=seed
 seed=298904
 powerRun(root,[[-423.09,596.71,9.896,null],[-414.654,598.439,9.381,true],[-389.831,597.785,11.228]],
  [7.058,7.447,8.154,10.234],.492,1)
 cornerStop(group(0,.287,0,0),-414.498,598.439,pi*.5,true)
 for(let [x,z,h] of [[-420.404,598.685,8.74],[-419.33,598.488,8.31]]){
  beam(root,[x,.078,z],[-423.09,h,596.71],.011,iron)
  beam(root,[x,.099,z],[x+(-423.09-x)*.275,h*.275,z+(596.71-z)*.275],.041,0xe3ae38)
 }
 signPost(root,-417.612,608.293,.044,'EUSTON','ORLEBAR',-1.297)
 for(const [x,z] of [[-407.268,606.844],[-375.932,603.913]]){
  const q=group(x,0,z,-2.83)
  post(q,0,1.172,0,.027,2.346,0xb7b4a7)
  box(q,0,2.196,0,.323,.472,.026,0x96978e)
  sign(q,0,2.196,.018,.315,.46,'#edeae2',(g,t)=>{
   t('P',.158,.162,.202,.193,'#262629')
   g.lineWidth=.026
   g.strokeStyle='#b22824'
   g.beginPath()
   g.arc(.157,.159,.124,0,tau)
   g.moveTo(.066,.068)
   g.lineTo(.247,.251)
   g.stroke()
   t('↔',.158,.361,.112,.231,'#a53737')
  })
 }
 tree(-410.236,-607.65,11.304,4.949,0x608038,28,1.51)
 tree(-399.757,-608.322,6.229,2.433,0x647f34,18,.683)
 tree(-375.248,-604.719,8.935,3.596,0x556d28,26)
 plant(root,-375.532,605.118,.86,1.132,0x647638)
 seed=save
}
