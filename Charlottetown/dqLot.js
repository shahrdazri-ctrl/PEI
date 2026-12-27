// Street View source: Dairy Queen (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=QQ5d7200szsvC-WR26Ytdw&heading=244&pitch=1&fov=78.73
{
 const stone=0xb7a292, paint=0xeae2ce
 apronLot(p,-65.716,-41.321,-57.991,-8.521,0xb9ab9e,'washed',.0211)
 apronLot(p,-49.989,-32.61,-57.994,-46.437,0xc2bcb4,'washed',.0224)
 apronLot(p,-65.327,-28.182,-74.81,-57.85,0xada19a,'washed',.0216)
 // Two parallel rows separated by a wide aisle
 stallRow(p,-48.319,-52.994,10,2.797,5.426,-pi*.5,paint)
 stallRow(p,-48.116,-24.983,5,2.966,5.631,-pi*.5,paint)
 for(let [u,n] of [[-50.999,9],[-17.973,3]])stallRow(p,-62.802,u,n,2.74,5.916,-pi*.5,paint)
 for(let [z,x] of [[-51.579,-61.347],[-25.442,-61.178]]){
  planter(p,-63.339,z,4.311,.962,0x8f816e)
  rectangularLamp(p,x,z,6.644,-pi*.5,0xa2a3a4)
  box(p,x,.311,z-.454,.713,.542,.157,0xe3ad3d)
 }
 for(let z of [-23.617,-20.031,-56.979,-53.721])egress(p,-63.152,z,z===-23.617||z===-56.979?pi*.5:-pi*.5,2.857,0xe2b248)
 ribbon(p,-65.517,-18.918,-59.779,-18.918,.334,0xe0aa37,'plain',.051)
 ribbon(p,-64.037,-58.008,-38.141,-58.008,.214,0xd3a858,'plain',.049)
 park(p,-48.269,-51.759,pi*.492,0xe7e5e1,0)
 park(p,-48.179,-48.964,pi*.482,0x84746a,1)
 park(p,-62.667,-46.775,-pi*.468,0x383d46,1)
 park(p,-37.576,-56.461,-pi*.431,0x252523,2)
 box(p,-40.763,.08,-58.339,32.189,.168,.543,0xb49767,'cement')
 for(let j=0;j<26;j++)plant(p,range(-57.696,-34.321),range(-58.648,-58.186),range(.071,.228),range(.211,.674),pick([0x796536,0x816f45,0x777639]))
 // The pole in front of the blue band sits just in front of the sidewalk.
 utility(p,-67.121,-30.069,10.877,false,false)
 permitSign(p,-67.296,-30.067,-pi*.5,true)
 utility(p,-67.573,-74.522,11.057,true,false)
 powerRun(p,[[-59.418,11.693,11.306,null],[-67.121,-30.069,10.877,null],[-67.573,-74.522,11.057,null]],[6.974,7.46,9.912,10.413],.454)
}
