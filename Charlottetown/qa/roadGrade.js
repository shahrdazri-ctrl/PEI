// Spot checks for the east Fitzroy vertical fit. Use the same Three.js
// Object3D and transforms as the moving traffic in the viewer.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { Object3D, Vector3 } from 'three'
import { createRoadGrade } from '../src/roadGrade.js'

const profile=JSON.parse(readFileSync(new URL('../assets/fitzroy-grade.json',import.meta.url)))
const terrain=createRoadGrade(profile)
const {start,end,gradient,origin:[x0,z0,angle]}=profile
const c=Math.cos(angle),s=Math.sin(angle)
const world=(u,v=122)=>[x0+u*c+v*s,z0-u*s+v*c]
const actual=(u,v)=>terrain.at(...world(u,v))
const near=(a,b,eps=1e-8)=>assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=eps,`${a} differs from ${b}`)
near(actual(start),0)
near(actual(end),gradient*(end-start))
assert.ok(gradient<0)
near(actual(start-1),0)
near(actual(end+1),actual(end))
near(actual(249,0),0)
near(terrain.at(0,0),0)
near(actual(273,121),actual(273,130))
near(actual(242)-actual(236),gradient*6)

// A level entrance and roof across the full blue row. The bottom edge
// of the plinth follows the garden. A tyre has no foundation datum.
const floor=terrain.floor('fitzroyBlueRow.js')
assert.ok(Number.isFinite(floor))
for(const u of [197.335,206.495,215.655]){
 const [x,z]=world(u,135.22)
 near(terrain.offset(x,0,z,floor),terrain.at(x,z))
 near(terrain.offset(x,.843,z,floor),floor)
 near(terrain.offset(x,7.29,z,floor),floor)
 near(terrain.offset(x,1.5,z,terrain.floor('fitzroySedan.js')),actual(u))
}
const hold=new Object3D()
let contacts=0
for(let u=192;u<299;u+=1.5){
 const [x,z]=world(u)
 hold.position.set(x,.034,z)
 for(let j=0;j<12;j++){
  hold.rotation.set(0,j*Math.PI/6,0)
  terrain.place(hold)
  const first=hold.matrix.clone()
  terrain.place(hold)
  assert.ok(first.equals(hold.matrix),'No cumulative drift while stopped')
  for(let side of [-1,1])for(let axle of [-1,1]){
   const wheel=new Vector3(side*.84,0,axle*1.35).applyMatrix4(hold.matrix)
   near(wheel.y,terrain.at(wheel.x,wheel.z)+.034)
   contacts++
  }
 }
}
const ungraded=['ungraded',12,0,0,0,3]
assert.equal(terrain.bounds(ungraded),ungraded)
for(let u=176;u<330;u+=5){
 const [x,z]=world(u)
 const cell=['street',64,x,2,z,27]
 const [,,a,b,d,r]=terrain.bounds(cell)
 for(let j=0;j<128;j++){
  const ang=j*.2656
  const X=x+27*Math.cos(ang),Z=z+27*Math.sin(ang)
  assert.ok(Math.hypot(X-a,2+terrain.at(X,Z)-b,Z-d)<=r+1e-6)
 }
}
console.log('Checked ground continuity, level foundations, culling bounds and',contacts,'tyre positions')

// The ADL header stays level across the transition to the downhill run.
for(const u of [189.02,193.65,198.96]){
 const [x,z]=world(u,111.63),datum=terrain.floor('adlWindows.js')
 near(terrain.offset(x,6.45,z,datum),actual(189.02))
 near(terrain.offset(x,0,z,datum),actual(u))
}
for(const file of ['adlLower.js','adlBrick.js']){
 for(const u of [198.96,208.67,213.45,228.18]){
  const [x,z]=world(u,111.91),datum=terrain.floor(file)
  near(terrain.offset(x,.71,z,datum),actual(199))
  near(terrain.offset(x,5.74,z,datum),actual(199))
  near(terrain.offset(x,0,z,datum),terrain.at(x,z))
 }
}
// The narrow red return and the white front meet at the same cap height.
const step=5.764+actual(199)
for(const file of ['adlYard.js','adlGate.js','adlTanks.js']){
 const datum=terrain.floor(file)
 for(const u of [228.18,231.55,237.9]){
  const [x,z]=world(u,111.872)
  near(terrain.offset(x,0,z,datum),terrain.at(x,z))
  near(6.09+terrain.offset(x,6.09,z,datum),step,.004)
 }
}

