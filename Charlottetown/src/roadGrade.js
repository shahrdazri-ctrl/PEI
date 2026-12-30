// Relative to the shared Euston frame. This deformation is applied on
// the way to WebGL, after the level-space occlusion and contact pass.
// The same function positions the camera, moving vehicles and pedestrians.
export function createRoadGrade(profile){
 const {origin:[x0,z0,angle],start,end,gradient}=profile
 const c=Math.cos(angle),s=Math.sin(angle)
 const along=(x,z)=>(x-x0)*c-(z-z0)*s
 const across=(x,z)=>(x-x0)*s+(z-z0)*c
 const height=u=>gradient*(Math.max(start,Math.min(end,u))-start)
 const ramp=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
 // Elevation on the campus datum at the gate, the two bench pads
 // and the foot of the Performance Hall steps.
 const hallWalk=u=>2.837+.0626*Math.max(0,u-166)-.0133*Math.max(0,u-175.7)
  +.014*Math.max(0,u-180)-.0303*Math.max(0,u-184)
 // Lower entrance east of West Wing. The grade reverses twice.
 // Round each change in slope so there is no ridge under the camera.
 function bend(x,w){
  const d=Math.max(0,w-Math.abs(x))
  return Math.max(0,x)+d*d/(4*w)
 }
 const lowerAxis=v=>241.56-.254*ramp((v-328)/21)-.149*ramp((v-350)/7)
 const lowerWidth=v=>1.311-.086*ramp((v-351)/5.7)+.615*(1-ramp((v-326.63)/.73))
 const lowerHeight=v=>-.177-.136*ramp((v-320.6)/6.3)+.04881*bend(v-328.773,1.57)-.09116*bend(v-351.438,1.33)-.019*ramp((v-356.6)/2.348)
 function lowerWalk(u,v){
  const fall=-.012*ramp((v-321)/6)+.0264*ramp((v-333)/16)+.0157*ramp((v-349)/8)
  const offset=Math.max(-1,Math.min(1,(u-lowerAxis(v))/lowerWidth(v)))
  return lowerHeight(v)-fall*offset+.0057*(1-Math.abs(offset))
 }
 // Blend back to the earlier Euston datum well outside the block.
 // Repeated details on Montgomery Hall constrain the descent to Kent.
 // Hold a lower terrace under the entrance. All distances are local.
 function campus(u,v){
  if(v<=165||u<=99||(v<=181&&u<=377.42))return 0
  const drop=.019*Math.min(80,Math.max(0,v-181))+.013*Math.max(0,Math.min(45,v-216))
  const street=drop+.027*Math.max(0,Math.min(64,u-307))*ramp((v-203)/38)
  const pad=ramp((u-312)/22)*ramp((v-190)/17)*(1-ramp((v-219)/22))
  const old=ramp((u-278)/23)*(street+(2.13-street)*pad)
  // West Kent rises past the atrium. The bank falls to the walk on
  // Cumberland and rises to the arched entrance at the opposite end.
  let west=.36+.006*Math.max(0,u-198)+.006*Math.max(0,u-228)+.012*Math.max(0,u-278)+.005*Math.max(0,u-291)
  west+=1.72*ramp((u-272)/17)*ramp((v-256)/25)
  west+=.45*ramp((u-223)/13)*(1-ramp((u-250)/18))*ramp((v-257)/15)
  west-=.92*(1-ramp((u-205)/22))*ramp((v-257)/12)
  // The lawns above the north sidewalk flatten at the office foundations.
  const bank=(.93*ramp((240-v)/9)+.52*ramp((240-v)/3.7))*ramp((v-189)/24)*ramp((u-173)/17)*(1-ramp((u-296)/9))
  const weight=ramp((u-145)/38)*(1-ramp((u-291)/12))*ramp((v-183)/57)
  const terrace=ramp((u-262)/11)*(1-ramp((u-295)/9))*ramp((v-192)/12)*(1-ramp((v-213)/12))
  // The sign and bottom step sit on the lower terrace at 275.
  // Ease into the old grade before reaching the driveway at 281.
  const well=.46*ramp((u-180)/8)*(1-ramp((u-205)/11))*ramp((v-203)/14)*ramp((240-v)/5.75)
  // The Adult Education steps land below the connector terrace.
  const entry=.216*ramp((u-365)/7)*(1-ramp((u-378)/8))*ramp((v-208)/5)*(1-ramp((v-217)/9))
  let lawn=-old-(west-old)*weight+bank-well-entry
  // The former Cumberland alignment descends below Kent. Ease past
  // the racks and light plinth to the three banner bases. Keep the
  // foundation level where the service door meets the bottom path.
  const mall=ramp((u-291.5)/10)*(1-ramp((u-317.5-19*ramp((v-281)/12))/9))*ramp((v-260)/14)*(1-ramp((v-346)/16))
  lawn+=mall*(-3.143-.017*Math.min(24,Math.max(0,v-274))-lawn)
  // The two doors behind the benches share a gently rising path.
  lawn+=.331*ramp((u-287)/3)*(1-ramp((u-291.61)/5.77))*ramp((v-273)/9.9)*(1-ramp((v-285.5)/6.8))
  // From the bollards the lane drops to the rear tyres, then eases
  // back toward the plinth near the end of the brick wall.
  lawn-=.23*ramp((u-299)/4)*(1-ramp((u-309.6)/3.25))*ramp((v-299)/5.15)*(1-ramp((v-310)/35))
  // Level loading sill with a fall to the south end of the parking bays.
  lawn+=(-3.556-.224*ramp((v-313)/22)-lawn)*ramp((u-276)/8)*(1-ramp((u-303)/3.12))*ramp((v-294)/11)*(1-ramp((v-346)/14))
  // Fall along Cumberland and the level landing at Early Learning.
  lawn-=(3.78+.199*ramp((v-336)/10)-.099*ramp((v-346)/14)+lawn)*ramp((u-276)/8)*(1-ramp((u-314)/10))*ramp((v-327)/8)*(1-ramp((v-363)/20))
  lawn-=(3.51+lawn)*ramp((u-276)/8)*(1-ramp((u-294.42)/6.79))*ramp((v-318)/10)*(1-ramp((v-342)/13))
  // At Grafton use the crosswalk, drain and near kerb to set
  // the street fall. Ease onto it after the service entrance.
  const grafton=4.015+.022*(u-302.45)+.01*(v-360)
  // Bring the street plane under the landing and shelter pad.
  const approach=ramp((u-245)/26)*(1-ramp((u-346)/27))*Math.max(ramp((v-346.1)/10.9),ramp((u-308)/5)*ramp((v-322)/27))*(1-ramp((v-412)/24))
  lawn-=(grafton+lawn)*approach
  // Follow the two downhill runs to the traffic lights and then
  // Cumberland. Blend before the already measured east approach.
  if(u<274.8&&v>272.34){
   const leg=3.918-.0203*Math.min(63,v-272.34)-.0105*Math.max(0,v-335.34)
   const street=2.35+.005*Math.min(0,u-152)-.014*Math.max(0,u-160)-.0138*Math.max(0,u-175)-.007*(v-365)
   const local=leg+(street-leg)*ramp((v-335)/22)
   const weight=ramp((u-99)/22)*(1-ramp((u-265)/9.8))*ramp((v-272.34)/9)
    *(1-ramp((v-404)/32))*(1-ramp((u-169)/66)*(1-ramp((v-309)/34)))
   lawn+=weight*(height(end)-2.56+local-height(u)-lawn)
  }
  // Prince of Wales Campus. The west lawn rises away from the sidewalk.
  // On the return the fall is much steeper, below the double stairs.
  if(u>160.59&&u<252&&v>274&&v<357.27){
   const bank=ramp((u-160.59)/11.18)*(1-ramp((u-235)/17))*ramp((v-274)/11)*(1-ramp((v-351.48)/5.79))
   // Five basement lights meet the lower lawn around the corner.
   const east=ramp((u-220.74)/2.57)*ramp((v-314)/17)
   const cut=(1-ramp((Math.abs(u-203.09)-1.35)/.94))*ramp((v-344.91)/2.18)*(.29+.84*ramp((v-350.14)/1.97))
   const cheek=ramp((Math.abs(u-203.09)-.92)/.74)*(1-ramp((Math.abs(u-203.09)-1.58)/1.81))
   const lip=4.56-.012*Math.max(0,v-320)-.006*Math.max(0,u-187)-1.54*east-.318*cut
   const soil=cheek*(.128*ramp((v-349.7)/1.86)*(1-ramp((v-352.13)/1.34))+.732*ramp((v-352.71)/1.74)*(1-ramp((v-355.91)/1.36)))
   lawn+=bank*(height(end)-2.56+lip-height(u)-lawn)+soil
  }
  // The roots of the short row sit just above the two brick returns.
  // Follow the feet of the road signs down to the edge of the concrete.
  if(u>163&&u<238&&v>338&&v<358.73){
   const corner=.314*ramp((u-163)/5)*(1-ramp((u-168)/6))*ramp((v-338)/7)*(1-ramp((v-346)/6))
   const crest=.116*ramp((u-169)/11)*(1-ramp((u-193)/8))*ramp((v-347)/3)*(1-ramp((v-352)/3))
   const toe=ramp((u-170)/13)*(1-ramp((u-229)/9))*ramp((Math.abs(u-203.09)-1.415)/2.31)
   lawn+=corner+crest+.702*toe*ramp((v-352.85)/3.23)*(1-ramp((v-357.166-.003*(u-190))/.71))
  }
  // The two low wings share the same belt course at the Kent and
  // Grafton ends. Follow the observed drop between the camera runs,
  // keeping the first riser and approach slab on a common grade.
  if(u>104&&u<260&&v>228&&v<416){
   const fall=.36+.22*(1-ramp((v-282)/52))
   const rise=ramp((v-228)/40)*(1-ramp((u-152)/36)*(1-ramp((v-249)/21)))
   const east=ramp((u-170)/29)
   const low=fall+(.18-fall)*east*ramp((v-319)/24)
   const cap=low*(1-ramp((u-224)/36))*(1-ramp((u-189)/16)*(1-ramp((v-274)/40)))
   lawn-=rise*cap*ramp((u-104)/20)*(1-ramp((v-396)/20))
   if(u>162&&u<213&&v>253&&v<291){
    const flat=ramp((u-162)/18)*(1-ramp((u-193)/20))*ramp((v-253)/12)*(1-ramp((v-279)/12))
    lawn+=flat*(height(end)-2.56+4.004-height(u)-lawn)
   }
  }
  // On the inner side of the wing the grass clears the six low
  // sills. Ease up to the trunk, then blend under the plinth.
  if(u>207.26&&u<230.42&&v>305&&v<339){
   const cut=ramp((u-207.26)/5.1)*(1-ramp((u-228.1)/2.32))*ramp((v-305)/10)*(1-ramp((v-335.055)/3.945))
   const shelf=2.404-.0047*(v-318)-.0045*(u-218)+.169*(1-ramp(Math.hypot(u-222.13,v-326.42)/2.626))
   lawn+=cut*(height(end)-2.56+shelf-height(u)-lawn)
  }
  // The upper landing continues into the court behind the bridge.
  // Trim the high bank below the slab, easing under the buildings
  // at its sides. Leave the lower landings and the yard untouched.
  if(u>230&&u<259&&v>286&&v<316){
   const deck=ramp((u-230)/4.6)*(1-ramp((u-255.41)/3.59))*ramp((v-286)/6)*(1-ramp((v-311)/5))
   lawn+=deck*Math.min(0,height(end)-2.56+2.718-height(u)-lawn)
  }
  // From the concrete wall to Grafton the grass falls sharply away
  // from the high door. Keep the soil under the scored slabs and let
  // the small east bank rise to the foot of the timber fence.
  if(u>223.6&&u<266&&v>306&&v<361.43){
   const side=u-lowerAxis(v),w=lowerWidth(v),high=1-ramp((-side-w-.05)/(.72+5.6*ramp((v-320)/13)))
   const edge=ramp((u-223.6)/3.8)*(1-ramp((u-253.5)/12.5))*ramp((v-306)/10)*(1-ramp((v-359)/2.43))
   const grass=2.318-.006*(v-330)-1.678*ramp((v-347.2)/11.93)
   const west=ramp((u-231.95)/7.7)
   const shoulder=high+(1-high)*west
   const bank=(.231+.178*ramp((v-327)/5))*(1-ramp((v-343)/7.9))*ramp((v-321)/5)*ramp((side-w-.04)/1.39)
   const apron=lowerWalk(u,v)-.101+bank
   const yard=.12-.02*(u-251)+.128*ramp((v-342)/8)-.32*ramp((v-353)/6.3)-.368*(1-ramp((v-327)/11))
   let hollow=grass+(apron-grass)*shoulder
   // Behind the vent the bank meets the western end of the wall
   // lower than the stair. Its shoulder hides much of the foundation.
   const toe=.395*ramp((u-234.78)/1.94)*(1-ramp((u-237.07)/1.864))
    -.151*ramp((u-229.3)/2.65)*(1-ramp((u-233.78)/1.08))
   hollow+=toe*ramp((v-315)/5.3)*(1-ramp((v-323.5)/10.8))
   hollow+=(yard-hollow)*ramp((u-244.23)/6.84)
   // The line of bare earth under the boards climbs past the
   // small gable but stays below the crown of the walk. Blend the
   // two returns into it without moving the poured concrete.
   if(u>242.31&&u<256.5&&v>320.31&&v<355.44){
    const original=hollow,toeLeft=ramp((side-w-.062)/(.626+.571*ramp((v-326.63)/.73)))
    const strip=toeLeft*(1-ramp((u-244.44)/(1.277+1.051*ramp((v-327)/7))))*ramp((v-320.31)/1.25)
    const ground=-.051-.092*ramp((v-321.54)/4.32)+.097*ramp((v-326)/2.47)
     +.453*ramp((v-328.36)/4.459)+.132*ramp((v-332.88)/8)-.055*ramp((v-341.75)/4.87)
    hollow+=(ground-hollow)*strip
    const far=ramp((u-251.88)/1.712)*(1-ramp((u-253.87)/2.63))*ramp((v-345.07)/1.85)
    hollow+=(.247+.041*ramp((v-347)/2.4)-hollow)*far
    const lip=toeLeft*(1-ramp((u-253.78)/2.72))*ramp((v-350.75)/1.73)
    const edge=.485-.139*ramp((u-244)/3.83)-.04*ramp((u-247.5)/2.7)-.059*ramp((u-250.9)/2.66)
    hollow+=(edge-hollow)*lip
    hollow+=(original-hollow)*ramp((v-352.92)/2.52)
   }
   const street=2.35-.014*(u-160)-.0138*(u-175)-.007*(v-365)-.18*(1-ramp((u-224)/36))
   const weight=ramp((v-356.2)/2.84)
   hollow+=(street+.089-hollow)*weight
   lawn+=edge*(height(end)-2.56+hollow-height(u)-lawn)
  }
  // On the Vocational Wing the visible strip below the white
  // windows widens downhill. Pull the old bank below the recess
  // and taper it back into the existing yard and street shoulder.
  if(u>253.78&&u<276.8&&v>338&&v<356.2){
   // The plinth is exposed at both ends of the next two windows.
   // Keep the slight rise between their two pale vertical repairs.
   const east=ramp((u-261.19)/.65)
   const spread=ramp((u-260.48)/2.96)
   const weight=ramp((u-253.78)/1.16)*(1-ramp((u-271.8)/5))*ramp((v-338)/6)*(1-ramp((v-348-4.59*spread)/(7.5-3.89*spread)))
   const ridge=.053+.02*ramp((u-261.83)/1.28)-.006*ramp((u-263.11)/1.05)+.012*ramp((u-264.16)/1.51)-.024*ramp((u-265.68)/1.29)-.024*ramp((u-267.32)/3.41)
   const grass=ridge-.012*(v-347)-.223*spread*ramp((v-348)/7.41)
   const foot=(1-east)*(.125-.018*(u-256)-.012*(v-347))+east*grass
   lawn+=weight*(height(end)-2.56+foot-height(u)-lawn)
  }
  // Weymouth south of Kent. The no-parking circle, the faded
  // yellow end and the exposed joint tell us how far the pavement
  // drops below the two uprights of the college welcome board.
  if(u>153.58&&u<178&&v>253&&v<284){
   const shelf=ramp((u-153.58)/6.655)*(1-ramp((u-165)/6.8))*ramp((v-259.8)/5.28)*(1-ramp((v-274)/10))
   const bed=3.202-.0147*(v-266)+.018*Math.max(-2.26,u-162.72)+.033*Math.max(0,160.46-u)+(.025+.076*ramp((v-268.39)/1.15))*ramp((u-162.55)/1.181)+.095*ramp((v-268.35)/2.46)*ramp((u-162.08)/.92)
   lawn+=shelf*(height(end)-2.56+bed-height(u)-lawn)
   const stand=ramp((u-164.61)/4.22)*(1-ramp((u-172)/6))*ramp((v-253)/5.52)*(1-ramp((v-262.5)/5.14))
   lawn+=stand*(height(end)-2.56+3.792+.006*(u-170)-height(u)-lawn)
  }

  // The walk cuts into the west lawn. Shoulder height follows the
  // two plinths and recedes behind the brick pads under the benches.
  if(u>160.54&&u<193.7&&v>297&&v<317){
   const side=v-306.812-.01445*(u-166),d=Math.abs(side)
   const edge=1.77+1.245*ramp((u-172.51)/2.54)*(1-ramp((u-180.44)/2.44))
   const lip=(.433-.224*ramp((u-172)/9)-.012*side-.083*ramp((u-185)/5)*ramp(side/2))*ramp((d-edge)/1.115)*ramp((u-166)/4.6)
   const apron=(.032-.01445*side)*(1-ramp((u-161.69)/4.31))
   const strip=ramp((u-160.54)/1.09)*(1-ramp((u-191.7)/2))*(1-ramp((d-5.34)/3.56))
   lawn+=strip*(height(end)-2.56+hallWalk(u)-.109+apron+lip-height(u)-lawn)
  }
  // The marker sits higher than the near edge of the cut in
  // the lawn. Its low lamp and both ends of the brick bed set
  // the fall to the west. Leave the paving and ramp untouched.
  if(u>170&&u<189&&v>310.3&&v<321){
   const bed=ramp((u-170)/7)*(1-ramp((u-183)/6))*ramp((v-310.3)/2)*(1-ramp((v-316)/5))
   lawn+=bed*(height(end)-2.56+4.094+.068*(u-180.3)-.021*(v-313.56)-height(u)-lawn)
  }
  // Paired lawn lights and the silver cap towards Kent.
  if(u>163&&u<183&&v>261&&v<336){
   const pads=1-ramp((Math.abs(u-171.64)-1.36)/6.84)
   lawn-=pads*(.256*(1-ramp((Math.abs(v-326.74)-1.04)/7.96))+.078*(1-ramp((Math.abs(v-286.96)-1.04)/6.94)))
   lawn-=.063*(1-ramp(Math.abs(u-175.98)/6.83))*(1-ramp(Math.abs(v-269.07)/6))
  }
  // Low rises at the two exposed root flares on the hall lawn.
  // Leave the gate, light bases and west sidewalk at survey height.
  if(u>165.4&&u<173&&v>284&&v<302.4){
   lawn+=.142*(1-ramp(Math.hypot(u-169.435,v-299.05)/3.27))
   lawn+=.119*(1-ramp(Math.hypot(u-168.641,v-287.953)/3.12))
  }
  // Kent rises from the ends of the accessible stalls to the
  // sidewalk. Match both yellow separators without moving the lane.
  if(v>250&&v<266&&u>173&&u<244)
   lawn+=(.162+.079*ramp((u-208)/14))*ramp((u-173)/9)*(1-ramp((u-225)/19))*ramp((v-250)/5.2)*(1-ramp((v-257)/9))
  if(v>236&&v<247&&u>203&&u<240)
   lawn+=.136*ramp((u-203)/16)*(1-ramp((u-225)/15))*ramp((v-236)/5)*(1-ramp((v-242)/5))
  // The eastward descent slows near Edward. Hold the lawn by the two
  // doors and ease to the dock without changing the earlier deck at 305.
  if(u>377.42){
   const descent=.026*Math.min(u-377.42,54)+.014*Math.max(0,Math.min(u-431.42,29))+.006*Math.max(0,Math.min(u-460.42,31))
   const apron=ramp((u-392)/9)*(1-ramp((u-421)/17))*ramp((v-198)/20)*(1-ramp((v-235)/6))
   lawn-=descent*Math.max(ramp((u-392)/9),ramp((v-233)/7))*ramp((v-181)/19)
   lawn-=apron*(lawn+3.672+.021*Math.max(0,u-410))
   // The loading yard rises from Kent to the sill of the roller door.
   const court=ramp((u-386)/10)*(1-ramp((u-412)/8))*ramp((v-250.5)/14.18)*(1-ramp((v-280)/12))
   lawn+=court*(-3.61+.014*Math.min(10,Math.max(0,v-262))-lawn)
   // The corner plinth and pipe shoes on Edward sit on one gently
   // rising lawn. Start the blend beyond the edge of the loading yard.
   const hall=ramp((u-410)/9.7)*(1-ramp((u-451)/13))*ramp((v-255.44)/7.5)*(1-ramp((v-345)/15))
   lawn+=hall*(-4.568+.0013*Math.min(72,Math.max(0,v-266))-lawn)
   // The three post feet stand below the service drive. Hold a narrow
   // terrace for the two housings, then ease down to the concrete walk.
   const bed=ramp((u-410.45)/1.55)*(1-ramp((u-413.2)/2.87))*ramp((v-261)/6)*(1-ramp((v-273)/6))
   lawn+=bed*(-4.226+.074*ramp((270.27-v)/1.92)+.071*ramp((412.98-u)/.98)-lawn)
   // Sight lines from Edward to the same two piles constrain the
   // north approach. Match Kent before reaching its centre. South of
   // the barrier the bank rolls down to the kerb, then flattens on
   // the stripped road. The far end is inferred from the spoil toe.
   const north=ramp((u-438)/13)*(1-ramp((u-470)/17))*ramp((v-165)/9)*(1-ramp((v-237.3)/4.2))
   // Beyond the last camera use the gentler rise indicated by the
   // two axles at the parking sign. Keep the curve south of EDW5.
   const t=Math.min(52.767,Math.max(0,241.58-v))
   lawn+=north*(-5.008+.0025*t+.00047*t*t+.012*Math.max(0,188.813-v)-.009*(u-459)-lawn)
   // The cellars at 47 and 49 Edward are almost at lawn level.
   // Fall to the concrete treads and ease out before the sidewalk.
   const steps=ramp((u-437)/4.8)*(1-ramp((u-451.77)/2.55))*ramp((v-217.1)/2.63)*(1-ramp((v-234.38)/5.96))
   lawn+=steps*(-3.881-lawn)
   // Across Edward the bins stand on an apron above the sidewalk.
   // Keep the narrow lane level across its width and let the lawn
   // fall from the upper porch to the steps at the Kent corner.
   const yard=ramp((u-467)/4.36)*(1-ramp((u-488)/7))*ramp((v-202)/6)*(1-ramp((v-231.5)/6.43))
   lawn+=yard*(-4.352-.16*ramp((v-216)/14)-.14*ramp((u-480)/5)*ramp((v-225)/5)-lawn)
   // The dark skirt of 50 clears the weeds on the high side of the
   // lawn. Taper this rise before the stair and the lower driveway.
   const bank50=ramp((u-467.3)/5.18)*(1-ramp((u-481.2)/5.3))*ramp((v-202.2)/5.14)*(1-ramp((v-211.01)/3.31))
   lawn+=bank50*(-3.725-lawn)
   const bank52=ramp((u-467.313)/3.476)*(1-ramp((u-483)/5))*ramp((v-189)/5)*(1-ramp((v-205.44)/3.346))
   lawn+=bank52*(-3.738-lawn)
   const south=ramp((u-449.611+.012*(v-257.237))/1.67)*(1-ramp((u-469)/14))*ramp((v-250)/14)*(1-ramp((v-355)/19))
   const along=Math.min(83,Math.max(0,v-265)),across=Math.min(11,Math.max(0,u-453))
   lawn+=south*(-4.974-.027*across-along*(.008-.00078*across)-lawn)
   // Paired foot measurements at the park gate. The garden path
   // stays level past the arch instead of inheriting Kent's fall.
   const park=ramp((u-466.15)/5.1)*ramp((v-252.3)/5.9)*(1-ramp((u-497)/14))*(1-ramp((v-292)/18))
   lawn+=park*(-5.296-lawn)
  }
  return lawn+(1.786+height(end)-height(u)-lawn)*terrace
 }
 // Upper Prince and Summer. Heights are relative to their crossing.
 // Four overlapping surveys give 50 estimates of camera height at
 // 21 positions. See qa/summer_crossing.py --profile. Suppress the
 // cross slope behind the lots and ease back to level outside them.
 const ca=Math.cos(-.01),sa=Math.sin(-.01)
 const summerArea=(x,z,r=0)=>x+r>68&&x-r<240&&z+r>312&&z-r<474
 // X and Z of the level portions in Upper Prince coordinates, with
 // a shoulder on each side. No claim of surveyed absolute height.
 const pads=[
  // level, left, right, rear, front, left/right and rear/front blends
  [.411,-168.3,-153.1,-25.8,-10.86,7,4.7,8,5],
  [.096,-149.21,-136.61,-32.94,-16.23,4.1,4.004,7.5,10.5],
  [.326,-149.17,-137.58,9.262,25.67,7.1,4.68,4.03,6.4],
  [-.36,-117.65,-98.32,10.08,32.04,7,6.5,4.6,8],
  [-.632,-118.3,-92.76,-59.41,-44.34,7.1,9.1,9.5,6.69],
  [0,-117.35,-96.692,-37.315,-24.593,8.48,7.3,6.5,14.4]
 ]
 function summer(x,z){
  const u=ca*(x-283.12)-sa*(z-401.31),v=sa*(x-283.12)+ca*(z-401.31)
  const dx=Math.min(41,Math.max(-38,-u-130)),dz=Math.min(38,Math.max(-58,v))
  const south=.01877*dx*ramp((u+208)/37)*ramp((-50-u)/42)
  const east=(.01211*dz-.00293*Math.max(0,dz))*ramp((v+84)/26)*ramp((69-v)/31)
  let h=south*ramp((24-Math.abs(v))/18)+east*ramp((23-Math.abs(u+130))/17)
  for(let i=0;i<pads.length;i++){
   const p=pads[i]
   if(u<=p[1]-p[5]||u>=p[2]+p[6]||v<=p[3]-p[7]||v>=p[4]+p[8])continue
   const w=ramp(1+(u-p[1])/p[5])*ramp(1+(p[2]-u)/p[6])
   h+=(p[0]-h)*w*ramp(1+(v-p[3])/p[7])*ramp(1+(p[4]-v)/p[8])
  }
  return h
 }
 function at(x,z){
  if(summerArea(x,z))return summer(x,z)
  const u=along(x,z)
  if(u<=99)return 0
  const v=across(x,z)
  return v>=84?height(u)+campus(u,v):v<=15?0:height(u)*ramp((v-15)/69)
 }
 // Keep each house rigid from the top of its foundation up. Only the
 // bottom of the foundation follows the surface. Driveways, paving,
 // gardens, overhead lines and wheel contacts follow the local grade.
 const datum=new Map([['gospelHall.js',0],['summerEast.js',.096],['honeyPrince.js',.411],['summerBlue.js',.326]])
 function level(station,files){
  for(const file of files.split(' '))datum.set(file+'.js',height(station))
 }
 for(const file of ['montgomeryHall.js','montgomeryDoors.js','montgomeryStair.js','cumberland154.js','cumberland154Door.js','cumberland154Balconies.js'])datum.set(file,height(end)-2.56)
 for(const file of ['kent317.js','kent317Door.js','kent317Dock.js','kentOverhead.js','kentAdult.js','kentAdultEnd.js','kentAdultEntry.js','kentAdultDeck.js','kentAdultPost.js','kentScience.js','kentEntrance.js','kentCourt.js','graftonHall.js','simmonsWest.js','simmonsKent.js','simmonsWell.js','simmonsHall.js','simmonsPediment.js','simmonsPortal.js','simmonsEntry.js','simmonsGate.js','simmonsFence.js','simmonsWalk.js','simmonsLamps.js','simmonsSeats.js','simmonsMarker.js','simmonsSpots.js','simmonsLines.js','kentShelter.js','weymouthMail.js','simmonsBeds.js','simmonsLower.js','simmonsGlazing.js','simmonsBridge.js','simmonsReturn.js','simmonsStair.js','simmonsExit.js','simmonsRear.js','simmonsRecess.js','simmonsPatch.js','simmonsTerrace.js','simmonsPale.js','simmonsCourtEnd.js','simmonsCourtWing.js','simmonsCourtCorner.js','simmonsCourtRoof.js','simmonsShed.js','simmonsHut.js','simmonsBoards.js','simmonsNotices.js','simmonsSwing.js','simmonsFabric.js','simmonsDeck.js','simmonsApproach.js','simmonsHoop.js','simmonsPendant.js','simmonsTub.js','simmonsChalk.js','simmonsCabin.js','simmonsOpenings.js','simmonsLean.js','simmonsLoop.js','simmonsVocationalBase.js','simmonsVocationalSecond.js','simmonsVocationalThird.js','simmonsVocationalCooler.js','simmonsVocationalLamp.js','simmonsVocationalBank.js','simmonsVocationalWest.js','simmonsVocationalLights.js','simmonsVocationalPier.js','kentBrick.js','kentAtrium.js','kentArch.js','kentWalkDoor.js','kentReturn.js','kentScreens.js','kentGarageWing.js','kentCharging.js','kentLearningCourt.js','kentEarlyLearning.js','kentLife.js','kentGarage.js','kentPresident.js','kentVice.js','kent277.js','kentWellness.js','kentRamp.js','kentWhite.js','kentSideDoor.js','weymouth158.js','weymouth158Porch.js','weymouth158Stair.js','weymouth164.js','weymouth164Entry.js','weymouth166.js','cumberland151.js','cumberland151Steps.js','cumberland161.js','cumberlandShed.js'])datum.set(file,height(end)-3.76)
 // Keep both halves of the stair and the West Wing doors together.
 for(const file of ['simmonsWing.js','simmonsGrafton.js','simmonsDirections.js','simmonsEast.js'])datum.set(file,height(end)-3.94)
 datum.set('simmonsBay.js',height(end)-4.119)
 for(const file of ['kentScienceEast.js','kentHopper.js'])datum.set(file,height(end)-4.18)
 datum.set('kentResidence.js',height(end)-5.23)
 datum.set('kentResidenceDoor.js',height(end)-5.23)
 for(const file of ['edward52.js','edward52Roof.js','edward52Sash.js','edward52Porch.js','edward52Side.js'])datum.set(file,height(end)-5.12)
 for(const file of ['edward50.js','edward50Roof.js','edward50Door.js','edward50Utility.js','edward50Stair.js'])datum.set(file,height(end)-5.12)
 for(const file of ['edwardBlue.js','edwardBlueRoof.js','edwardBlueSash.js','edwardBlueEntry.js','edwardBluePlant.js','kentBlueDeck.js','kentBlueStair.js','kentBlueTrailer.js'])datum.set(file,height(end)-5.12)
 for(const file of ['edwardCedar.js','edwardCedarRoof.js','edwardCedarSash.js','edwardCedarDoors.js','edwardCedarSteps.js','edwardCedarPlant.js'])datum.set(file,height(end)-5.12)
 level(189.02,'adlWindows')
 level(199,'adlLower adlBrick')
 level(228.18,'adlYard adlGate adlTanks')
 level(215.53,'adlTower')
 level(216,'adlDock')
 level(190.265,'fitzroyTreeHouse fitzroyTreeDeck fitzroyTreePorch')
 level(206.495,'fitzroyBlueRow fitzroyCanopies fitzroyService')
 level(224.401,'fitzroyRedDoors fitzroyDoubleRoof fitzroyDoubleWindows')
 level(238.457,'fitzroyCourt fitzroyCourtSashes fitzroyCourtDoor')
 level(226.405,'fitzroyCottage fitzroyCottageSashes fitzroyCottagePorch fitzroyCottageSteps fitzroyCottageService')
 level(244.06,'fitzroyYardGable')
 level(246.21,'fitzroyShutters fitzroy236Entries fitzroy236Frames fitzroy236Landing')
 level(259.642,'fitzroyShop fitzroyShopFront fitzroyShopStairs fitzroyShopService fitzroyShopPaint')
 level(257.648,'fitzroyShopGable')
 level(267.904,'fitzroyNarrow fitzroyNarrowDoor fitzroyNarrowWindows fitzroyNarrowStoop fitzroyNarrowMeter')
 level(276.702,'fitzroyOctagon fitzroyOctagonBalcony fitzroyOctagonPump fitzroyOctagonSashes fitzroyOctagonPower fitzroyOctagonDoor fitzroyOctagonShed')
 level(279.921,'fitzroyLaneShed')
 level(292.064,'fitzroyCorner fitzroyCornerPower fitzroyCornerRoof fitzroyCornerStairs fitzroyCornerPump fitzroyCornerSashes cumberland165Windows cumberland165Porch cumberland165Doors cumberland165Pumps')
 level(294.359,'hashem hashemRoof hashemRear hashemWindows hashemDormer hashemBalcony hashemGlass hashemDisplay hashemSign hashemPump hashemPower hashemService hashemSteps hashemPorch hashemDoor hashemWing hashemGrocery hashemBillboard hashemRamp hashemHose hashemConduit hashemStair hashemLanding')
 level(286.778,'hashemGarage hashemGarageRoof hashemGarageDoors')
 level(289.326,'hashemPassage')
 function offset(x,y,z,floor){
  const ground=at(x,z)
  if(floor===undefined)return ground
  return ground+(floor-ground)*ramp((y-.088)/.611)
 }
 // Project a short local plane under an instance. Include its forward
 // and lateral slopes so all four wheel patches stay together.
 function onPlane(matrix,design){
  const e=matrix.elements,x=e[12],z=e[14]
  // A centre tangent can miss both axles on the curved driveways.
  // Fit the mean rise and the two slopes in vehicle coordinates at
  // the four tyre patches. Preserve the original pitch on local ramps.
  if(design&&summerArea(x,z,3)){
   const a=.89*design[1],b=.5*design[3],r=design[2]
   const X=x+e[4]*r,Z=z+e[6]*r
   const contact=(u,v)=>at(X+u*e[0]+v*e[8],Z+u*e[2]+v*e[10])
   const l=contact(-a,-b),m=contact(-a,b),n=contact(a,-b),p=contact(a,b)
   e[13]+=(l+m+n+p)*.25
   e[1]+=(n+p-l-m)/(4*a)
   e[9]+=(m+p-l-n)/(4*b)
   return
  }
  const y=at(x,z)
  if(y===0&&!summerArea(x,z,1)&&along(x,z)<140)return
  const dx=(at(x+1,z)-at(x-1,z))*.5,dz=(at(x,z+1)-at(x,z-1))*.5
  e[13]+=y
  for(let i=0;i<12;i+=4)e[i+1]+=dx*e[i]+dz*e[i+2]
 }
 // Baked lighting cells are in level space. Expand only those bounds
 // that overlap the slope before running lazy visibility and ray picks.
 function bounds(cell){
  const [key,n,x,y,z,r]=cell
  const u=along(x,z),v=across(x,z)
  if(summerArea(x,z,r)&&v+r<15)return [key,n,x,y,z,r+1.08]
  if(u+r<98.68||v+r<15)return cell
  const h=at(x,z)
  const lo=height(u+r)*ramp((v+r-15)/69)
  const hi=height(u-r)*ramp((v-r-15)/69)
  const extra=u+r>99&&v+r>165?(u+r>377?5.86:3.86):0
  return [key,n,x,y+h,z,r+Math.max(Math.abs(lo-h),Math.abs(hi-h))+extra+.231]
 }
 const glsl=`
  float roadDatum(vec2 p){
   if(p.x>68.&&p.x<240.&&p.y>312.&&p.y<474.){
    vec2 local=p-vec2(283.12,401.31);
    float x=dot(local,vec2(${ca.toFixed(10)},${(-sa).toFixed(10)}));
    float z=dot(local,vec2(${sa.toFixed(10)},${ca.toFixed(10)}));
    float dx=clamp(-x-130.,-38.,41.), dz=clamp(z,-58.,38.);
    float south=.01877*dx*smoothstep(-208.,-171.,x)*(1.-smoothstep(-92.,-50.,x));
    float east=(.01211*dz-.00293*max(0.,dz))*smoothstep(-84.,-58.,z)*(1.-smoothstep(38.,69.,z));
    float h=south*(1.-smoothstep(6.,24.,abs(z)))+east*(1.-smoothstep(6.,23.,abs(x+130.)));
    ${pads.map(([level,a,b,d,e,l,r,t,k])=>{
     const ramp=(a,b,s)=>`smoothstep(${a.toFixed(5)},${b.toFixed(5)},${s})`
     return `h=mix(h,${level.toFixed(5)},${ramp(a-l,a,'x')}*(1.-${ramp(b,b+r,'x')})*${ramp(d-t,d,'z')}*(1.-${ramp(e,e+k,'z')}));`
    }).join('\n    ')}
    return h;
   }
   vec2 d=p-vec2(${x0.toFixed(5)},${z0.toFixed(5)});
   float u=dot(d,vec2(${c.toFixed(10)},${(-s).toFixed(10)}));
   float v=dot(d,vec2(${s.toFixed(10)},${c.toFixed(10)}));
   float drop=.019*clamp(v-181.,0.,80.)+.013*clamp(v-216.,0.,45.);
   float street=drop+.027*clamp(u-307.,0.,64.)*smoothstep(203.,241.,v);
   float pad=smoothstep(312.,334.,u)*smoothstep(190.,207.,v)*(1.-smoothstep(219.,241.,v));
   float old=smoothstep(278.,301.,u)*mix(street,2.13,pad);
   float west=.36+.006*max(0.,u-198.)+.006*max(0.,u-228.)+.012*max(0.,u-278.)+.005*max(0.,u-291.);
   west+=1.72*smoothstep(272.,289.,u)*smoothstep(256.,281.,v);
   west+=.45*smoothstep(223.,236.,u)*(1.-smoothstep(250.,268.,u))*smoothstep(257.,272.,v);
   west-=.92*(1.-smoothstep(205.,227.,u))*smoothstep(257.,269.,v);
   float bank=(.93*(1.-smoothstep(231.,240.,v))+.52*(1.-smoothstep(236.3,240.,v)))*smoothstep(189.,213.,v)*smoothstep(173.,190.,u)*(1.-smoothstep(296.,305.,u));
   float weight=smoothstep(145.,183.,u)*(1.-smoothstep(291.,303.,u))*smoothstep(183.,240.,v);
   float terrace=smoothstep(262.,273.,u)*(1.-smoothstep(295.,304.,u))*smoothstep(192.,204.,v)*(1.-smoothstep(213.,225.,v));
   float datum=${gradient.toFixed(8)}*clamp(u-${start.toFixed(4)},0.,${(end-start).toFixed(4)})*smoothstep(15.,84.,v);
   float well=.46*smoothstep(180.,188.,u)*(1.-smoothstep(205.,216.,u))*smoothstep(203.,217.,v)*(1.-smoothstep(234.25,240.,v));
   float entry=.216*smoothstep(365.,372.,u)*(1.-smoothstep(378.,386.,u))*smoothstep(208.,213.,v)*(1.-smoothstep(217.,226.,v));
   float lawn=-mix(old,west,weight)+bank-well-entry;
   float mall=smoothstep(291.5,301.5,u)*(1.-smoothstep(317.5,326.5,u-19.*smoothstep(281.,293.,v)))*smoothstep(260.,274.,v)*(1.-smoothstep(346.,362.,v));
   lawn=mix(lawn,-3.143-.017*clamp(v-274.,0.,24.),mall);
   lawn+=.331*smoothstep(287.,290.,u)*(1.-smoothstep(291.61,297.38,u))*smoothstep(273.,282.9,v)*(1.-smoothstep(285.5,292.3,v));
   lawn-=.23*smoothstep(299.,303.,u)*(1.-smoothstep(309.6,312.85,u))*smoothstep(299.,304.15,v)*(1.-smoothstep(310.,345.,v));
   lawn+=(-3.556-.224*smoothstep(313.,335.,v)-lawn)*smoothstep(276.,284.,u)*(1.-smoothstep(303.,306.12,u))*smoothstep(294.,305.,v)*(1.-smoothstep(346.,360.,v));
   // Fall along Cumberland and the level landing at Early Learning.
   lawn-=(3.78+.199*smoothstep(336.,346.,v)-.099*smoothstep(346.,360.,v)+lawn)*smoothstep(276.,284.,u)*(1.-smoothstep(314.,324.,u))*smoothstep(327.,335.,v)*(1.-smoothstep(363.,383.,v));
   lawn-=(3.51+lawn)*smoothstep(276.,284.,u)*(1.-smoothstep(294.42,301.21,u))*smoothstep(318.,328.,v)*(1.-smoothstep(342.,355.,v));
   float grafton=4.015+.022*(u-302.45)+.01*(v-360.);
   float approach=smoothstep(245.,271.,u)*(1.-smoothstep(346.,373.,u))*max(smoothstep(346.1,357.,v),smoothstep(308.,313.,u)*smoothstep(322.,349.,v))*(1.-smoothstep(412.,436.,v));
   lawn-=(grafton+lawn)*approach;
   if(u<274.8&&v>272.34){
    float leg=3.918-.0203*min(63.,v-272.34)-.0105*max(0.,v-335.34);
    float line=2.35+.005*min(0.,u-152.)-.014*max(0.,u-160.)-.0138*max(0.,u-175.)-.007*(v-365.);
    float w=smoothstep(99.,121.,u)*(1.-smoothstep(265.,274.8,u))*smoothstep(272.34,281.34,v)
     *(1.-smoothstep(404.,436.,v))*(1.-smoothstep(169.,235.,u)*(1.-smoothstep(309.,343.,v)));
    lawn=mix(lawn,${(height(end)-2.56).toFixed(8)}+mix(leg,line,smoothstep(335.,357.,v))-datum,w);
   }
   if(u>160.59&&u<252.&&v>274.&&v<357.27){
    float bank=smoothstep(160.59,171.77,u)*(1.-smoothstep(235.,252.,u))*smoothstep(274.,285.,v)*(1.-smoothstep(351.48,357.27,v));
    float east=smoothstep(220.74,223.31,u)*smoothstep(314.,331.,v);
    float cut=(1.-smoothstep(1.35,2.29,abs(u-203.09)))*smoothstep(344.91,347.09,v)*(.29+.84*smoothstep(350.14,352.11,v));
    float cheek=smoothstep(.92,1.66,abs(u-203.09))*(1.-smoothstep(1.58,3.39,abs(u-203.09)));
    float soil=cheek*(.128*smoothstep(349.7,351.56,v)*(1.-smoothstep(352.13,353.47,v))+.732*smoothstep(352.71,354.45,v)*(1.-smoothstep(355.91,357.27,v)));
    float lip=4.56-.012*max(0.,v-320.)-.006*max(0.,u-187.)-1.54*east-.318*cut;
    lawn=mix(lawn,${(height(end)-2.56).toFixed(8)}+lip-datum,bank)+soil;
   }
   if(u>163.&&u<238.&&v>338.&&v<358.73){
    float corner=.314*smoothstep(163.,168.,u)*(1.-smoothstep(168.,174.,u))*smoothstep(338.,345.,v)*(1.-smoothstep(346.,352.,v));
    float crest=.116*smoothstep(169.,180.,u)*(1.-smoothstep(193.,201.,u))*smoothstep(347.,350.,v)*(1.-smoothstep(352.,355.,v));
    float toe=smoothstep(170.,183.,u)*(1.-smoothstep(229.,238.,u))*smoothstep(1.415,3.725,abs(u-203.09));
    lawn+=corner+crest+.702*toe*smoothstep(352.85,356.08,v)*(1.-smoothstep(357.166,357.876,v-.003*(u-190.)));
   }
   if(u>104.&&u<260.&&v>228.&&v<416.){
    float fall=.36+.22*(1.-smoothstep(282.,334.,v));
    float rise=smoothstep(228.,268.,v)*(1.-smoothstep(152.,188.,u)*(1.-smoothstep(249.,270.,v)));
    float east=smoothstep(170.,199.,u);
    float low=fall+(.18-fall)*east*smoothstep(319.,343.,v);
    float cap=low*(1.-smoothstep(224.,260.,u))*(1.-smoothstep(189.,205.,u)*(1.-smoothstep(274.,314.,v)));
    lawn-=rise*cap*smoothstep(104.,124.,u)*(1.-smoothstep(396.,416.,v));
    if(u>162.&&u<213.&&v>253.&&v<291.){
     float flatWeight=smoothstep(162.,180.,u)*(1.-smoothstep(193.,213.,u))*smoothstep(253.,265.,v)*(1.-smoothstep(279.,291.,v));
     lawn+=flatWeight*(${height(end).toFixed(8)}-2.56+4.004-datum-lawn);
    }
   }
   if(u>207.26&&u<230.42&&v>305.&&v<339.){
    float cut=smoothstep(207.26,212.36,u)*(1.-smoothstep(228.1,230.42,u))*smoothstep(305.,315.,v)*(1.-smoothstep(335.055,339.,v));
    float shelf=2.404-.0047*(v-318.)-.0045*(u-218.)+.169*(1.-smoothstep(0.,2.626,length(vec2(u-222.13,v-326.42))));
    lawn+=cut*(${height(end).toFixed(8)}-2.56+shelf-datum-lawn);
   }
   if(u>230.&&u<259.&&v>286.&&v<316.){
    float deck=smoothstep(230.,234.6,u)*(1.-smoothstep(255.41,259.,u))*smoothstep(286.,292.,v)*(1.-smoothstep(311.,316.,v));
    lawn+=deck*min(0.,${height(end).toFixed(8)}-2.56+2.718-datum-lawn);
   }
   if(u>223.6&&u<266.&&v>306.&&v<361.43){
    float side=u-241.56+.254*smoothstep(328.,349.,v)+.149*smoothstep(350.,357.,v);
    float w=1.311-.086*smoothstep(351.,356.7,v)+.615*(1.-smoothstep(326.63,327.36,v));
    float high=1.-smoothstep(0.,.72+5.6*smoothstep(320.,333.,v),-side-w-.05);
    float edge=smoothstep(223.6,227.4,u)*(1.-smoothstep(253.5,266.,u))*smoothstep(306.,316.,v)*(1.-smoothstep(359.,361.43,v));
    float grass=2.318-.006*(v-330.)-1.678*smoothstep(347.2,359.13,v);
    float shoulder=high+(1.-high)*smoothstep(231.95,239.65,u);
    float rise=(.231+.178*smoothstep(327.,332.,v))*(1.-smoothstep(343.,350.9,v))*smoothstep(321.,326.,v)*smoothstep(.04,1.43,side-w);
    float a=max(0.,1.57-abs(v-328.773)),b=max(0.,1.33-abs(v-351.438));
    float path=-.177-.136*smoothstep(320.6,326.9,v)+.04881*(max(0.,v-328.773)+a*a/6.28)-.09116*(max(0.,v-351.438)+b*b/5.32)-.019*smoothstep(356.6,358.948,v);
    float fall=-.012*smoothstep(321.,327.,v)+.0264*smoothstep(333.,349.,v)+.0157*smoothstep(349.,357.,v);
    float lateral=clamp(side/w,-1.,1.);
    float apron=path-fall*lateral+.0057*(1.-abs(lateral))-.101+rise;
    float yard=.12-.02*(u-251.)+.128*smoothstep(342.,350.,v)-.32*smoothstep(353.,359.3,v)-.368*(1.-smoothstep(327.,338.,v));
    float hollow=mix(mix(grass,apron,shoulder),yard,smoothstep(244.23,251.07,u));
    float toe=.395*smoothstep(234.78,236.72,u)*(1.-smoothstep(237.07,238.934,u))
     -.151*smoothstep(229.3,231.95,u)*(1.-smoothstep(233.78,234.86,u));
    hollow+=toe*smoothstep(315.,320.3,v)*(1.-smoothstep(323.5,334.3,v));
    if(u>242.31&&u<256.5&&v>320.31&&v<355.44){
     float original=hollow,leftBank=smoothstep(.062,.688+.571*smoothstep(326.63,327.36,v),side-w);
     float strip=leftBank*(1.-smoothstep(244.44,245.717+1.051*smoothstep(327.,334.,v),u))*smoothstep(320.31,321.56,v);
     float ground=-.051-.092*smoothstep(321.54,325.86,v)+.097*smoothstep(326.,328.47,v)
      +.453*smoothstep(328.36,332.819,v)+.132*smoothstep(332.88,340.88,v)-.055*smoothstep(341.75,346.62,v);
     hollow=mix(hollow,ground,strip);
     float farBank=smoothstep(251.88,253.592,u)*(1.-smoothstep(253.87,256.5,u))*smoothstep(345.07,346.92,v);
     hollow=mix(hollow,.247+.041*smoothstep(347.,349.4,v),farBank);
     float lip=leftBank*(1.-smoothstep(253.78,256.5,u))*smoothstep(350.75,352.48,v);
     float groundEdge=.485-.139*smoothstep(244.,247.83,u)-.04*smoothstep(247.5,250.2,u)-.059*smoothstep(250.9,253.56,u);
     hollow=mix(hollow,groundEdge,lip);
     hollow=mix(hollow,original,smoothstep(352.92,355.44,v));
    }
    float kerb=2.35-.014*(u-160.)-.0138*(u-175.)-.007*(v-365.)-.18*(1.-smoothstep(224.,260.,u));
    hollow=mix(hollow,kerb+.089,smoothstep(356.2,359.04,v));
    lawn+=edge*(${height(end).toFixed(8)}-2.56+hollow-datum-lawn);
   }
   if(u>253.78&&u<276.8&&v>338.&&v<356.2){
    float east=smoothstep(261.19,261.84,u);
    float spread=smoothstep(260.48,263.44,u);
    float weight=smoothstep(253.78,254.94,u)*(1.-smoothstep(271.8,276.8,u))*smoothstep(338.,344.,v)*(1.-smoothstep(348.+4.59*spread,355.5+.7*spread,v));
    float ridge=.053+.02*smoothstep(261.83,263.11,u)-.006*smoothstep(263.11,264.16,u)+.012*smoothstep(264.16,265.67,u)-.024*smoothstep(265.68,266.97,u)-.024*smoothstep(267.32,270.73,u);
    float grass=ridge-.012*(v-347.)-.223*spread*smoothstep(348.,355.41,v);
    float foot=mix(.125-.018*(u-256.)-.012*(v-347.),grass,east);
    lawn+=weight*(${height(end).toFixed(8)}-2.56+foot-datum-lawn);
   }
   if(u>153.58&&u<178.&&v>253.&&v<284.){
    float shelf=smoothstep(153.58,160.235,u)*(1.-smoothstep(165.,171.8,u))*smoothstep(259.8,265.08,v)*(1.-smoothstep(274.,284.,v));
    float bed=3.202-.0147*(v-266.)+.018*max(-2.26,u-162.72)+.033*max(0.,160.46-u)+(.025+.076*smoothstep(268.39,269.54,v))*smoothstep(162.55,163.731,u)+.095*smoothstep(268.35,270.81,v)*smoothstep(162.08,163.,u);
    lawn+=shelf*(${height(end).toFixed(8)}-2.56+bed-datum-lawn);
    float stand=smoothstep(164.61,168.83,u)*(1.-smoothstep(172.,178.,u))*smoothstep(253.,258.52,v)*(1.-smoothstep(262.5,267.64,v));
    lawn+=stand*(${height(end).toFixed(8)}-2.56+3.792+.006*(u-170.)-datum-lawn);
   }

   if(u>160.54&&u<193.7&&v>297.&&v<317.){
    float side=v-306.812-.01445*(u-166.);
    float span=abs(side);
    float edge=1.77+1.245*smoothstep(172.51,175.05,u)*(1.-smoothstep(180.44,182.88,u));
    float lip=(.433-.224*smoothstep(172.,181.,u)-.012*side-.083*smoothstep(185.,190.,u)*smoothstep(0.,2.,side))*smoothstep(edge,edge+1.115,span)*smoothstep(166.,170.6,u);
    float apron=(.032-.01445*side)*(1.-smoothstep(161.69,166.,u));
    float strip=smoothstep(160.54,161.63,u)*(1.-smoothstep(191.7,193.7,u))*(1.-smoothstep(5.34,8.9,span));
    float walk=2.837+.0626*max(0.,u-166.)-.0133*max(0.,u-175.7)+.014*max(0.,u-180.)-.0303*max(0.,u-184.);
    lawn+=strip*(${height(end).toFixed(8)}-2.56+walk-.109+apron+lip-datum-lawn);
   }
   if(u>170.&&u<189.&&v>310.3&&v<321.){
    float bed=smoothstep(170.,177.,u)*(1.-smoothstep(183.,189.,u))*smoothstep(310.3,312.3,v)*(1.-smoothstep(316.,321.,v));
    lawn+=bed*(${height(end).toFixed(8)}-2.56+4.094+.068*(u-180.3)-.021*(v-313.56)-datum-lawn);
   }
   if(u>163.&&u<183.&&v>261.&&v<336.){
    float pads=1.-smoothstep(1.36,8.2,abs(u-171.64));
    lawn-=pads*(.256*(1.-smoothstep(1.04,9.,abs(v-326.74)))+.078*(1.-smoothstep(1.04,7.98,abs(v-286.96))));
    lawn-=.063*(1.-smoothstep(0.,6.83,abs(u-175.98)))*(1.-smoothstep(0.,6.,abs(v-269.07)));
   }
   if(u>165.4&&u<173.&&v>284.&&v<302.4){
    lawn+=.142*(1.-smoothstep(0.,3.27,length(vec2(u-169.435,v-299.05))));
    lawn+=.119*(1.-smoothstep(0.,3.12,length(vec2(u-168.641,v-287.953))));
   }
   if(v>250.&&v<266.&&u>173.&&u<244.)
    lawn+=(.162+.079*smoothstep(208.,222.,u))*smoothstep(173.,182.,u)*(1.-smoothstep(225.,244.,u))*smoothstep(250.,255.2,v)*(1.-smoothstep(257.,266.,v));
   if(v>236.&&v<247.&&u>203.&&u<240.)
    lawn+=.136*smoothstep(203.,219.,u)*(1.-smoothstep(225.,240.,u))*smoothstep(236.,241.,v)*(1.-smoothstep(242.,247.,v));
   if(u>377.42){
    float descent=.026*clamp(u-377.42,0.,54.)+.014*clamp(u-431.42,0.,29.)+.006*clamp(u-460.42,0.,31.);
    float apron=smoothstep(392.,401.,u)*(1.-smoothstep(421.,438.,u))*smoothstep(198.,218.,v)*(1.-smoothstep(235.,241.,v));
    lawn-=descent*max(smoothstep(392.,401.,u),smoothstep(233.,240.,v))*smoothstep(181.,200.,v);
    lawn-=apron*(lawn+3.672+.021*max(0.,u-410.));
    float court=smoothstep(386.,396.,u)*(1.-smoothstep(412.,420.,u))*smoothstep(250.5,264.68,v)*(1.-smoothstep(280.,292.,v));
    lawn=mix(lawn,-3.61+.014*clamp(v-262.,0.,10.),court);
    float hall=smoothstep(410.,419.7,u)*(1.-smoothstep(451.,464.,u))*smoothstep(255.44,262.94,v)*(1.-smoothstep(345.,360.,v));
    lawn=mix(lawn,-4.568+.0013*clamp(v-266.,0.,72.),hall);
    float bed=smoothstep(410.45,412.,u)*(1.-smoothstep(413.2,416.07,u))*smoothstep(261.,267.,v)*(1.-smoothstep(273.,279.,v));
    lawn=mix(lawn,-4.226+.074*(1.-smoothstep(268.35,270.27,v))+.071*(1.-smoothstep(412.,412.98,u)),bed);
    float north=smoothstep(438.,451.,u)*(1.-smoothstep(470.,487.,u))*smoothstep(165.,174.,v)*(1.-smoothstep(237.3,241.5,v));
    float tail=clamp(241.58-v,0.,52.767);
    lawn=mix(lawn,-5.008+.0025*tail+.00047*tail*tail+.012*max(0.,188.813-v)-.009*(u-459.),north);
    float steps=smoothstep(437.,441.8,u)*(1.-smoothstep(451.77,454.32,u))*smoothstep(217.1,219.73,v)*(1.-smoothstep(234.38,240.34,v));
    lawn=mix(lawn,-3.881,steps);
    float yard=smoothstep(467.,471.36,u)*(1.-smoothstep(488.,495.,u))*smoothstep(202.,208.,v)*(1.-smoothstep(231.5,237.93,v));
    lawn=mix(lawn,-4.352-.16*smoothstep(216.,230.,v)-.14*smoothstep(480.,485.,u)*smoothstep(225.,230.,v),yard);
    float bank50=smoothstep(467.3,472.48,u)*(1.-smoothstep(481.2,486.5,u))*smoothstep(202.2,207.34,v)*(1.-smoothstep(211.01,214.32,v));
    lawn=mix(lawn,-3.725,bank50);
    float bank52=smoothstep(467.313,470.789,u)*(1.-smoothstep(483.,488.,u))*smoothstep(189.,194.,v)*(1.-smoothstep(205.44,208.786,v));
    lawn=mix(lawn,-3.738,bank52);
    float south=smoothstep(449.611,451.281,u+.012*(v-257.237))*(1.-smoothstep(469.,483.,u))*smoothstep(250.,264.,v)*(1.-smoothstep(355.,374.,v));
    float span=clamp(u-453.,0.,11.);
    lawn=mix(lawn,-4.974-.027*span-clamp(v-265.,0.,83.)*(.008-.00078*span),south);
    float park=smoothstep(466.15,471.25,u)*smoothstep(252.3,258.2,v)*(1.-smoothstep(497.,511.,u))*(1.-smoothstep(292.,310.,v));
    lawn=mix(lawn,-5.296,park);
   }
   return mix(lawn+datum,${(height(end)+1.786).toFixed(8)},terrace);
  }
 `
 function place(object,design){
  object.matrixAutoUpdate=false
  object.updateMatrix()
  onPlane(object.matrix,design)
 }
 return {at,offset,hallWalk,lowerAxis,lowerWidth,lowerWalk,summerArea,floor:file=>datum.get(file),bounds,onPlane,place,glsl}
}
