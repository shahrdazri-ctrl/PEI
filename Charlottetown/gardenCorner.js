// Street View source: Blue shingle gable (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=flBKWPXtNIsltK8DaDAaCA&heading=155&pitch=0&fov=100
{
 const save=seed
 seed=251186
 // A two-way corner observation. Match the Queen Street front to the end gable visible from Eden.
 const blueGable=frontage(eden,18.21,8.55,7.45,9.12,4.63,2.76,0x98a9b9,false,0x999ba0,.38)
 for(let i of [-1,1]){
  pane(blueGable,i*1.47,2.22,.01,.817,1.461)
  pane(blueGable,i*1.47,i===1?4.88:5.05,0,.867,i===1?1.432:1.08)
  drain(blueGable,i*3.72,4.68)
 }
 pane(blueGable,0,6.46,0,.424,.54)
 meterRail(blueGable,0,1.89,3,6.29)
 // INCLUDE queen440
 chimney(gray,-.49,7.01,-4.5,1.08)
 let rear=group(-3.731,0,-4.56,-pi/2,blueGable)
 for(let x of [-2.13,.06,2.28])pane(rear,x,4.03,0,1.19,.52,2)
 let addition=group(.62,0,1.72,0,rear)
 house(addition,6.18,1.9,3.09,.62,0x85919a,true,0xb6b5b0)
 pane(addition,-2.39,2.3,0,.791,.83)
 pane(addition,1.63,2.08,0,1.28,1.01,2)
 apronLot(eden,22,28.53,4.61,23.39,0xbab4a9)
 park(eden,25.26,10.31,-.06,0x393c43,1)
 park(eden,25,15.66,pi,0x473539,0)
 permitSign(eden,23.08,5.66,.94*pi)
 // White gambrel, tiny half-height windows and attached dormered section.
 let whiteCorner=group(15.59,0,-6.13,0,eden)
 let east=group(-4.12,0,-3.47,-pi*.5,whiteCorner)
 gambrel(east,6.94,8.24,3.62,3.131,0xe9e8de,0xb3b1a7,.374,.696)
 pane(east,1.01,5.08,0,.86,1.31)
 pane(east,1.41,1.97,0,1.17,1.33,2)
 door(east,-.28,.44,0)
 for(let d of [-1.23,1.57])pane(whiteCorner,d,2.62,0,.761,.53,2,white,true)
 drain(whiteCorner,4.04,3.61)
 const opposite=group(4.13,0,-3.47,pi/2,whiteCorner)
 for(let x of [-1.16,1.24])pane(opposite,x,4.94,.01,.652,1.19)
 door(opposite,.28,.27,0)
 pane(opposite,1.72,2.14,0,.921,1.007)
 pane(opposite,-.87,2.14,0,.759,1.02)
 box(opposite,1.73,1.45,.08,.33,.298,.14,0x494846)
 let wing=group(0,0,-6.71,0,opposite)
 house(wing,6.31,5.88,3.63,2.91,0xdbd9cb,true,0xb2afa8)
 let dormer=group(0,0,-.047,0,wing)
 box(dormer,0,4.44,-1.07,1.67,1.82,2.03,0xece9dd,'side')
 box(dormer,0,5.43,-1.19,2.039,.144,2.88,0xdad3c6).rotation.x=.094
 pane(dormer,0,4.7,0,.923,1.132)
 let porch=group(.67,0,1.89,0,wing)
 house(porch,5.13,2.22,3.16,.41,0xe2e0d7,true,0xa3a099)
 pane(porch,-1.47,1.81,0,.846,1.183)
 door(porch,1.39,.246,0)
 stackCones(street,236.47,10.91,2.44,9.07)
 plant(eden,11.33,-5.67,2.11,2.06)
 plant(street,240.37,11.78,2.31,2.58)
 plant(eden,10.2,-6.78,1.8,2.52)
 // A STOP sign faces westbound drivers on Eden.
 signPost(eden,6.94,-4.16,pi/2,'EDEN');cornerStop(eden,7.25,-4.18,pi/2)
 apronLot(eden,20,35.73,-3.27,-22.27,0xf0ddbd,'cement',.016)
 apronLot(eden,20.4,24.25,-3.31,-17.55,0xc8bda4,'lot',.019)
 apronLot(eden,27.82,34.22,-3.3,-19.94,0xc9c0ae,'lot',.019)
 for(let d of [27.62,31.35,34.44])patch(eden,d,-11.81,.6,15.75,0xe2d7b9,'grass',.021)
 park(eden,22.42,-10.13,-pi+.062,0xb5b9b9,2)
 park(eden,29.82,-12.71,pi+.09,0x343844,0)
 park(eden,32.88,-11.18,.092,0x929caa,0)
 stackCones(eden,35.21,-11.02,1.93,8.56)
 fence(eden,35.98,-4.36,35.98,-23.91,1.31,0x8d7f70)
 for(let i=0;i<5;i++)container(eden,35.39,-5.1-i*.83,i===1||i===4?0x374e32:0x373a42)
 seed=save
}