// Cumberland to Kent. Sample the centre, west end and connector against
// the shared floor while the street and wheel contacts continue downhill.
near(actual(307,181),actual(end))
near(actual(307,249),actual(end)-1.721)
near(actual(357,249),actual(end)-3.071)
for(const file of ['montgomeryHall.js','montgomeryDoors.js','montgomeryStair.js','cumberland154.js','cumberland154Door.js','cumberland154Balconies.js']){
 const level=terrain.floor(file)
 for(const u of [319.82,339,367.53,373.94]){
  const [x,z]=world(u,208.1)
  near(terrain.offset(x,12.24,z,level),actual(end)-2.56)
  near(terrain.offset(x,0,z,level),terrain.at(x,z))
 }
}
// The approach is roughly one riser below the bottom step.
const approach=actual(374.45,215.18)+.067
near(approach,actual(end)-2.279)
near(terrain.floor('kentAdultEntry.js')+1.2+.4235-approach,.1425)
// Match the unobstructed road and the walk-level entrance on west Kent.
near(actual(248,249),gradient*(248-start)-.78)
// The back path climbs from the double doors to the service sill.
// Include the height of the slab above the terrain in each check.
const lowerDoor=terrain.floor('kentWalkDoor.js')+1.2-.126
const serviceDoor=terrain.floor('kentReturn.js')+1.2-.079
near(actual(290,281),gradient*(290-start)-2.848895497)
near(actual(291.012,280.497)+.064,lowerDoor,.04)
near(actual(291.621,285.303)+.079,serviceDoor,.02)
// Compare the raised shoulder with both trailer wheel contacts.
near(terrain.floor('kentGarageWing.js'),terrain.floor('kentReturn.js'))
for(let [x,z,y] of [[302.523,307.456,-.987],[302.53,306.568,-1.01]]){
 near(actual(x,z)+.031,terrain.floor('kentGarageWing.js')+1.2+y,.052)
}
// The centre entrance and the two striped parking bays use the
// same datum as the garage, including the turn down to the gutter.
for(let file of ['kentCharging','kentEarlyLearning','kentLearningCourt'])
 near(terrain.floor(file+'.js'),terrain.floor('kentReturn.js'))
for(let [x,z,h,y] of [[294.221,340.609,.068,-.793],[294.355,336.262,.028,-.779],
 [293.936,321.839,.047,-.813],[294.378,332.63,.047,-.855]]){
 near(actual(x,z)+h,terrain.floor('kentEarlyLearning.js')+1.2+y,.112)
}
for(let z of [323.849,332.657,340.662,346.036]){
 for(let x=284;x<310;x+=.1)near(actual(x,z),actual(x+.1,z),.0122)
}
near(terrain.floor('kentScreens.js'),terrain.floor('kentReturn.js'))
for(let x=179;x<=303;x+=.1){
 for(let z of [240,249,258,267,281])assert.ok(Math.abs(actual(x,z)-actual(x-.1,z))<.025)
}
// Kent north. Maintain a level sill but let the plinth follow the bank.
for(const [u,v,name] of [[291,231.9,'kentLife'],[252,230.4,'kentPresident'],[236,231,'kentVice']]){
 const floor=terrain.floor(name+'.js')
 for(const side of [-4,4]){
  const [x,z]=world(u+side,v)
  near(terrain.offset(x,5,z,floor),actual(end)-3.76)
  near(terrain.offset(x,0,z,floor),actual(u+side,v))
 }
 const rise=actual(u,v)-actual(u,240)
 assert.ok(rise>1.32&&rise<1.65)
}
for(let x of [273.13,279,284.16,294.51])near(actual(x,212.61),actual(end)+1.786)

// Control the height of the lawn at the door, sign and ramp return.
for(let [u,v,level] of [[202,231,4.33],[199,235,4.0],[208,234,4.06],[214,231,4.54]]){
 assert.ok(Math.abs(actual(u,v)-actual(end)+2.56-level)<.08)
}
for(let name of ['kentAdult','kentAdultEnd','kentAdultEntry','kentAdultDeck','kentAdultPost','kent277','kentWellness','kentRamp','kentWhite','kentSideDoor','weymouth158','weymouth158Porch','weymouth158Stair','weymouth164','weymouth164Entry','weymouth166','cumberland151','cumberland151Steps','cumberland161','cumberlandShed']){
 near(terrain.floor(name+'.js'),actual(end)-3.76)
}

