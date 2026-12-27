// Street View source: Lane toward the red apartments (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=rbUwgPF3Xun4_1FzV25OtQ&heading=241&pitch=3&fov=71.6
// Looking between the two maples from Queen. The strip of pavement
// continues up to the recessed entrance, beside the grey apartment.
{
 const save=seed
 seed=202551
 // Grade inferred from the relative heights of the parked cars and
 // entrances. The far side of the planted bank is out of view.
 function grade(x,z){
  const slope=softstep(-24,-83,z)*2.181
  const wing=.965*softstep(-29,-43,z)*softstep(-42,-49,x)
  const margin=softstep(-71,-61,x)*softstep(-14,-27,x)*softstep(-113,-101,z)
  return .01+margin*Math.max(slope,wing)
 }
 gardenSurface(root,-71,-14,-113,-24,(x,z)=>[grade(x,z),.119,0,.117],.816)
 const drive=(x,z)=>grade(x,z)+.014
 function pave(x,z,u,t,width,col,material='lane',h=drive){
  const l=Math.hypot(x-u,z-t),n=Math.ceil(l*.7)
  function edge(i,s){
   let a=x+(u-x)*i/n+(z-t)*width*.5*s/l,b=z+(t-z)*i/n+(u-x)*width*.5*s/l
   return [a,h(a,b)+.004,b]
  }
  for(let j=0;j<n;j++)face(root,[edge(j,-1),edge(j,1),edge(j+1,1),edge(j+1,-1)],col,material)
 }
 pave(-40.231,-24.124,-43.836,-79.498,6.409,0xd2c8bd)
 pave(-36.227,-39.394,-37.223,-76.708,8.9,0xb7aba0,'lot',(x,z)=>grade(x,z)+.01)
 pathSlope(root,-44.73,-40.215,-47.28,-78.455,1.628,(x,z)=>grade(x,z)+.046,'cement',0xcdbdac,27)
 pathSlope(root,-47.24,-78.422,-42.278,-78.555,1.726,(x,z)=>grade(x,z)+.045,'cement',0xcdbdac,4)
 // Three visible parked cars. Small changes in pitch follow the grade.
 for(let [x,z,a,col,suv] of [[-35.979,-48.735,1.622,0x6e7374,0],[-36.616,-53.556,1.64,0x25282a,0],[-36.986,-56.62,-1.493,0x262b33,1]]){
  const parking=group(x,grade(x,z),z)
  parking.rotation.x=.054
  car(0,0,a,col,suv,parking).userData.vehicle.subject='Parking beside the recessed entry'
 }
 const wing=group(-55.87,.974,-43.12,.028)
 box(wing,0,-.682,-13.066,14.886,1.408,26.122,0x978d87,'cement')
 house(wing,14.89,26.128,9.161,1.372,0xc0c9ce,true,0x73797c)
 const side=group(7.45,0,-13.066,pi/2,wing)
 for(let y of [1.385,4.325,7.261]){
  for(let x of [-1.141,3.628])pane(wing,x,y+.376,.011,.62,.917,1)
  for(let x of [-9.747,-6.981,3.237,9.714])pane(side,x,y,.04,1.645,1.42,2)
 }
 for(let x of [-7.218,7.228])drain(wing,x,9.064)
 door(side,-1.361,1.288,.161)
 box(side,-1.36,2.88,.992,3.224,.19,2.191,white)
 for(let x of [-2.796,.12])box(side,x,1.633,1.881,.165,2.508,.165,white)
 // Timber cart enclosure and hose reel on the blue building.
 const binYard=group(-34.523,grade(-34.523,-33.3),-33.3,-.039)
 for(let j=0;j<15;j++){
  box(binYard,-1.026+.147*j,.778,0,.131,1.547,.046,0x969284,'wood')
  box(binYard,-1.021,.778,-.147*j,.061,1.565,.127,0x99927f,'wood')
 }
 for(let y of [.353,1.118])box(binYard,0,y,-.062,2.218,.101,.074,wood)
 for(let j=0;j<5;j++)part(binYard,new T.TorusGeometry(.281,.032,6,19),.776,.712,.118+j*.049,.793+j*.026,1.003+j*.044,1,0x3b5726)
 box(binYard,-1.453,.504,-.11,.564,.896,.596,0x475934)
 box(binYard,-1.45,.967,-.109,.607,.069,.657,0x566548)
 for(let x of [-1.674,-1.245])post(binYard,x,.124,.14,.11,.094,iron).rotation.z=pi/2
 // Service drop in front of the grey building. The wire crosses the
 // open view just below the green roof.
 const mast=[-46.819,8.639,-40.27]
 post(root,mast[0],4.544,mast[2],.129,8.778,0x807565,'barkpole')
 post(root,-47.366,4.773,-59.571,.136,9.491,0x817263,'barkpole')
 serviceLine(root,[-47.366,9.072,-59.571],mast,.439,.023)
 serviceLine(root,mast,[-33.974,6.879,-28.494],.671,.026)
 serviceLine(root,[-51.18,7.984,6.79],mast,.969,.024)
 beam(root,[-46.875,7.734,-40.324],[-45.128,.505,-39.677],.012,iron)
 beam(root,[-45.644,2.602,-39.841],[-45.128,.505,-39.677],.036,0xe8c978)
 tree(-50.818,37.862,11.746,2.956,0x435a2e)
 fir(-48.919,35.48,2.241,12.006,0x3b543b)
 for(let j=0;j<5;j++)bush(-49.431-j*.267,25.148+j*1.161,1.214,1.448,0x3a532d)
 // Dense foliage behind the teal gable closes the gap to the grey wing.
 fir(-65.612,26.772,2.888,9.36,0x324425)
 tree(-62.241,32.872,9.417,4.446,0x586628)
 for(let k=0;k<6;k++)bush(-67.318+2.318*k,29.761+1.314*Math.sin(k),1.938,2.729,0x49592c)
 // Teal gable seen to the left from 407 Queen. The lower red curtain,
 // round attic grille, timber screen and gravel driveway are distinct.
 const q=group(-65.182,0,-9.171,.022)
 house(q,8.14,12.5,3.274,2.617,0xeee3d3,false,0x446c64,.5,'tin')
 pane(q,-2.004,1.996,.04,1.94,1.421,3)
 pane(q,2.175,1.984,.04,.753,1.413)
 for(let j=-1;j<=1;j++){
  const x=-2.004+j*.642
  for(let k=0;k<6;k++)box(q,x+(k-2.5)*.081,2.087,.152,.078,1.067,.008,k%2?0x682126:0x792c39)
  box(q,x,1.999,.164,.624,.049,.038,white)
 }
 post(q,0,4.969,.056,.248,.113,white).rotation.x=pi/2
 for(let k=-3;k<=3;k++)box(q,0,4.971+.053*k,.126,Math.sqrt(.17-.011*k*k),.024,.028,0xa6a299)
 door(q,.452,.714,.033)
 box(q,.456,2.102,.194,.63,.92,.023,0x79323b,'glass')
 lightFixture(q,1.145,2.616)
 deck(q,.435,1.792,.697,1.578,0x88725d,true,4)
 fence(q,-1.482,1.532,.489,1.532,1.375,0x96826b)
 drain(q,-3.929,3.268);drain(q,3.947,3.268)
 for(let x of [3.214,3.609]){
  post(q,x,1.363,.167,.023,2.141,iron)
  post(q,x,1.462,.241,.177,.13,0x554e46).rotation.x=pi/2
 }
 const end=group(4.077,0,-6.251,pi/2,q)
 for(let x of [-4.847,-2.347,1.347,4.39])pane(end,x,2.015,.008,.748,1.492)
 for(let x of [-68.546,-67.148,-63.241,-62.162])bush(x,7.107,.788,.841,0x686337)
 fir(-66.514,7.663,.517,2.124,0x53532a)
 // The drive widens at the apron. Its irregular edge is a gravel
 // field with worn tracks, not a rectangular parking slab.
 gardenSurface(root,-62.225,-52.24,-21.023,7.065,(x,z)=>{
  const xx=x+58.743-.167*(z+5.318)
  const e=Math.abs(xx)-1.828-.381*softstep(2.58,6.48,z)
  const gravel=softstep(.284,-.081,e+.086*Math.sin(7*z+x))
  return [.017+.011*Math.sin(3.287*x+z),gravel,0,.236+.643*softstep(.464,0,Math.abs(Math.abs(xx)-.805))]
 })
 car(-58.2,4.23,pi-.06,0x191b20,4).userData.vehicle.subject='Teal roof and dark minivan'
 fence(root,-54.435,1.635,-55.331,-22.426,.704,0xcdccba)
 for(let j=0;j<16;j++)bush(-54.747-j*.05,1.452+j*1.376,range(.914,1.512),range(1.537,2.446),pick([0x717b31,0x6b7334,0x636d2b]))
 for(let x of [-48.321,-47.07])box(root,x,1.162,.134,.109,2.313,.111,0xe3e2d6)
 post(root,-47.533,.045,-6.217,.488,.089,0x64823f)
 gardenFringe(root,[-54.115,.218],[-54.824,-18.531],.752,.376,481,[0x656826,0x767136,0x787944])
 seed=save
}
