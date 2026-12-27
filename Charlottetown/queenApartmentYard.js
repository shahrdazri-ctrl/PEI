// Street View source: Blue trampoline beside Queen (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=AoyzmMLj5pr9K7bqlp-24g&heading=255&pitch=9&fov=59.72
// The side entrance is visible from Queen Street between the blue
// apartment and the maple. The service drive is separate from Maloney.
{
 const save=seed
 seed=9428364
 const lane=group(-38.519,0,-.05,.071)
 patch(lane,0,-22.053,6.414,59.582,0xd6c8b9,'lane',.023)
 box(street,-38.31,.012,-6.124,8.117,.071,1.486,0xb7afa7,'cement')
 for(let k=-2;k<=2;k++)patch(street,-38.31+1.606*k,-6.124,.013,1.477,0x807a6f,'plain',.049)
 for(let j=0;j<18;j++)box(lane,-3.832,.008,4.637-j*1.487,1.214,.068,1.481,0xbbad9d,'cement')
 // Concrete slabs lead past the two vehicles. At the end, they angle
 // around the parked cars to the white side door under the eave.
 const path=group(-27.63,0,4.655,.076)
 for(let j=0;j<13;j++)box(path,0,.014,-.77-1.453*j,1.242,.083,1.436,0xb4ac9d,'cement')
 for(let j=0;j<3;j++)box(path,-.693-j*.873,.016,-19.264,.865,.085,1.141,0xbfb9a9,'cement')
 patch(lane,6.344,-8.172,6.524,10.286,0xc0b7a8,'lane',.0214)
 patch(lane,-5.551,-23.19,4.73,13.028,0xb6aba1,'lane',.021)
 patch(lane,-10.662,-23.223,6.176,4.739,0xb9ae9f,'lot',.024)
 car(-32.596,7.229,-1.48,0xaa2026,3).userData.vehicle.subject='Red hatchback beside the apartment path'
 car(-32.286,11.097,-1.504,0x1c1e27,0).userData.vehicle.subject='Black car behind the red hatchback'
 car(-49.57,22.499,-1.542,0xd2d5d7,1).userData.vehicle.subject='Silver crossover across the lane'
 // Low picnic bench under the side windows
 const bench=group(-27.053,0,-11.416,-.081)
 for(let i of [-1,1]){
  for(let j=-1;j<=1;j++)box(bench,0,.487,i*.812+j*.089,1.901,.054,.083,0x8f7963,'wood')
  box(bench,i*.671,.394,0,.081,.087,1.894,0x685543,'wood')
  for(let d of [-1,1])box(bench,i*.671,.358,d*.396,.086,.885,.129,0x907455,'wood').rotation.x=-d*.587
 }
 for(let j=-3;j<=3;j++)box(bench,0,.785,j*.124,1.94,.074,.118,0x997958,'wood')
 post(bench,-.581,.917,.126,.162,.19,iron)
 for(let j=0;j<4;j++)post(bench,-.135+j*.193,.931,.027,.064,.199,[0xf0d046,0xad361f,0x996139,0x496b82][j])
 // Blue edge pad, safety uprights, dark mesh and two balls. The exact
 // mesh weave is estimated from the edge of the enclosure.
 const q=group(-22.662,0,-10.704,.25)
 const disk=new T.CylinderGeometry(1,1,1,36)
 part(q,disk,0,.842,0,2.051,.061,2.051,0x25292c)
 part(q,new T.TorusGeometry(2.034,.141,7,38),0,.862,0,1,1,.561,0x214da6).rotation.x=pi/2
 shade(q,0,0,6.07,6.07)
 const at=(a,y,r=1.957)=>[Math.sin(a)*r,y,Math.cos(a)*r]
 for(let i=0;i<8;i++){
  const a=i*pi/4,b=a+pi/4
  post(q,...at(a,1.24,2.017),.029,2.48,0x929996)
  post(q,...at(a,2.468,2.017),.042,.058,0x1a1f21)
  beam(q,at(a,2.445,2.017),at(b,2.445,2.017),.015,0x1e2224)
  if(!(i%2))beam(q,at(a,.04,2.017),at(b,.04,2.017),.023,0x717981)
  if(i===5)continue
  face(q,[at(a,.869),at(a,2.443),at(b,2.443),at(b,.869)],0x131622,'chain')
 }
 const globe=new T.SphereGeometry(1,14,10)
 part(q,globe,-.722,1.145,.552,.267,.267,.267,0x81332d)
 part(q,globe,.893,1.054,.166,.197,.197,.197,0x27527a)
 // Small blue wading pool in the shade below the net
 for(let j=0;j<3;j++)part(q,new T.TorusGeometry(.943,.08,6,24),-.526,.105+j*.142,.26,1,1,1,[0x427886,0x5891b4,0x86c6d6][j]).rotation.x=pi/2
 seed=save
}