// Street View features shared between the riser, gable and cold room
// constrain the eastward change relative to the first Kent camera.
for(const [x,z,eye] of [[377.422,246.54,1.74],[387.579,246.544,1.47],[397.651,246.583,1.226],
 [407.644,246.512,.94],[417.275,246.354,.701],[430.888,245.968,.369],[457.522,241.581,.12]]){
 near(actual(x,z)-actual(end)+5.11,eye,.045)
}
for(let x=378;x<512;x+=.125)near(actual(x,246),actual(x+.125,246),.0034)
near(actual(402,234),actual(end)-3.672)
for(let file of ['kent317','kent317Door','kent317Dock'])near(terrain.floor(file+'.js'),actual(end)-3.76)

// East return shares a fixed cap with the academic wing. The wheels
// and the drawbar stand on a shallower surface below the doors.
for(let file of ['kentScienceEast','kentHopper'])near(terrain.floor(file+'.js'),actual(end)-4.18)
for(let x of [397.61,400.25,404.01,409.25]){
 near(actual(x,270.25),actual(end)-3.61+.014*8.25)
 for(let z=250;z<=274;z+=.1)near(actual(x,z),actual(x,z+.1),.0095)
}
near(actual(408.634,256.339)+.069,actual(end)-2.56-1.467,.11)
near(actual(400.014,261.615)+.053,actual(end)-2.56-1.13,.06)

// Compare the level residence floor to the brick base at both ends
// of Kent and the last downspout on Edward.
near(terrain.floor('kentResidence.js'),actual(end)-5.23)
near(terrain.floor('kentResidenceDoor.js'),actual(end)-5.23)
for(const [x,z,y] of [[308.853,274.192,-.498],[313.625,276.42,-.545],[304.118,276.084,-.474],
 [315.41,284.376,-.685],[314.522,298.514,-.846]])
 near(actual(x,z)-actual(end)+2.56+.097,y,.058)
for(const [x,z,y] of [[307.872,304.31,-1.195],[306.377,303.921,-1.169]]){
 near(actual(x,z)-actual(end)+2.56+.034,y,.025)
}
for(const [x,z,y] of [[413.056,268.407,-1.58],[413.095,270.35,-1.672],[413.022,272.744,-1.658]])
 near(actual(x,z)-actual(end)+2.56,y,.018)
for(let [u,v,y] of [[419.89,265.486,-1.977],[449.514,263.478,-1.977],[448.512,333.942,-1.831]])
 near(actual(u,v)-actual(end)+2.56+.048,y,.046)

// Shared sight lines to the closed section from six camera stops on
// Edward. Sample the crossfall as well as the rise towards the north.
for(let [x,z,y] of [[459.109,237.492,-2.43],[460.203,227.735,-2.334],[460.861,218.151,-2.148],
 [460.966,208.869,-1.881],[461.092,199.078,-1.512],[461.089,188.813,-1.026],
 [462.199,272.934,-2.661],[454.389,344.571,-3.002]]){
 near(actual(x,z)-actual(end)+2.56,y,.009)
}
for(let x of [456.62,461.12,466.11]){
 for(let z=174.65;z<190;z+=.125)near(actual(x,z),actual(x,z+.125),.007)
 near(actual(x,174.65)-actual(x,188.813),.17,.001)
}
for(let z=264;z<341;z+=.25){
 const x=452.187-.012*(z-257.237)
 near(actual(x-.807,z),actual(x+.807,z),.03)
}

// Tops of the gravel path at both gate piers, then the pair of stone
// arch supports. Keep the west half of the Edward roadbed independent.
for(let [x,z,y] of [[471.892,260.5,-2.714],[474.203,258.601,-2.689],
 [477.772,266.437,-2.697],[479.986,264.308,-2.697]]){
 near(actual(x,z)-actual(end)+2.56+.039,y,.02)
}

// Follow the bank at the cellar windows, the bottom treads and
// the sidewalk at the foot of 47. Keep the upper sashes level.
for(let [u,v,y] of [[450.61,234.47,-1.322],[452.659,232.96,-1.605],
 [452.75,222.81,-1.604],[454.34,233,-2.35],[452.39,219.63,-1.441]]){
 near(actual(u,v)-actual(end)+2.56,y,.006)
}
for(let f of ['','Roof','Steps','Doors','Sash','Plant'])near(terrain.floor('edwardCedar'+f+'.js'),actual(end)-5.12)

// The narrow blacktop beside 50 ends at a pair of carts. Keep its
// rise separate from the front apron and the lower Kent sidewalk.
for(let [u,v,y] of [[472,216.64,-1.793],[473.1,230.3,-1.952],[485.93,230.9,-2.092]]){
 near(actual(u,v)-actual(end)+2.56,y,.004)
}
for(let f of ['edwardBlue','edwardBlueRoof','edwardBlueEntry','kentBlueDeck','kentBlueStair'])
 near(terrain.floor(f+'.js'),actual(end)-5.12)

// The north wall and the high grass at 50 sit above the steps.
for(let [u,v,y] of [[472.64,209.21,-1.165],[476.24,210.422,-1.165],[472.42,214.59,-1.792]]){
 near(actual(u,v)-actual(end)+2.56,y,.006)
}
for(let f of ['','Door','Stair','Utility','Roof'])near(terrain.floor('edward50'+f+'.js'),actual(end)-5.12)
// The front step and the two treads beside the narrow lane at 52.
for(let [u,v] of [[470.847,202.314],[476.242,204.958],[480.214,205.288]])
 near(actual(u,v)-actual(end)+2.56,-1.178,.006)
for(let f of ['','Roof','Sash','Porch','Side'])near(terrain.floor('edward52'+f+'.js'),actual(end)-5.12)

// The road descends from Kent to Grafton and past the school.
for(let x of [148.35,153,159.31])for(let v=271;v<391;v+=.1)
 near(actual(x,v),actual(x,v+.1),.0051)
for(let v of [360.79,366.5,372.18])for(let x=127.55;x<280;x+=.1)
 near(actual(x,v),actual(x+.1,v),.0051)
near(actual(154,365)-actual(end)+2.56,1.99)
near(actual(221,365)-actual(end)+2.56,.6812)
// Match the Grafton crossfall and the slope across both offset mouths.
// The lane must not acquire a vertical step where the survey changes.
for(let [u,v,y] of [[302.45,360,-1.449],[316.658,357.29,-1.741],[310.824,380.603,-1.845]]){
 near(actual(u,v)-actual(end)+2.56,y,.004)
}
for(let x of [300.5,304,308.5])for(let z=344;z<392;z+=.075)
 near(actual(x,z),actual(x,z+.075),.011)
// The Grafton curb grade continues below the door landing and shelter.
// Both stand above the street on their own measured concrete slabs.
near(actual(314.492,349.609)-actual(end)+2.56+1.074,-.543,.004)
near(actual(337,354)-actual(end)+2.56+.135,-2.02,.009)
near(actual(337,354)-actual(337,352),-.02,.002)
// The lawn at West Wing spans three grades. The lowest windows meet the
// grass at the east end. Keep the stone courses level between the ends.
for(const file of ['simmonsWing','simmonsEast','simmonsGrafton','simmonsDirections'])
 near(terrain.floor(file+'.js'),actual(end)-3.94)
near(terrain.floor('simmonsBay.js'),actual(end)-4.119)
for(const file of ['simmonsWest','simmonsKent','simmonsWell','simmonsHall','simmonsPediment','simmonsPortal','simmonsEntry','simmonsGate','simmonsFence','simmonsWalk','simmonsLamps','simmonsSeats','simmonsMarker','simmonsSpots','simmonsLines','kentShelter','weymouthMail','simmonsBeds',
 'simmonsLower','simmonsGlazing','simmonsBridge','simmonsStair','simmonsReturn','simmonsExit',
 'simmonsRear','simmonsRecess','simmonsPatch','simmonsTerrace','simmonsPale','simmonsCourtEnd',
 'simmonsCourtWing','simmonsCourtCorner','simmonsCourtRoof','simmonsShed','simmonsHut','simmonsBoards','simmonsNotices','simmonsSwing','simmonsFabric','simmonsDeck','simmonsApproach','simmonsHoop','simmonsPendant','simmonsTub','simmonsChalk',
 'simmonsCabin','simmonsOpenings','simmonsLean','simmonsLoop','simmonsVocationalBase','simmonsVocationalSecond','simmonsVocationalThird','simmonsVocationalCooler','simmonsVocationalLamp','simmonsVocationalBank','simmonsVocationalWest','simmonsVocationalLights','simmonsVocationalPier'])
 near(terrain.floor(file+'.js'),actual(end)-3.76)
// Keep the white cellar sill clear of the slope. Check continuity
// towards the stepped grade along the boards as well as the street.
for(const [x,y] of [[254.94,.145],[257,.108],[259,.072],[261.19,.032],[261.829,.053],[263.114,.075],[264.163,.067],[265.673,.079],[266.873,.056],[270.687,.032]])
 near(actual(x,346.922)-actual(end)+2.56,y,.006)
for(let z=346.92;z<356.72;z+=.071){
 for(let x=253.787;x<271.535;x+=.047){
  near(actual(x,z),actual(x+.047,z),.021)
  near(actual(x,z),actual(x,z+.047),.01)
 }
}
// Exposed earth below the boards. Follow the incline from the shed
// and check the two turns of the fence on the Grafton side.
for(const [x,z,y] of [[244.34,321.55,-.051],[244.239,325.881,-.143],[244.226,328.536,-.046],
 [244.193,331.33,.277],[244.021,334.249,.418],[244.021,336.699,.467],[244.173,341.649,.539],
 [244.155,343.79,.52],[244.09,346.313,.484],[244.01,350.526,.484],[243.958,352.65,.485],
 [247.7,352.742,.347],[249.558,352.742,.321],[251.567,352.742,.296],[253.551,352.693,.249],
 [253.738,350.726,.286],[253.762,346.952,.247]])
 near(actual(x,z)-actual(end)+2.56,y,.021)
for(let z=321.622;z<352.6;z+=.055){
 const edge=terrain.lowerAxis(z)+terrain.lowerWidth(z)
 for(let x=edge;x<243.995;x+=.019)
  near(actual(x,z),actual(x+.019,z),.0175)
}
// The cut behind the landing is hidden by the deck. No soil or
// grass can come through the walking surface at 3.334 m.
for(let x=235.49;x<254.72;x+=.179){
 const z=x<237.973?301.086:294.709-.0874*(x-239)
 for(let t=z;t<317.72;t+=.209)
  assert.ok(actual(x,t)-actual(end)+2.56<3.04,'Soil under terrace at '+[x,t])
}
for(let [u,v,y] of [[183.27,335.4,4.076],[203,346,3.926],[223.33,344,2.334]])
 near(actual(u,v)-actual(end)+2.56,y,.012)
for(let u of [183,199,203,209,217,223])
 near(actual(u,358)-actual(end)+2.56,2.35-.014*(u-160)-.0138*(u-175)+.049-(u===183?.284:.18),.002)
// The road signs sit just above the concrete, which stays on the
// street grade. Check the feet and the two returns of the tree row.
for(const [u,v,y] of [[190.412,357.456,2.014],[222.089,357.44,1.334],[222.134,357.008,1.467],
 [168.076,346.147,3.781],[185.46,350.438,4.066],[193.083,350.492,4.124]])
 near(actual(u,v)-actual(end)+2.56,y,.095)
// A crossing slab on Kent, both corners of the canted end and
// the exposed courses below the first windows beside the hall.
for(const [u,v,y] of [[184,268.23,4.004],[183.94,278.9,4.004],[194.29,279.415,4.004],
 [194.08,296.98,3.998],[193.8,317.39,4.12]])
 near(actual(u,v)-actual(end)+2.56,y,.041)
for(let x of [148.35,153.2,159.13])for(let v=225;v<272;v+=.1)
 near(actual(x,v),actual(x,v+.1),.0051)
for(let v of [244,248.8,252.44])for(let u=124;u<221;u+=.1)
 near(actual(u,v),actual(u+.1,v),.0051)
// Plane under the two yellow boxes, the access badge and two lane
// ends. The bases are at asphalt level, 36 mm above the road datum.
for(const [x,z,y] of [[183.765,253.729,3.575],[183.558,253.201,3.613],
 [189.689,254.037,3.63],[189.37,253.934,3.652],[184.956,256,3.674],
 [188.602,256.056,3.645],[196.369,256.216,3.642],[188.977,251.219,3.505],
 [196.258,251.418,3.438],[200.092,253.546,3.472],[224.856,254.23,3.171],
 [223.225,255.519,3.244],[227.075,256.517,3.099],[224.096,241.494,3.128],[220.982,242.425,3.132]])
 near(actual(x,z)-actual(end)+2.56+.036,y,.063)
for(let u of [177,183,189,193,200,206,215,220,224,228,235,240])for(let v=240.4;v<256.5;v+=.05)
 near(actual(u,v),actual(u,v+.05),.006)
// Lawn elevations beneath the two tall outer plinths, both inner
// standards, the low spotlights, silver cap and the marker bed.
for(const [x,z,y] of [[171.65,304.22,3.51],[171.55,309.46,3.392],
 [183.879,304.394,4.02],[183.807,309.818,3.961],[171.905,286.964,3.912],
 [171.337,326.74,3.845],[175.977,269.066,3.912],[180.4,312.34,4.13],
 [180.18,314.85,4.059],[177.217,313.55,3.885]])
 near(actual(x,z)-actual(end)+2.56,y,.046)
// Weymouth pavement and lawn. The upper points are feet in grass,
// the lower ones are paint and the inside lip of a concrete panel.
for(const [u,v,dy,target] of [[160.487,270.682,.0316,3.144],[161.052,273.531,.028,3.081],
 [159.651,273.565,.028,3.067],[161.39,265.47,.116,3.291],[162.718,265.456,.128,3.363],
 [170.629,258.893,0,3.775],[169.458,260.392,0,3.779],[171.93,259.315,0,3.79]])
 near(actual(u,v)-actual(end)+2.56+dy,target,.057)
for(let u=155;u<161;u+=.1)for(let v=258;v<284;v+=.12){
 near(actual(u,v),actual(u+.1,v),.009)
 near(actual(u,v),actual(u,v+.1),.009)
}

// Two exposed root flares just north of the gate.
near(actual(169.435,299.05)-actual(end)+2.56,3.928,.012)
near(actual(168.641,287.953)-actual(end)+2.56,3.867,.012)
// The 21 shared camera positions fix a relative local grade. Use
// positions from both street axes and all four corners of the hall.
{
 const ca=Math.cos(-.01),sa=Math.sin(-.01)
 const prince=(u,v)=>[283.12+ca*u+sa*v,401.31-sa*u+ca*v]
 const y=(u,v)=>terrain.at(...prince(u,v))
 for(const [u,v,target] of [[-159.07,.36,.54],[-147.1,.51,.32],[-131.4,.61,.03],
  [-121.7,.7,-.15],[-110.52,.9,-.382],[-99.86,1.01,-.563],[-89.98,1.11,-.673],
  [-130.6,14.4,.145],[-130, -20.73,-.252],[-130.14,-30.17,-.378],
  [-128.32,-38.4,-.522],[-128.47,-48.46,-.628],[-129.25,-58.41,-.745]]){
  near(y(u,v),target,.075)
 }
 for(const [file,h,u0,u1,v0,v1] of [
  ['gospelHall.js',0,-117.29,-97,-37.2,-24.8],
  ['summerBlue.js',.326,-148.79,-137.97,9.5,22.4],
  ['summerEast.js',.096,-148.9,-136.74,-27.4,-17.06],
  ['honeyPrince.js',.411,-164.59,-154.2,-25.4,-11.32]]){
  for(let u of [u0,u1])for(let v of [v0,v1]){
   near(y(u,v),h)
   const [x,z]=prince(u,v)
   near(terrain.offset(x,6.544,z,terrain.floor(file)),h)
  }
 }
 const crossover=[4.642,.946,.369,2.744]
 let n=0,max=0,worst
 function test(u,v,a){
  const [x,z]=prince(u,v)
  hold.position.set(x,.028,z)
  hold.rotation.set(0,a-.01,0)
  terrain.place(hold,crossover)
  for(const side of [-.89*.946,.89*.946])for(const axle of [-1.372,1.372]){
   const q=new Vector3(side,0,axle).applyMatrix4(hold.matrix)
   const gap=Math.abs(q.y-.028-terrain.at(q.x,q.z))
   if(gap>max){max=gap;worst=[u,v,a]}
   n++
  }
 }
 for(let u=-177;u<=-83;u+=.19)for(let v of [-2.42,0,2.4])test(u,v,Math.PI/2)
 for(let v=-64;v<=47;v+=.19)for(let u of [-131.38,-130,-128.36])test(u,v,0)
 for(let u of [-114.41,-111,-105.4])for(let v=-23;v<=0;v+=.16)test(u,v,0)
 for(let v of [-12.403,-13.96,-15.449,-20.885,-22.42])
  for(let u=-129.95;u<=-96.25;u+=.15)test(u,v,Math.PI/2)
 console.log('Summer wheel contacts',n,'largest error',max,'at',worst)
 assert.ok(max<.009)
 for(let u=-220;u<=-39;u+=6)for(let v=-96;v<88;v+=7){
  const [x,z]=prince(u,v)
  const [,,dx,dy,dz,r]=terrain.bounds(['sample',100,x,1,z,23])
  for(let a=0;a<6.284;a+=.12){
   const X=x+23*Math.sin(a),Z=z+23*Math.cos(a)
   assert.ok(Math.hypot(X-dx,1+terrain.at(X,Z)-dy,Z-dz)<=r+.0001)
  }
 }
}
