# Continuing Charlottetown from 3.19.0

[Download 3.19.0](https://github.com/shahrdazri-ctrl/PEI/raw/7ffb9aa484483e0c819cb5ea460e6c86e1e3d926/Charlottetown/Charlottetown.html) · [Cedar duplex](https://github.com/shahrdazri-ctrl/PEI/commit/9701319bcfb64efabf170ed08d80298ac3868eb4) · [Ghiz Park](https://github.com/shahrdazri-ctrl/PEI/commit/b74039d2ae78edef7cd107edfc9db9c7fd0b378f) · [Edward roadwork](https://github.com/shahrdazri-ctrl/PEI/commit/9b3eb9d9f54e7e73f8183f43fc1c526a573369ad) · [Previous viewer](https://github.com/shahrdazri-ctrl/PEI/raw/b5c2e45f4d5463b5e6c53e8725606d7db8f29224/Charlottetown/Charlottetown.html)

The 26,446,671-byte standalone SHA-256 is `8e3e4a1b7420dbd8c2bdfef3bd61b71219590e5c94c504136b72ba7747cdfc44`. The road network covers 6.032 km on 21 streets. The 90 m construction site is separate from the through routes. The bake includes 3,625 cells, 14,592,970 vertex samples and 599 probes. The register covers 636 location files, 616 named street views and 26,791 records. All 3.18.0 direct links and model views remain in the register.

## The cedar duplex at 47 and 49 Edward

Start at [Twin walls of 47 and 49 Edward](https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=228&pitch=11&fov=82.7) · [Model](http://localhost:5173/#sv=By7F3nJthWUqyarzn8YB0Q,228,11,54.194). Look up at [Two peaks and two shed dormers](https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=227&pitch=21&fov=62.48) · [Model](http://localhost:5173/#sv=By7F3nJthWUqyarzn8YB0Q,227,21,38.849). Compare [Door and brackets at 47 Edward](https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=201&pitch=5&fov=52.17) · [Model](http://localhost:5173/#sv=By7F3nJthWUqyarzn8YB0Q,201,5,31.778) with [Door and mailbox at 49 Edward](https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=253&pitch=5&fov=51.05) · [Model](http://localhost:5173/#sv=By7F3nJthWUqyarzn8YB0Q,253,5,31.033). Follow [Concrete steps at 47 Edward](https://www.google.com/maps/@?api=1&map_action=pano&pano=aZQWQOpyu_MEU51n5rsyTg&heading=255&pitch=-6&fov=59.56) · [Model](http://localhost:5173/#sv=aZQWQOpyu_MEU51n5rsyTg,255,-6,36.804) down to the sidewalk. Walk around the corner past [Curtains on Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=1auXX0d6WFtwZrvPryeP5w&heading=326&pitch=8&fov=62.72) · [Model](http://localhost:5173/#sv=1auXX0d6WFtwZrvPryeP5w,326,8,39.024) to the [Brown door behind the Kent gable](https://www.google.com/maps/@?api=1&map_action=pano&pano=1auXX0d6WFtwZrvPryeP5w&heading=317&pitch=2&fov=43.67) · [Model](http://localhost:5173/#sv=1auXX0d6WFtwZrvPryeP5w,317,2,26.229).

The [duplex survey](measurements/edwardCedar.json) fits 81 points from 655 observations with a median RMS reprojection error of 2.16 pixels. Reprojection tests image agreement only. The porch heights and lean-to depth, wood joints, obscured rear returns, crown, service loops and finishes still need better angles. The paired peaks meet the main roof along diagonal valleys. Keep the grass and concrete outside the building datum. The shared [tread heights](edwardCedarSteps.js) use the street grade for all three walks. The light baker and the browser must both supply the same terrain function to the [concrete treads](edwardCedarConcrete.js).

From Kent compare [Grass strip between the two drives](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=357&pitch=-5&fov=51.11) · [Model](http://localhost:5173/#sv=zXGVABQhmIwYsnHM2-CAOQ,357,-5,31.074) with [White fence behind the crossover](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=334&pitch=-5&fov=40.3) · [Model](http://localhost:5173/#sv=zXGVABQhmIwYsnHM2-CAOQ,334,-5,24.086) and [Tree beside the Kent gate](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=348&pitch=14&fov=76.37) · [Model](http://localhost:5173/#sv=zXGVABQhmIwYsnHM2-CAOQ,348,14,49.15). The two paved branches meet at the sidewalk. The crossover faces Kent, leaving room on its west side to reach the loading yard. The foot of the lattice, gate posts, headlamps, grille, fork and trunk were fitted from multiple positions. The far return of the long white fence is projected from one unobstructed station onto the existing yard edge. The end of the short guard rail beyond the dock and the shed behind the fence still need a second view before modeling.

Run `npm run study`, `python3 qa/exercise.py --test cedar` and `node qa/topology.js --pavement`. Approach each door on foot, drive both branches and reverse away from the fence and parked car. Check all 1,749 headings and positions at the lattice against the separate polygon test in both directions.

## Joseph A. Ghiz Memorial Park at Kent and Edward

Compare [Open gates at Ghiz Park](https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=102&pitch=-9&fov=54.69) · [Model](http://localhost:5173/#sv=w4rQ3U8bVPUkqynJi0w3Gg,102,-9,33.469) with [Kent crossing into the park](https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=96&pitch=-4&fov=34.57) · [Model](http://localhost:5173/#sv=PlBbzK7OAWwsXyCVbaf7Rg,96,-4,20.508). The walk starts at the two dropped curb panels, passes between separate runs of iron fence and curves through the [second arch](ghizArch.js). See [Iron arch and twin trees](https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=97&pitch=1&fov=25.75) · [Model](http://localhost:5173/#sv=w4rQ3U8bVPUkqynJi0w3Gg,97,1,15.139), [Lake Of Shining Waters IODE](https://www.google.com/maps/@?api=1&map_action=pano&pano=upSRkVHepN3QX3PBKuTr1Q&heading=116&pitch=-3&fov=25.84) · [Model](http://localhost:5173/#sv=upSRkVHepN3QX3PBKuTr1Q,116,-3,15.191) and [Twin flower baskets at the park](https://www.google.com/maps/@?api=1&map_action=pano&pano=upSRkVHepN3QX3PBKuTr1Q&heading=128&pitch=-3&fov=30.92) · [Model](http://localhost:5173/#sv=upSRkVHepN3QX3PBKuTr1Q,128,-3,18.269). Farther along the bend compare [Shrubs past the Ghiz arch](https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=96&pitch=1&fov=47.0) · [Model](http://localhost:5173/#sv=w4rQ3U8bVPUkqynJi0w3Gg,96,1,28.378) with [Spruce beside Kent and the curved trail](https://www.google.com/maps/@?api=1&map_action=pano&pano=-9fRpC3Hrc_50LydsBuGJw&heading=127&pitch=2&fov=65.76) · [Model](http://localhost:5173/#sv=-9fRpC3Hrc_50LydsBuGJw,127,2,41.198). The second group of trees screens much of the playground. The last trail edge, chain intervals, partly hidden greenery, individual letter shapes, crests and fine print remain estimates. The playground and nearby service structures still need their own survey.

The [park measurements](measurements/ghizGate.json) cover 53 details in 403 observations, with median RMS reprojection error 2.23 px. Five Kent eye heights were fitted independently from 57 shared points on the residence and work site. One vote per station and feature reduced their median height residual from 51 to 34 mm. This is agreement between photographs. It does not establish absolute survey accuracy.

Run `python3 comparison_heights.py --check`, `npm run test:grade`, `node qa/topology.js --pavement`, `npm run study` and `python3 qa/exercise.py --test park works edward`. The walker must get from Kent to the second bend and back without slipping sideways. The gravel is pedestrian ground. Keep the crossing asphalt clear through all the tested headings and the park entrance posts solid. The large detached pavement component is the roadbed behind the photographed Edward closure. The remaining eight smaller patches reconnect when the test omits parked vehicles.

## Edward Street roadwork

The source now includes 90 m of stripped roadbed south of Kent at the college residence. The [roadbed](edwardWorks.js) is a separate running surface behind the photographed closure. Leave the traffic routes at 6.032 km. The standalone and lighting still represent 3.18.0 until the next bake and export.

Compare [Edward roadbed behind the barrier](https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=129&pitch=-3&fov=30.11) · [Model](http://localhost:5173/#sv=PlBbzK7OAWwsXyCVbaf7Rg,129,-3,17.777), [Work site beside the residence](https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=149&pitch=-5&fov=41.13) · [Model](http://localhost:5173/#sv=w4rQ3U8bVPUkqynJi0w3Gg,149,-5,24.61), [Red tracks and exposed aggregate](https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=137&pitch=0&fov=25.66) · [Model](http://localhost:5173/#sv=PlBbzK7OAWwsXyCVbaf7Rg,137,0,15.087) and [Near and far piles from the park gate](https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=138&pitch=-2&fov=45.48) · [Model](http://localhost:5173/#sv=w4rQ3U8bVPUkqynJi0w3Gg,138,-2,27.393). The [observations](measurements/edwardWorks.json) contain 188 image picks on 29 details. Median RMS reprojection error is 1.83 px. The [piles](edwardSpoil.js) rise approximately 1.0 m at (462.20, 272.93) and 1.5 m at (454.39, 344.57) in the Euston frame. Their backs, loose aggregate, track depths and road edges near the far limit are estimates. Use [Three hangers over the park](https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=111&pitch=18&fov=40.61) · [Model](http://localhost:5173/#sv=PlBbzK7OAWwsXyCVbaf7Rg,111,18,24.282) and [Wire loops under the streetlight](https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=150&pitch=22&fov=37.12) · [Model](http://localhost:5173/#sv=PlBbzK7OAWwsXyCVbaf7Rg,150,22,22.094) to check the [poles](edwardWorkPoles.js). The conductor spacing at the far arm is approximate.

Sight lines to both crests and the closure from the north constrain the revised [grade](src/roadGrade.js). Check [Edward through the barricades](https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=136&pitch=-1&fov=26.06) · [Model](http://localhost:5173/#sv=By7F3nJthWUqyarzn8YB0Q,136,-1,15.327) and [North stop bar by the foot of the hill](https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=153&pitch=-15&fov=52.67) · [Model](http://localhost:5173/#sv=By7F3nJthWUqyarzn8YB0Q,153,-15,32.114). The street label covers the inner end in one of the old wide views. Keep the original kentEast/Upper line on Edward observations for comparison (8.61 px RMS under the new grade). Use edwardWorks/Exposed end of north stop line (1.83 px) and edwardWorks/North stop bar at kerb (1.79 px) to place the stripe near Z 235.35. The blue house step and flowering tree pole still disagree vertically between stations. Revisit their base levels when modeling the houses.

Run `npm run study`, `python3 qa/exercise.py --test works edward` and `node qa/topology.js --pavement`. Walk through either side gap beside the blocks and start the car on clear roadbed. The centre path at X 458.21 from Z 262 ran 78.95 m. Approaches to the two piles and the rear of the barriers stopped at 6.45, 15.42 and 10.10 m, with a clear reverse in all three cases. The mesh test checks the actual road under the crossing stripes and samples the new grass grid at the west turn.

Continue with the houses across Edward from 47 and 49 and their drives, return to the college court, then register cameras beyond the far pile. The distant excavator and truck need views from the far side. The apparent arm and cab pairs disagree in depth by over 30 m.

## Parking on both sides of Kent

Check [Two-tone work truck on Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=VcxUfsJoYIP6bivPkWDIig&heading=10&pitch=-16&fov=71.11) · [Model](http://localhost:5173/#sv=VcxUfsJoYIP6bivPkWDIig,10,-16,45.135) against [Single cab and yellow fog lights](https://www.google.com/maps/@?api=1&map_action=pano&pano=ifgyJaTM-vsE-hBpCA65ng&heading=232&pitch=-12&fov=90.62) · [Model](http://localhost:5173/#sv=ifgyJaTM-vsE-hBpCA65ng,232,-12,60.889). The [pickup](kentWorkTruck.js) has a single cab, a metal chest behind the mesh and a long bed. The contents below the rails are partly hidden. Follow [Roof box outside the college mailboxes](https://www.google.com/maps/@?api=1&map_action=pano&pano=ifgyJaTM-vsE-hBpCA65ng&heading=288&pitch=-17&fov=73.76) · [Model](http://localhost:5173/#sv=ifgyJaTM-vsE-hBpCA65ng,288,-17,47.139) to [White car near 317 Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=HsTeyYINNzsSEiT6ysx9gQ&heading=357&pitch=-16&fov=73.0) · [Model](http://localhost:5173/#sv=HsTeyYINNzsSEiT6ysx9gQ,357,-16,46.56). Panorama stitching duplicates parts of the wheels on this side. The [survey](measurements/kentCurb.json) uses 88 observations for 23 features, with median RMS 1.94 pixels. Some placements have just one reliable axle. The far wheels, exact yaw and car trims in [both rows](kentCurb.js) are estimates.

Compare [Parking beside the science wing](https://www.google.com/maps/@?api=1&map_action=pano&pano=ifgyJaTM-vsE-hBpCA65ng&heading=183&pitch=-16&fov=73.0) · [Model](http://localhost:5173/#sv=ifgyJaTM-vsE-hBpCA65ng,183,-16,46.56) and [Grey car by the wide campus path](https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=93&pitch=-13&fov=72.62) · [Model](http://localhost:5173/#sv=g0WZlDWuHw2jodmGtx2vNQ,93,-13,46.272). Enter the science yard west of the trailer from the middle of Kent to clear the dark sedan. The last parked vehicles are the [Blue sedan under the residence windows](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=169&pitch=-14&fov=72.25) · [Model](http://localhost:5173/#sv=zXGVABQhmIwYsnHM2-CAOQ,169,-14,45.986) and [Red truck bed west of Edward](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=104&pitch=-4&fov=70.36) · [Model](http://localhost:5173/#sv=zXGVABQhmIwYsnHM2-CAOQ,104,-4,44.575). Run `npm run test:roads` for the swept turn past the sedan and `python3 qa/exercise.py --test orlebar service edward` for the two service lanes, nearby turns and clearance past a house corner on Orlebar.

## College residence at Kent and Edward

Start at [Kent gables at the college residence](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=136&pitch=9&fov=89.43) · [Model](http://localhost:5173/#sv=zXGVABQhmIwYsnHM2-CAOQ,136,9,59.853). Compare [Triple windows at the Edward corner](https://www.google.com/maps/@?api=1&map_action=pano&pano=1auXX0d6WFtwZrvPryeP5w&heading=144&pitch=10&fov=87.44) · [Model](http://localhost:5173/#sv=1auXX0d6WFtwZrvPryeP5w,144,10,58.151), [Residence from Edward](https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=189&pitch=9&fov=81.52) · [Model](http://localhost:5173/#sv=PlBbzK7OAWwsXyCVbaf7Rg,189,9,53.234), [Four gables along Edward Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=164&pitch=3&fov=48.68) · [Model](http://localhost:5173/#sv=w4rQ3U8bVPUkqynJi0w3Gg,164,3,29.473) and [Southern tower over the work site](https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=148&pitch=0&fov=25.84) · [Model](http://localhost:5173/#sv=w4rQ3U8bVPUkqynJi0w3Gg,148,0,15.191). The [survey](measurements/kentResidence.json) records 74 points from 558 observations. The median RMS reprojection error is 1.53 pixels. This measures agreement within the fitted views. It cannot certify inch-level dimensions. [The brick and siding](kentResidence.js) use a fixed datum 2.67 m below the campus report origin. The lawn rises about 9 cm toward the south.

Follow [Concrete walk from Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=132&pitch=-14&fov=72.25) · [Model](http://localhost:5173/#sv=neweqfcJcWUE4CFy0Y1RJA,132,-14,45.986) past [Window on the campus walk](https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=113&pitch=1&fov=45.77) · [Model](http://localhost:5173/#sv=g0WZlDWuHw2jodmGtx2vNQ,113,1,27.577) and compare [Residence entrance between the bins and the lawn](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=138&pitch=0&fov=45.77) · [Model](http://localhost:5173/#sv=neweqfcJcWUE4CFy0Y1RJA,138,0,27.577) against [Canopy beyond the lawn lamp](https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=115&pitch=-4&fov=29.13) · [Model](http://localhost:5173/#sv=g0WZlDWuHw2jodmGtx2vNQ,115,-4,17.181). The pier and the outer edge of the fascia are separate fits. The wall beyond the covered entrance is visible through a narrow gap. The interior depth, hidden slopes, blind positions and portions of the return to the south tower are provisional. The canopy text is illegible. Keep the portico open on foot. [The path](kentResidenceWalk.js) on Edward runs inside the [Stays beside the Edward barrier](https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=130&pitch=-4&fov=75.68) · [Model](http://localhost:5173/#sv=PlBbzK7OAWwsXyCVbaf7Rg,130,-4,48.612). The machinery beyond the second pile still needs work.

Run `python3 qa/exercise.py --test court service edward` and `node qa/topology.js --pavement`. The corrected corner sweep at Cumberland clears the yellow van at local z 180.52. Moving 45 cm toward the van stops the car at 29.10 m. The topology suite also samples the portico and Edward sidewalk at 10 cm intervals.

## East Kent and Edward

Start at [East return at 300 Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=175&pitch=11&fov=64.14) · [Model](http://localhost:5173/#sv=neweqfcJcWUE4CFy0Y1RJA,175,11,40.035). Compare [Science wing medallion from east Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=197&pitch=8&fov=53.95) · [Model](http://localhost:5173/#sv=zXGVABQhmIwYsnHM2-CAOQ,197,8,32.969) and [Paired doors at the end of 300 Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=HsTeyYINNzsSEiT6ysx9gQ&heading=138&pitch=0&fov=45.2) · [Model](http://localhost:5173/#sv=HsTeyYINNzsSEiT6ysx9gQ,138,0,27.211). The [survey](measurements/kentScienceEast.json) includes 33 fits and 312 picks with median RMS 1.73 pixels. The two rigid fragments use a datum 1.62 m below the report origin. The grade rises gently toward the doors. The tight angle hides the depth of the annexe, the duct connection and the lower part of the hopper behind the gate.

Compare [Hopper beside the science wing](https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=134&pitch=0&fov=47.5) · [Model](http://localhost:5173/#sv=g0WZlDWuHw2jodmGtx2vNQ,134,0,28.7), [Tandem trailer by the college](https://www.google.com/maps/@?api=1&map_action=pano&pano=ifgyJaTM-vsE-hBpCA65ng&heading=95&pitch=0&fov=39.59) · [Model](http://localhost:5173/#sv=ifgyJaTM-vsE-hBpCA65ng,95,0,23.637), [White pickup at college bins](https://www.google.com/maps/@?api=1&map_action=pano&pano=HsTeyYINNzsSEiT6ysx9gQ&heading=107&pitch=0&fov=46.34) · [Model](http://localhost:5173/#sv=HsTeyYINNzsSEiT6ysx9gQ,107,0,27.947) and [Open bin at the Kent walk](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=167&pitch=1&fov=46.63) · [Model](http://localhost:5173/#sv=neweqfcJcWUE4CFy0Y1RJA,167,1,28.133). Drive down both lanes, with the trailer on the left or right, and reverse out. The [driver collision check](navGrid.js) projects the car and each obstacle onto both pairs of axes and the bumper bevel normals. The full-width sides overlap across the three probes. At the narrow Orlebar driveway the square corner formerly snagged the house for one simulation step. Run `python3 qa/exercise.py --test orlebar` for the clear turns and the physical stop when steering begins 50 ms later. The former expansion in the axes of the bin alone stopped a straight car that was clear of the angled corner. The road suite compares 2,808 poses to a separate whole-car overlap calculation. The pavement survey still uses a single conservative point as a screening tool.

Run `python3 qa/exercise.py --test service edward` on the study build. The west trial travelled 11.52 m to the doors and the east trial 11.94 m to the bins. Each backed up 9.35 m. Six turns from Kent onto Edward retained at least 3.95 m/s after acceleration with steering onset varied by 1.6 m.

At [Refrigerated trucks from the east](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=289&pitch=-1&fov=58.91) · [Model](http://localhost:5173/#sv=zXGVABQhmIwYsnHM2-CAOQ,289,-1,36.354) compare [White cab-over at 317](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=353&pitch=0&fov=53.31) · [Model](http://localhost:5173/#sv=neweqfcJcWUE4CFy0Y1RJA,353,0,32.539) and [International at the side lane](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=301&pitch=1&fov=54.92) · [Model](http://localhost:5173/#sv=zXGVABQhmIwYsnHM2-CAOQ,301,1,33.623). [The truck and bay survey](measurements/kentCold.json) includes 21 fits and 155 picks with median RMS 2.35 pixels. Tyres and wheelbases align with the visible hubs. Faded lettering on the boxes could not be read confidently. The Street View stations differ in date. The cab-over is absent in some shots of the loading steps.

Drive off Kent between the International and tree position toward [Rubber seal at the overhead door](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=308&pitch=0&fov=37.85) · [Model](http://localhost:5173/#sv=zXGVABQhmIwYsnHM2-CAOQ,308,0,22.546). The tests sweep both directions and both turn entries. The front pad and metalwork are projected from the visible door corners. The depth behind the wall and the narrow lane beyond the guardrail are uncertain. The [pavement](kentLoading.js) follows the slope in short sections, including under the dropped sidewalk. The tree, fence and vehicles up the side lane still need work.

Compare [Grey shingles at 317 Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=308&pitch=3&fov=63.43) · [Model](http://localhost:5173/#sv=g0WZlDWuHw2jodmGtx2vNQ,308,3,39.527), [317 Kent gable facing the street](https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=306&pitch=17&fov=58.91) · [Model](http://localhost:5173/#sv=g0WZlDWuHw2jodmGtx2vNQ,306,17,36.354) and [Paired storm doors at 317](https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=298&pitch=-2&fov=39.84) · [Model](http://localhost:5173/#sv=g0WZlDWuHw2jodmGtx2vNQ,298,-2,23.796). The [317 survey](measurements/kent317.json) has 38 intersections and 278 image picks with median RMS 1.56 pixels. The main ridge, storm doors and centre railing are visible from multiple positions. The rear foundation and the depth of the taller building behind the green roof remain approximate.

At [Cold store and blue pallet on Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=309&pitch=-4&fov=52.05) · [Model](http://localhost:5173/#sv=neweqfcJcWUE4CFy0Y1RJA,309,-4,31.694) compare [Loading platform between the two doors](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=321&pitch=-1&fov=57.89) · [Model](http://localhost:5173/#sv=neweqfcJcWUE4CFy0Y1RJA,321,-1,35.654). The steps, both sides of the centre rail and the dock approach have walk tests in qa/topology.js. The photographed vehicles and foliage change between stations. Use the clear view for the slats of the pallet and the hardware on the insulated door.

The east Kent profile in src/roadGrade.js and tiepoints.py uses relative camera heights from repeated roof, door and pole details. The camera at X 377.42 anchors the fit. A 2.6% fall for 54 m, then 1.4% and 0.6% approximates the change. Projections are least certain along Edward and beyond the last controls. The 317 fragments share the rigid roof datum of 305, 1.2 m below the tiepoint report origin. Add 1.2 to the report height when using this datum. The foundation and paving follow local grade. Run npm run test:grade after any changes.

Kent now crosses Edward and continues partway along the park. Compare [Kent between the loading drives](https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=47&pitch=0&fov=100) · [Model](http://localhost:5173/#sv=g0WZlDWuHw2jodmGtx2vNQ,47,0,72.156), [Edward Street at Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=134&pitch=-7&fov=87.84) · [Model](http://localhost:5173/#sv=By7F3nJthWUqyarzn8YB0Q,134,-7,58.489) and [Edward road closure facing south](https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=130&pitch=-4&fov=75.68) · [Model](http://localhost:5173/#sv=PlBbzK7OAWwsXyCVbaf7Rg,130,-4,48.612). The barriers reflect the photographed works. North Edward and both directions of Kent have open connections. Kent changes from one way to two way at the crossing, represented by two corridors with the same street name. The visible centre lines and stop signs do not impose driving restrictions.

The 6.032 km route has 21 street names. [Measurements](measurements/kentEast.json) include 60 fits and 238 picks with a median RMS of 2.31 pixels. The approach grades, obscured curb radii and extent of the paving inside the service yards are approximate. Run `node qa/topology.js --pavement` to check the turns, wheel paths and coverage. Run `python3 qa/exercise.py --test edward` on a fresh study build for six powered turns onto Edward.

Continue at [Paved apron at 317 Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=299&pitch=-10&fov=80.73) · [Model](http://localhost:5173/#sv=neweqfcJcWUE4CFy0Y1RJA,299,-10,52.6) and [College loading drive from west](https://www.google.com/maps/@?api=1&map_action=pano&pano=HsTeyYINNzsSEiT6ysx9gQ&heading=110&pitch=-6&fov=77.61) · [Model](http://localhost:5173/#sv=HsTeyYINNzsSEiT6ysx9gQ,110,-6,50.119). Fit the trailer and the parked rows before continuing the college residence, the wing opposite and the Edward duplex. Recheck access around each obstacle. The street currently ends at Euston X 513.951, Edward at Z 188.813. Compare [Kent toward the park](https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=47&pitch=0&fov=100) · [Model](http://localhost:5173/#sv=PlBbzK7OAWwsXyCVbaf7Rg,47,0,72.156). The standalone and its bake still reflect the previous release.

Compare [Adult Education entrance on Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=eR532q5_Izsm2uaaITaD1g&heading=329&pitch=0&fov=25.56) · [Model](http://localhost:5173/#sv=eR532q5_Izsm2uaaITaD1g,329,0,15.025). The transom reads 305 Kent. Walk north from the Kent sidewalk to the two handrails. The [wing survey](measurements/kentAdult.json) has 49 fits and 364 picks with a median RMS of 2.47 pixels. Each observation records station, bearing, pixel X and Y, zoom and pitch. At this entrance the embedded panoramas stopped magnifying above a zoom of about 3.14. The close views were taken again at 3.136. Check the returned field of view when measuring small details.

Compare [Adult Education west arcade](https://www.google.com/maps/@?api=1&map_action=pano&pano=sJF83Z_9uYOV7juVWIPkMg&heading=3&pitch=6&fov=49.28) · [Model](http://localhost:5173/#sv=sJF83Z_9uYOV7juVWIPkMg,3,6,29.866) with [Brick end wall at Adult Education](https://www.google.com/maps/@?api=1&map_action=pano&pano=VcxUfsJoYIP6bivPkWDIig&heading=314&pitch=9&fov=84.67) · [Model](http://localhost:5173/#sv=VcxUfsJoYIP6bivPkWDIig,314,9,55.821). The seven bays on each side, stair lights, end panels, hood, low pair of windows and the connector sit on the measured hall datum. The lawn drops 216 mm locally to expose the two risers. The walking support in [kentAdultEntry.js](kentAdultEntry.js) and the tests in qa/topology.js account for this.

At [Timber landing off Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=HsTeyYINNzsSEiT6ysx9gQ&heading=304&pitch=-4&fov=36.88) · [Model](http://localhost:5173/#sv=HsTeyYINNzsSEiT6ysx9gQ,304,-4,21.945) check the open rail, timber flight and concrete approach. Compare [Community mail boxes by the east steps](https://www.google.com/maps/@?api=1&map_action=pano&pano=ifgyJaTM-vsE-hBpCA65ng&heading=305&pitch=-2&fov=70.36) · [Model](http://localhost:5173/#sv=ifgyJaTM-vsE-hBpCA65ng,305,-2,44.575). The back of the platform, obscured windows, blinds, connector depth and unseen faces of the building remain approximate. The clear views of the east stair glass all share a single station. Its width and mullions use projection onto a provisional plane at Z 213.85 in the Euston frame. The depth behind it is uncertain.

Compare [154 Cumberland Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=DbO-0ywbB0arpTbadzer5Q&heading=49&pitch=5&fov=82.3) · [Model](http://localhost:5173/#sv=DbO-0ywbB0arpTbadzer5Q,49,5,53.872) and [Balconies over the parking drive](https://www.google.com/maps/@?api=1&map_action=pano&pano=lUgPwmunqJzMqVF3sLNBdg&heading=1&pitch=3&fov=44.92) · [Model](http://localhost:5173/#sv=lUgPwmunqJzMqVF3sLNBdg,1,3,27.03). The [measurements](measurements/cumberland154.json) give 43 points from 184 observations, with median RMS 1.18 pixels. The two vehicles north of the maple now have centres at Z 162.794 and 173.672 in the Euston frame. Their lateral positions allow for tyre width and curb clearance. The centre path from the sidewalk to the door should be clear.

Use [Leaded door at 154 Cumberland](https://www.google.com/maps/@?api=1&map_action=pano&pano=DbO-0ywbB0arpTbadzer5Q&heading=55&pitch=0&fov=31.74) · [Model](http://localhost:5173/#sv=DbO-0ywbB0arpTbadzer5Q,55,0,18.773) to check the oval glass details, number and posts. The south return has three staggered windows and two smaller lights. The fence line behind the tree, north return, backs of balconies, blinds, roof depth and colour of the sunlit siding have less evidence. The smallest lines on the parking plate are unreadable. The porch light, parking plate and drive have been refitted with new captures at zoom 3.136. Both original closer links remain in the register.

Start at [Montgomery Hall service drive](https://www.google.com/maps/@?api=1&map_action=pano&pano=ap58T3ERBIIi0y0okj4nFg&heading=44&pitch=-4&fov=87.84) · [Model](http://localhost:5173/#sv=ap58T3ERBIIi0y0okj4nFg,44,-4,58.489). The [stair entrance](montgomeryStair.js) uses the 2.56 m datum of the hall. Its restriction plates differ. The fire lane sign faces out from the planter, the tow zone sign sits on the exposed brick end. Compare [Montgomery Hall fire lane entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=ap58T3ERBIIi0y0okj4nFg&heading=55&pitch=-2&fov=39.33) · [Model](http://localhost:5173/#sv=ap58T3ERBIIi0y0okj4nFg,55,-2,23.478) at the same station. The roof and last window divisions toward the dock remain approximate.

Compare [White hatch and crossover at Montgomery Hall](https://www.google.com/maps/@?api=1&map_action=pano&pano=lUgPwmunqJzMqVF3sLNBdg&heading=35&pitch=-15&fov=98.53) · [Model](http://localhost:5173/#sv=lUgPwmunqJzMqVF3sLNBdg,35,-15,68.05). Five vehicles occupy the street from the fire lane to the barricades. The first white car is centred at Euston Z 198.184, around three metres beyond its earlier placement. The extra dark car previously in that row is the type now used in the rear lot. The [survey](measurements/montgomeryDrive.json) contains 318 observations and 46 points with median RMS 1.68 pixels. Wheel centres, mirrors and the antenna constrain the row. The far hatch is visible through the gap in the trees. Its position and angle have more uncertainty.

Drive [Between the maples at 154 Cumberland](https://www.google.com/maps/@?api=1&map_action=pano&pano=Y7o34TJOcc8Op1XqG-BpqA&heading=46&pitch=-6&fov=94.98) · [Model](http://localhost:5173/#sv=Y7o34TJOcc8Op1XqG-BpqA,46,-6,64.775). The [sloped ground](montgomeryDrive.js) carries separate lanes, a grassy divider, a curved approach to gravel and the concrete apron at the hall. Run `node qa/topology.js --pavement` for both turning directions, lateral clearance, obstacles and the gap to the door. After `npm run study`, use `python3 qa/exercise.py --test montgomery` for two powered runs with braking and reverse. Keep the bend clear below the balconies. Study the low service building and loading ramp beyond the hall from another station before deciding on their depth. The current drive stops short of the roller door. The hedge line, canopy of the trees, concealed wall faces, cable heights and grade at the far end remain estimates.

## Cumberland opposite Holland College

Enter [Parking court opposite Montgomery Hall](https://www.google.com/maps/@?api=1&map_action=pano&pano=Y7o34TJOcc8Op1XqG-BpqA&heading=240&pitch=-5&fov=66.31) · [Model](http://localhost:5173/#sv=Y7o34TJOcc8Op1XqG-BpqA,240,-5,41.592). The white hatch occupies the narrow gravel drive. Take the wider opening past the bins to reach the back of the lot. In the Euston frame the clear line is Z 179.17. The line at 180.52 reaches the yellow van. Run `python3 qa/exercise.py --size 800x465 --test court` after a study build. This checks both lines from X 302.5 and also reverses out from behind the hatch at Z 168.948.

Compare [Grey shingles at 147 and 151 Cumberland](https://www.google.com/maps/@?api=1&map_action=pano&pano=ap58T3ERBIIi0y0okj4nFg&heading=222&pitch=3&fov=87.44) · [Model](http://localhost:5173/#sv=ap58T3ERBIIi0y0okj4nFg,222,3,58.151) with [Green dormer at 161 Cumberland](https://www.google.com/maps/@?api=1&map_action=pano&pano=vV053zMYi0DSmRivHeqxvw&heading=227&pitch=6&fov=80.73) · [Model](http://localhost:5173/#sv=vV053zMYi0DSmRivHeqxvw,227,6,52.6). Check the short eaves and the right end of each roof over the lane. Keep the side walk at 147 separate from the raised landing at 151. The two porches and the gables use a fixed floor. Terrain, the bin rows, parked wheels and the edges of the two driveway cuts follow [the bank](cumberlandCourt.js). The pole between the drives carries the span through to Fitzroy.

The [survey](measurements/cumberlandCourt.json) has 487 observations and 77 fitted points with a median RMS of 1.94 pixels. Compare [Outbuilding beyond the cone](https://www.google.com/maps/@?api=1&map_action=pano&pano=DbO-0ywbB0arpTbadzer5Q&heading=203&pitch=2&fov=29.71) · [Model](http://localhost:5173/#sv=DbO-0ywbB0arpTbadzer5Q,203,2,17.536) to the opposing angle above the fence. Its far end, unseen walls, tree crowns and the grade past the van are estimates. The rear balconies and steps of the light building beyond the cars still need a separate survey. Keep the approach to those stairs open. The two existing stair points constrain the end of the lot.

## Weymouth between 158 and 168

Start at [Grey gable at 164 Weymouth](https://www.google.com/maps/@?api=1&map_action=pano&pano=qv_eLVwS3C2z354eQLXz9g&heading=44&pitch=6&fov=88.24) · [Model](http://localhost:5173/#sv=qv_eLVwS3C2z354eQLXz9g,44,6,58.829) and check the lower roof against [Red door at 164 Weymouth](https://www.google.com/maps/@?api=1&map_action=pano&pano=qv_eLVwS3C2z354eQLXz9g&heading=39&pitch=-7&fov=57.22) · [Model](http://localhost:5173/#sv=qv_eLVwS3C2z354eQLXz9g,39,-7,35.193). The second pass extended the drip edge to the start of the centre pane, added the cable span between existing poles and filled out the garden beds. At column 450 in the first view the upper cables cross near rows 73 and 90, the next pair near 130 and 139, and the low bundle near 175, 180 and 188. Cable sag is approximate. The [measurement file](measurements/weymouth164.json) includes 330 observations from five stations for 34 points, with 2.98 px median fit error. Side sash depths use a projection onto the return wall, as the tree hides those panes from most other stations. Keep both rear walls and the dark ridge height at [166 Weymouth Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=pR_0Eyt5urGQkwa7LW-Z6Q&heading=62&pitch=4&fov=82.3) · [Model](http://localhost:5173/#sv=pR_0Eyt5urGQkwa7LW-Z6Q,62,4,53.872) provisional.

At [Gravel lane beside 166 Weymouth](https://www.google.com/maps/@?api=1&map_action=pano&pano=pR_0Eyt5urGQkwa7LW-Z6Q&heading=45&pitch=-7&fov=75.3) · [Model](http://localhost:5173/#sv=pR_0Eyt5urGQkwa7LW-Z6Q,45,-7,48.315) check the strip beside the existing blue chair. The browser test drives 18.08 m into the lot, brakes and backs out. At [Hatchback beside 164](https://www.google.com/maps/@?api=1&map_action=pano&pano=LeRxSVBWtS4UFAGtARL92g&heading=10&pitch=-7&fov=64.14) · [Model](http://localhost:5173/#sv=LeRxSVBWtS4UFAGtARL92g,10,-7,40.035) the apron is blocked by the actual car. The 20 cm pavement scan flags a seventh patch behind that car. Run `node qa/topology.js --pavement` and `python3 qa/exercise.py --size 800x465 --test weymouth`. These tests cover approaches from both directions and the two walks to the red doors.

## Holland College and Kent Street

The development source continues around the corner from 271 Kent. Open [Blue shingles at Kent and Weymouth](https://www.google.com/maps/@?api=1&map_action=pano&pano=xPLBOgiXJfvN8pT-6eYSyA&heading=306&pitch=6&fov=88.24) · [Model](http://localhost:5173/#sv=xPLBOgiXJfvN8pT-6eYSyA,306,6,58.829) for the one-storey bay, then [158 Weymouth Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=w6boS6XZhi4bjk7k9bBu8A&heading=35&pitch=6&fov=88.63) · [Model](http://localhost:5173/#sv=w6boS6XZhi4bjk7k9bBu8A,35,6,59.169) for the full-height bay. The [53 fits](measurements/weymouth158.json) use 375 observations at eight stations. The median reprojection error across fits was 2.16 pixels. The door post reads 158 in [the detail view](https://www.google.com/maps/@?api=1&map_action=pano&pano=w6boS6XZhi4bjk7k9bBu8A&heading=28.5&pitch=1.4&fov=19.33). The eaves, chimney and two dormers use the campus datum. [The sloping lawn](weymouth158Drive.js) uses local terrain heights.

At [Outside staircase behind 158](https://www.google.com/maps/@?api=1&map_action=pano&pano=arLgB-lEIj_48bjO5ibleA&heading=287&pitch=2&fov=42.72) · [Model](http://localhost:5173/#sv=arLgB-lEIj_48bjO5ibleA,287,2,25.622), the small outer landing is lower than the door platform. The stair drops away from Kent. Its lower run is partly hidden. At [Gravel drive at 158 Weymouth](https://www.google.com/maps/@?api=1&map_action=pano&pano=LeRxSVBWtS4UFAGtARL92g&heading=49&pitch=4&fov=73.0) · [Model](http://localhost:5173/#sv=LeRxSVBWtS4UFAGtARL92g,49,4,46.56), the sedan and truck line up on the right. The black car faces out from the shed. The shed position is estimated from one clear station. In a study build run `python3 qa/exercise.py --size 800x465 --test weymouth` to drive in and reverse from the parked car. The two measured bins on the Kent side limit the last metre next to 271.

Open [Kent at Weymouth Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=PKxhmMVn35lbxtbbDlWouQ&heading=46&pitch=-5&fov=100) · [Model](http://localhost:5173/#sv=PKxhmMVn35lbxtbbDlWouQ,46,-5,73.675) to see the new approach. Check the painted separator, the utility pole in the parking strip and the two near-perpendicular spaces at the end of the angled row. Try [Holland College welcome board](https://www.google.com/maps/@?api=1&map_action=pano&pano=d3GnhR-NRmyk_BFVfcyzVw&heading=118&pitch=3&fov=89.03) · [Model](http://localhost:5173/#sv=d3GnhR-NRmyk_BFVfcyzVw,118,3,59.511) from across the island. The [shelter](kentShelter.js) and sign use original drawn panels. The poster reflects the photograph date. Hidden details of its frame, the underside of the cabinet, wire attachments and the exact height of the grass under the braces are estimates.

The [wellness centre](kentWellness.js), [grey house](kent277.js) and [white dormer](kentWhite.js) now continue west from 281. Compare the [275 Kent ramp](http://localhost:5173/#sv=a6ChVf4apMu3K73PCUOfLA,329,0,32.114) to the [photograph](https://www.google.com/maps/@?api=1&map_action=pano&pano=a6ChVf4apMu3K73PCUOfLA&heading=329&pitch=0&fov=52.67). The [measurements](measurements/kentWellness.json) use 470 picks on 61 features. The [walk surface](kentRamp.js) interpolates the local grade under each landing and run. If the grade changes, recheck the corner clearances and the walk from the sidewalk past the SUV. The tree crowns, back walls, obscured roof returns, stair depths, sign feet and rail fixings are approximate. The west door at 281 now has its two low steps. Check the garage glimpsed between 277 and 281, the blue house and drive west of the white dormer and the rear of the campus court next. The bin at the end of the gravel drive was too uncertain to place. Preserve the approach and the clearance at the foundation.

The parking behind 295 and the three office fronts are in [the north measurements](measurements/kentNorth.json). Inspect the signs from [President’s Office at 285 Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=3_cyaoqMgAShxLQL4KfwDA&heading=318&pitch=7&fov=90.62) · [Model](http://localhost:5173/#sv=3_cyaoqMgAShxLQL4KfwDA,318,7,60.889) and turn into the apron from [Kent garage approach](https://www.google.com/maps/@?api=1&map_action=pano&pano=yG2VggjknyelhDYKe-gRaw&heading=323&pitch=4&fov=52.99) · [Model](http://localhost:5173/#sv=yG2VggjknyelhDYKe-gRaw,323,4,32.326).

The [west wing study](continuation/kent-west.json) records the original six angles. It remains reproducible with `python3 continuation/kent.py`. The active [west measurements](measurements/kentWest.json) now cover both wings, the [atrium](kentAtrium.js), arch, side entrance and streetscape. Use [Holland College glazed entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=TKcfAtuMoqAF4aoG0Pyrzg&heading=126&pitch=3&fov=76.45) · [Model](http://localhost:5173/#sv=TKcfAtuMoqAF4aoG0Pyrzg,126,3,49.211). Revisit the plain west return behind the welcome board, the path beyond the arch, the long court glimpsed behind it, the banners, side landing and ramp at the pedestrian mall. Recheck the slope and low arch from an opposing position. The roof returns and the building depths beyond the visible walls are provisional.

The [junction measurements](measurements/kentLoop.json) use 191 picks on 42 details. The west Kent cut ends at Euston X 129.84, Z 240.486 to 251.849. The southern Weymouth cut ends at local X −272.34. In [the route](navGrid.js), the centre through the parking flare uses lane edges. The [pavement mesh](kentLoop.js) covers all the stalls. Future additions should share the end cuts. The previous ADL boundary toward Longworth is unchanged.

The [Cumberland approach](campusRoad.js) meets [Kent](kentCampus.js) at the crosswalk. Kent ends at Euston X 380 m, between Z 240.51 and 253.02 m. Share that cut when extending the road. Revisit the missing parked row, homes and drives opposite Montgomery Hall, tree crowns, sign positions and gravel edge on Cumberland. The rear faces of the hall and 300 Kent are estimates. Check the stone brightness, entrance planting and accessible parking alignment from [300 Kent Street entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=qdNb1uxM_4_42Wc-0VpdHg&heading=125&pitch=7&fov=84.67) · [Model](http://localhost:5173/#sv=qdNb1uxM_4_42Wc-0VpdHg,125,7,55.821). Use [Montgomery Hall front lawn](https://www.google.com/maps/@?api=1&map_action=pano&pano=zfC8rfmRvZkroP0brjY6qw&heading=331&pitch=6&fov=81.91) · [Model](http://localhost:5173/#sv=zfC8rfmRvZkroP0brjY6qw,331,6,53.552) for the thirteen front bays.

[Montgomery](measurements/montgomery.json) and [300 Kent](measurements/kentCollege.json) supply 61 fitted points from 309 observations. Keep the Fitzroy profile and the campus flag. [Camera heights](comparison_heights.py) use repeated features across 12 stations with S0 fixed at 2.55 m. The 0.035 m median height residual describes internal agreement only. The image fit cannot establish inch accuracy. [Tie points](tiepoints.py) report campus heights relative to a plane 2.56 m below the end of the Fitzroy grade. [Road grade](src/roadGrade.js) fixes the hall to that plane. For the science building and courtyard the rigid offset is −3.76 m with a compensating +1.20 m group translation. Keep the JavaScript, shader and Python grade functions together.

## Orlebar Street

Start at [the Euston connection](https://github.com/shahrdazri-ctrl/PEI/commit/a1299a4c5d94ea6b729463c053d90b272dc712fc). Open [Orlebar Street](http://localhost:5173/#sv=CR1jFefq7EGxwf8p7Es1Ew,332,-4,71.779) and [233 Euston](http://localhost:5173/#sv=N1FA2-pvDclx-i2_ojsxKA,308,12,71.779). The [measurements](measurements/orlebarEntry.json) record 367 observations of 104 features. The photographs differ in date. The dark finish on the return of 225 follows the view from Orlebar. Keep its two end sashes and the gate below the stairs. The depth behind the green gable, garage roof, grade of the apartment lawn and rear wall beyond the parking ramp are estimates. Compare the windows from the front and the low end of the bank before changing the grade.

The [road](orlebarRoad.js) meets the existing drives and stops at world X −374.02, Z 596.621 to 603.843. Euston stops at local X 91.06. Extend from those cuts using new photographs. Do not bridge the missing stretch to Gerald without registering intermediate cameras.

The second section crosses [Gerald](orlebarGerald.js) and links [Hillcrest](orlebarHillcrest.js) to the drive at the split-level house. Check [the four-way stop](http://localhost:5173/#sv=EMJFgyjcre9M0tZJ92tA8w,155,-6,70.651) and [the gravel](http://localhost:5173/#sv=-9qmw1x5I86hUMbPp93IlA,281,-9,68.788). The [observations](measurements/orlebarGerald.json) locate the crossing, sign and pole positions, fence returns and driveways. Preserve the station sequence in cameras.json. The additional Orlebar cameras were appended in the direction of travel toward Hillcrest. The ends of this section are at world X −78.002 and 52.574. Gerald ends at local X 129.104. The turn into the side lane follows the white sedan along the cedar fence. Bin positions and depth of that lane are approximate. Vehicles seen in motion are excluded. The cars across from Hillcrest follow the older photograph from the stop.

The yellow house and the apartments with exterior stairs at the Gerald crossing, the houses across from Hillcrest, the rest of the side lane and the junction with Gay Avenue are still incomplete. Check the lawn height along the white gable and the timber landing against opposing angles. The measured turn into the lot leaves very little clearance near the angled fence. Keep the gate and its collision rectangle aligned.

## Driving and access

At **Twin drive at 48 Summer**, compare the two doors and the grass between the cracked and smooth strips. The [yard shader](yardShader.js) mixes broad gravel with painted asphalt. The driving grid previously sampled only gravel, leaving one side blocked. It now also reads the asphalt weight at each sample. The threshold 0.571 is halfway through the change from sand to slate in the shader. Both tracks stop under the garage doors. The earlier material continued through the entire building and produced a disconnected strip on the far side. The back yard remains unverified.

Run `python3 qa/exercise.py --size 800x465 --test summer` to start on each strip, accelerate, stop at the wall and reverse. The offline road test also checks the grass and both doors.

[Navigation](navGrid.js) samples the paved triangles every 20 cm. A 1.04 m allowance lets the body clear a driveway lip. Place the car inside a parking bay with the camera pointed along the bay to test departure. Pole and gate collisions still apply. Run `npm run test:roads` and, after `npm run study`, run `python3 qa/exercise.py --size 800x465 --test lots campus kent weykent orlebar gerald`. This covers both turns from Weymouth, the Cumberland turn, off-lane starts, the garage turn, grass stop and reverse, twelve powered turns on the Euston and Orlebar approaches and 36 at Gerald, Hillcrest and the two drives.

Run `node qa/topology.js --pavement` for the eight remaining isolated patches of at least 5 m² at 20 cm spacing. They connect in a test without parked vehicles. The largest is at world (−581.46, 687.31) in oleKingCottageGardens.js. Check the parked vehicle position against the photographs before changing anything. The lawn at 202 Hillsborough, the walk up the stairs from Fitzroy and the flower beds by the chapel share textures with other surfaces. Their geometry stays visible and walkable. The scan tests a single point. Keep the full footprint and powered tests for access. The upper end of the short drive at 13 Orlebar is bounded by porch lattice. The parked wagon and crossover leave both adjacent drives accessible.

## Earlier ADL release

[Download 3.12.0](https://github.com/shahrdazri-ctrl/PEI/raw/3169c38f2991ec1e50ad75be9e301354792b4cd8/Charlottetown/Charlottetown.html) · [3.12.0 geometry](https://github.com/shahrdazri-ctrl/PEI/commit/3ca9db3c5deccc7e7ac166015fe9afade8c9c53e) · [Illustrated tour](PROJECT.md) · [Measurement notebook](continuation/README.md)

The 3.12.0 standalone SHA-256 is `09d7e5f9fb0ef32c5d7e876303c29d38e6bb37fcb95ea3bc1719083ec6267b57`. It uses 3,189 cells, 12,244,760 samples and 541 reflection probes. The register covers 530 location files, 448 named street views and 17,850 observations. It retains every direct link and camera key from the 3.11.0 handoff.

## Current boundary on Weymouth

Continue from **the tall white rib by the blue stripe**, facing the last six cars in the ADL row. Compare [W35](https://www.google.com/maps/@?api=1&map_action=pano&pano=f-HhWOM8hKaeHT7Pol0sIw&heading=317&pitch=-3&fov=100) and [W36](https://www.google.com/maps/@?api=1&map_action=pano&pano=SYhIuyoFsfW3aXtt19BUaA&heading=317&pitch=-3&fov=100) from the registered cameras. Open the [notebook](http://localhost:5173/continuation/#W36) and choose **Load Street View**. Use **Lane split on Weymouth** in Places. The left edge of the second striped wall, the enclosed equipment below it, the next high vents and the white pickup still need a pass. The neighbouring lot and opposite storefront are open work.

The [last cut](weymouthDairy.js) is Weymouth X −49.337 m (Euston Z 49.337 m), at the end of the third broken white stripe. The new section shares its first cut with [the previous route](weymouthFitzroy.js). It adds about 41.5 m and takes the route network to 5.216 km. The curb positions, driveway transitions and lane flare are estimated from W33–W36. Keep the road level until its slope can be established independently. The raised parking surface approximates the change in height visible behind the walk.

The [western measurements](measurements/adlWestWing.json) use a local list of five stations, W32–W36 in order. The [comparison fit](comparison_heights.py) uses nine shared features to extend the eye correction to W36 at 3.608 m. This is a relative camera height. It does not establish road elevation. Leave the last station out of the baseline when recalibrating it. Check the wall, then [the parked row](adlWestParking.js) from both directions. The ends of cars are less certain than the building corners.

Register [W37](https://www.google.com/maps/@?api=1&map_action=pano&pano=2-w2-uQ2iFDtob0iOfezyw&heading=317&pitch=-3&fov=100) through [W42](https://www.google.com/maps/@?api=1&map_action=pano&pano=CTCnSet_h8pOV_RqTV3AHg&heading=317&pitch=-3&fov=100) with repeated features before extending the road through the signals. These six panoramic viewpoints are still outside the active camera register. Start with the high rib, the cabinet and the western curb. Preserve the separate survey drafts for the obscured roofs and distant trees.

## Fitzroy and the loading lane

* From [F02](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=328&pitch=1&fov=94.96), open **Four blue blinds at ADL** and press **I**. The [high bank](adlWindows.js) starts at Euston X 189.02. Its four newly measured horizontal divisions fit F02–F04 to 0.58–1.05 px RMS. The [lower bank](adlLower.js) and [final bank](adlBrick.js) continue to X 228.18. Recheck the step in [F03](https://www.google.com/maps/@?api=1&map_action=pano&pano=k2lGLGd-mGcLPTO1tES_fA&heading=327.5&pitch=1.5&fov=93.06) and [C07](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=239.5&pitch=4.5&fov=45.78). The three rigid floor stations across the frontage keep the top of each parapet level.
* From [Y07](https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=294.5&pitch=3.5&fov=87.38) and [Y08](https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=273&pitch=3&fov=86.83), compare [the light sectional door and red siding](adlYard.js), [gate](adlGate.js), [radio equipment](adlTower.js) and [three cylinders](adlTanks.js). The third cylinder is partly hidden even in [Y11](https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=254.5&pitch=2.5&fov=77.59). Its diameter and service runs are approximate. The two full-size trucks use [custom geometry](adlTrucks.js) and have separate source entries. The dock’s hidden return was shortened to clear the trailer. Rear roof depths, parts of the graphics, gate hardware and interior detail behind the glass remain estimates.
* Measurements in the [active directory](measurements/) include the verified subset of the original notebook and additional observations. The original 257 picks and 47 draft fits remain available for comparison. Check each new point against the photographs. Use the [release checklist](HANDOFF.md#release-checklist) after changing the mesh.

![Weymouth loading seal and stone wall from W35](guide/after-west.jpg)

The blue pickup and all six vehicles in the row use existing fleet models. The pale-blue tanker and white semi have their own bodywork. Closer views at W37 and W39 resolved details that blurred at the wide setting. Use the [north wall study](continuation/README.md#north-wall-study) for the cabinet, service steps, vents and seven direct camera settings. W38 shows the turn arrow on the pavement and the far end of the striped wall. W40 shows the stop line, crossing, signal arms and controller cabinet. The opposing storefront, road beyond the third dash and the Longworth junction are still unbuilt.

## Archived 3.11.0 starting point

The following field notes describe the original baseline. Use the current boundary above to resume.

**Resume on Fitzroy Street, immediately to the right of the blue ADL fascia.** Open [the first photo, F02](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=328&pitch=1&fov=94.96). The last modeled detail on this face is the trim beside the stone veneer. The first unbuilt section is the tall bank of four windows. Further along are the two lower window banks, the end of the white brick and the service yard. Keep the glass corner, existing entrance, lawn, lettering, diagonal path and steps.

[Project and illustrated tour](PROJECT.md) · [Next block and dimensions](continuation/README.md) · [55 photos in order](continuation/Photos.md) · [Model files and sources](Model-references.md) · [All photo links as CSV](Street-View.csv) · [Build and controls](README.md) · [Download 3.11.0](https://github.com/shahrdazri-ctrl/PEI/raw/40b0fb459e9585859430a834085dbf7514357105/Charlottetown/Charlottetown.html)

| Checkpoint | Where to look |
| --- | --- |
| Working repository | [shahrdazri-ctrl/PEI](https://github.com/shahrdazri-ctrl/PEI) on [main](https://github.com/shahrdazri-ctrl/PEI/commits/main/). Active folder [Charlottetown](./). The [original Maloney walkthrough](../maloney/) is preserved separately. |
| Frozen viewer | [Release commit](https://github.com/shahrdazri-ctrl/PEI/commit/40b0fb459e9585859430a834085dbf7514357105) · [Exact model source](https://github.com/shahrdazri-ctrl/PEI/tree/40b0fb459e9585859430a834085dbf7514357105/Charlottetown) · [Portable HTML on GitHub](https://github.com/shahrdazri-ctrl/PEI/blob/40b0fb459e9585859430a834085dbf7514357105/Charlottetown/Charlottetown.html) |
| Last two geometry passes | [Glass bays and striped returns](https://github.com/shahrdazri-ctrl/PEI/commit/56424854e808c16bb446fe212c101efa9fb70293) then [office, sign, steps and ground](https://github.com/shahrdazri-ctrl/PEI/commit/21e77d36f42791416bb2cb4878f867e052b9bb1f) |
| Starting orientation | Panorama `DRyEcBTgyutilY5xygO3WQ`, compass 328°, pitch +1°, zoom 0.871. World X −502.54, Z 761.39. The viewpoint is in the road. |
| First 3D comparison | Paste `#sv=DRyEcBTgyutilY5xygO3WQ,328,1,64.739` in **Places** or append it to the running app URL. [Open at the default Vite port](http://127.0.0.1:5173/#sv=DRyEcBTgyutilY5xygO3WQ,328,1,64.739). |
| First measurement | [Notebook at the default port](http://127.0.0.1:5173/continuation/#F02) · [15 points on F02 and all other picks](continuation/Picks.csv) · [First estimates](continuation/Fits.csv) · [Raw four-pane measurements](continuation/adl-windows.json) |

![Three.js view of the office edge where construction stopped](guide/receiving.jpg)

*An existing render facing [the blue fascia](https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=352&pitch=4.5&fov=81.13). The open ground beyond the right edge of the stone is where work stopped. Compare [F01](https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=355&pitch=0.5&fov=94.76), [F02](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=328&pitch=1&fov=94.96), [F03](https://www.google.com/maps/@?api=1&map_action=pano&pano=k2lGLGd-mGcLPTO1tES_fA&heading=327.5&pitch=1.5&fov=93.06) and [C07](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=239.5&pitch=4.5&fov=45.78) to see what belongs there. The blank area in this render is not evidence of an empty lot.*

## Start the next session

A short brief to give the next agent is included below. The links point to the active branch. Compare its newest commits to this checkpoint before deciding where to begin.

```text
Continue the Charlottetown Three.js project in https://github.com/shahrdazri-ctrl/PEI
Read https://github.com/shahrdazri-ctrl/PEI/blob/main/Charlottetown/HANDOFF.md
and https://github.com/shahrdazri-ctrl/PEI/tree/main/Charlottetown/continuation
Check the newest commit and keep any later work. Version 3.12.0 reaches
the tall white rib on Weymouth by the six parked cars. Compare W35 and W36.
Start with the equipment enclosure, then the vents and parking to the north.
Use W37–W42 to extend the route after registering their cameras.
https://www.google.com/maps/@?api=1&map_action=pano&pano=SYhIuyoFsfW3aXtt19BUaA&heading=317&pitch=-3&fov=100
Use direct Google Street View imagery only for location evidence. Work in the
editable JavaScript, keep the photo links, check before and after from several
angles, and commit and push each verified pass to this repository. Rebuild the
portable HTML for a release. Identify the first unbuilt feature at the next stop.
```

**Jump to** [setup](#get-a-working-copy) · [first pass](#first-modeling-pass) · [photos and measurements](#how-to-find-and-record-a-photo) · [scene files](#editing-the-scene) · [release checks](#release-checklist) · [troubleshooting](#if-something-goes-wrong)

## Get a working copy

Use the newest main branch. The commit above identifies the baseline for comparison. It predates these handoff notes. If working in an existing checkout, inspect `git status -sb`, `git remote -v`, `git fetch origin` and `git log --oneline --decorate -8` before editing. Preserve any local work. With a clean main and no divergent commits, `git pull --ff-only` brings in the latest version.

```sh
git clone https://github.com/shahrdazri-ctrl/PEI.git
cd PEI/Charlottetown
node --version
npm ci
python3 continuation/review.py --frame F02
node source.js adlReceiving.js
npm run dev -- --host 127.0.0.1
```

Open the address Vite prints and the same address with `continuation/#F02` appended. The notebook reads the repo’s drafts via HTTP. It is a separate development aid. The **Open 3D view** link there opens the last portable build. Use the Vite app itself for live edits. The notebook also runs under `python3 -m http.server 8011 --bind 127.0.0.1` from `Charlottetown/` at [port 8011](http://127.0.0.1:8011/continuation/#F02). The static server can display [the compiled viewer](http://127.0.0.1:8011/Charlottetown.html#sv=DRyEcBTgyutilY5xygO3WQ,328,1,64.739). The source entry page needs Vite.

The [manifest](package.json) accepts Node 20.19 within the 20 series or 22.12 and later. The last build used Node 24.22.3, npm 11.19.1, Three.js r180, Python 3.12.14 and Chromium 156. The committed lighting and measurement files suffice for running the app. In a second shell in `Charlottetown/`, prepare the numerical and browser tools for editing.

```sh
python3 -m venv ../.venv
. ../.venv/bin/activate
python3 -m pip install -r requirements.txt
# If there is no system chromium on PATH
python3 -m playwright install chromium
python3 continuation/review.py --solve
python3 qa/notebook.py
npm run study
python3 qa/check.py --file qa/test.html --size 800x465 --clean --hour 13.77 --tag before '!-502.54,761.39,328,1,64.739' '!-499.69,770.6,327.5,1.5,63.027'
```

The QA render is in `qa/frames/`. Compare it with [the two baseline images and pixel targets](continuation/README.md#the-exact-views-before-editing). Use the same viewport, time and pose with `--tag after`. Allow a slow software WebGL renderer time to start. [requirements.txt](requirements.txt) includes NumPy, SciPy, Pillow, OpenCV, Embreex and Playwright. The bake uses CPU memory and disk. The repository ignores `.venv/`. No credentials or prior workspace files are needed for these steps.

## What to preserve

* The goal is a detailed, continuous, explorable Charlottetown. Preserve the priority given to the light-blue house at [26 Maloney Drive](https://www.google.com/maps/@?api=1&map_action=pano&pano=S6IwPFGIbs2PrCUTnpzXqw&heading=315&pitch=-1&fov=93.01), the parking area and the full modeled stretch to Queen Street. Check this starting view after every systemic change. Leave the archive usable.
* **Use direct Google Street View photographs for location evidence.** Use the camera positions shown by those same panoramas. Do not substitute map tiles, aerials, third-party footprints, elevation layers, other real-estate pictures, generic houses or generated streets. The quality reference is visual ambition. Build original Three.js geometry. Google displays the source photos online. Store links, your numerical observations, authored code and renders of the model.
* Work from multiple viewpoints. A Google label belongs to a camera and can repeat along a block. Verify the subject by neighbouring buildings, entrances and pole locations. Note the capture date when visible. Preserve conflicting states separately. Leave blurs alone. Document occlusion and the limits of any side or roof closure. The metre scale and decimal fits are estimates.
* Keep the editable project in JavaScript. [index.html](index.html) hosts the controls, [src/main.js](src/main.js) creates the actual Three.js scene, and [build.js](build.js) produces the single-file viewer. Edit source and regenerate that viewer. The generated viewers and the single-file field guide are excluded from GitHub language detection by [.gitattributes](../.gitattributes).
* The owner wants incremental commits on [GitHub](https://github.com/shahrdazri-ctrl/PEI), a working downloadable HTML build and source links for every location. Keep the photographic trail with each change. A plausible silhouette with no source is unfinished work.

## First modeling pass

This archived procedure records the F02 work completed in 3.12.0. Adapt it to the [current boundary](#current-boundary-on-weymouth).

1. **Open the photos.** In the notebook select **Load Street View**. Check the blue band against the trim and the white brick in [F02](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=328&pitch=1&fov=94.96). Select each point in the right column. Reset after panning or changing zoom. Switch off the dots to inspect the dark base and the colours of the glazing. [F01](https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=355&pitch=0.5&fov=94.76) looks past the steps. [F03](https://www.google.com/maps/@?api=1&map_action=pano&pano=k2lGLGd-mGcLPTO1tES_fA&heading=327.5&pitch=1.5&fov=93.06) separates the two banks and shows the step in the parapet. [C07](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=239.5&pitch=4.5&fov=45.78) is a useful check looking back.
2. **Measure before adding mass.** Reconfirm at least the two outer jambs, the sill and the tall header. Use the [next block guide](continuation/README.md#1-the-three-window-banks) for ranges. Begin near Euston X 189.03, Z 111.55, with a first span of about 4.64 m. Recheck each height independently. At the west edge, compare against the last rib of [the existing front](adlFrontSkin.js), the narrow [fascia return](adlFascia.js) and [stone edge](adlVeneer.js).
3. **Build the first four bays and their immediate wall.** Give the jambs and mullions depth. Check which parts are glass, blinds, opaque panels and reflections. Match the lower plinth and the ground line. Keep the interior dark where unreadable. Review at oblique angles before modeling the vent and wall equipment. A straight-on view alone can conceal floating trim and wrong setbacks.
4. **Check from the other end.** Compare the finished edge from [F06](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=259&pitch=-0.5&fov=81.1) and [F08](https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=246&pitch=0&fov=58.01). If the step or plinth drifts with distance, revisit the wall angle and local grade before adjusting the window heights. Look for z-fighting from the loading zone and gaps under the bank. Walk the sidewalk, try inspecting the new glass and the older sign independently, and drive past from both available approaches.
5. **Publish this small unit with its observations.** Then proceed to the step, lower banks and fittings in [F04](https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=300.5&pitch=1.5&fov=90.72) and [F05](https://www.google.com/maps/@?api=1&map_action=pano&pano=mtQiKptAGa2ezlKZN68r3g&heading=269.5&pitch=1&fov=84.61), followed by [the yard](https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=294.5&pitch=3.5&fov=87.38). See the [yard sequence](continuation/README.md#2-utility-equipment-yard-and-tanks), [Weymouth sequence](continuation/README.md#3-the-other-face-and-the-route-north) and [unresolved silhouettes](continuation/README.md#4-distant-roofs-and-trees). The yard, tanks and road to Longworth remain to be modeled.

## How to find and record a photo

There are several routes from any feature back to the photo. The [central CSV](Street-View.csv) is large. Download [its raw contents](https://github.com/shahrdazri-ctrl/PEI/raw/refs/heads/main/Charlottetown/Street-View.csv) or use the smaller [tables by camera street](street-view/README.md) if GitHub truncates a preview. Start with [Fitzroy](street-view/fitzroy-street.csv), [Weymouth](street-view/weymouth-street.csv) and [Cumberland](street-view/cumberland-street.csv) here. A photo taken on the next street can be the most informative one.

| Starting point | Action |
| --- | --- |
| A mesh | Shift-click it in the scene, hold it on touch, or aim at it and press **I**. Check the source file and more than the first ranked angle. Follow **GitHub ↗** to the code. |
| A file | Open its first two lines, use [Model-references.md](Model-references.md#fitzroy-street) or run `node source.js --all adlLanding.js`. Search by source name, panorama ID or subject in **Places → Sources**. |
| A feature | Run `node source.js "Gutter west" blueHouse.js` or `node source.js --json adlVeneer.js`. In the CSV, filter **Model files** by substring. Multiple files can share one feature. |
| A camera position | Find the ID in [Camera-positions.csv](Camera-positions.csv), then search for it in the central CSV to see the angles. A position on its own gives no specific direction. |
| A parked vehicle | Use [Parked-vehicles.csv](Parked-vehicles.csv). Check the primary angle, second angle if present, and occlusion note. Two placements are inside service bays. |
| An unfinished detail | Use [Photos.md](continuation/Photos.md), [Views.csv](continuation/Views.csv) or `python3 continuation/review.py --frame Y07`. Drafts live outside the active measurement sets. |

### Keep four different numbers distinct

1. A **panorama ID** is the string in the Google link. A **station index** is zero-based within one JSON file’s own `stations` array. For instance, station 2 in the window draft is F02. A CSV view number is a separate field. Keep source order stable.
2. **Heading** is compass degrees. For scene orientation subtract 245°. Pass compass degrees unchanged to the notebook, CSV and QA `!` argument. **Pitch** is positive up.
3. **Zoom** is the last parameter in the embedded Street View framing. The 800 × 465 image is inset by 10 px in an 820 × 485 capture. Its optical centre in saved pixel coordinates is (410, 242.5). At zoom `z` the fit uses focal length `f = 264.63 × 2^(z − 0.4)` pixels.
4. **Field of view** in the Google Maps URL is horizontal, `2 atan(400/f)` in degrees, clamped to 10°–100°. The model takes a vertical angle. The notebook uses `2 atan(232.5/f)`. [coverage.py](coverage.py) and [controls.js](controls.js) use the viewer’s historic 41.31° half-angle calibration, which can differ slightly. Prefer the saved **Model view** for each register. A wide Maps link alone loses information. [src/references.js](src/references.js) parses the link without going online.

To add a position, move within Street View and open the panorama’s full Google Maps location. Copy the expanded address containing both `@latitude,longitude,` and `!1s…!2e0`. Set `MAPS_URL` to that quoted address, then run `python3 continuation/review.py --station "$MAPS_URL"`. It converts only the printed position using the project’s existing origin and rotation. A short link or a query URL with just an ID has no position to convert. Compare the result with adjoining known cameras. Reuse registered coordinates if the ID already exists. Follow the road in both directions and take side views as well.

The notebook holds 55 frames across 25 stations. At handoff, 49 frames use 19 current cameras and the six views [W37](https://www.google.com/maps/@?api=1&map_action=pano&pano=2-w2-uQ2iFDtob0iOfezyw&heading=317&pitch=-3&fov=100), [W38](https://www.google.com/maps/@?api=1&map_action=pano&pano=YOoRGvft_zd1z9Yba9MLxA&heading=317&pitch=-3&fov=100), [W39](https://www.google.com/maps/@?api=1&map_action=pano&pano=kTRLj_nOGkO7O5DXYaqBRw&heading=317&pitch=-3&fov=100), [W40](https://www.google.com/maps/@?api=1&map_action=pano&pano=adNnG90nLTm6fHrr0eoFug&heading=317&pitch=-3&fov=100), [W41](https://www.google.com/maps/@?api=1&map_action=pano&pano=5uVqlaWLBIkxKytUjb4WYA&heading=317&pitch=-3&fov=100) and [W42](https://www.google.com/maps/@?api=1&map_action=pano&pano=CTCnSet_h8pOV_RqTV3AHg&heading=317&pitch=-3&fov=100) are pending. W34–W36 already exist ahead of the actual asphalt. Check the registration, street name and elevation before adding W37–W42. If Maps changes a panorama, retain the original ID in history and take fresh observations for the new one. Never reuse the old pixel positions with a replacement photograph.

### Why the fit uses 264.63 pixels

The first focal length estimate came from the parapet at 418 Queen Street. The [original script](https://github.com/shahrdazri-ctrl/PEI/blob/f07934d6522f114335b6f42c17f2f45fcc7cafcd/Charlottetown/survey.py), [stored result](https://github.com/shahrdazri-ctrl/PEI/blob/f07934d6522f114335b6f42c17f2f45fcc7cafcd/Charlottetown/survey.json) and [early build notes](https://github.com/shahrdazri-ctrl/PEI/blob/f07934d6522f114335b6f42c17f2f45fcc7cafcd/Charlottetown/README.md) are in the Queen Street commit. Do not confuse that old top-level `survey.json` with the current [survey directory](survey/).

The script records four matching horizontal pixel positions in the first frame and a view rotated by 45°. To fit the front, it then identifies three features at four camera centres. The table matches the original X and Z pairs to [the camera register](Camera-positions.csv). These four links pin camera **positions**. The script did not save absolute Google headings and there is no guarantee of the original crop. [The current Pharmacy view](https://www.google.com/maps/@?api=1&map_action=pano&pano=0KWVJFC3v4XsnK9wgbZQvw&heading=70&pitch=0&fov=68.24) gives a directed comparison of the subject in [queen.js](queen.js).

| Camera and world X, Z | Left column | Logo column | Right column |
| --- | ---: | ---: | ---: |
| [Queen · 1.89, 11.34](https://www.google.com/maps/@?api=1&map_action=pano&pano=GAtxRZ9XkEkmnGZToYUPmg) | 407 | 447 | 657 |
| [Queen · −8.40, 12.27](https://www.google.com/maps/@?api=1&map_action=pano&pano=0KWVJFC3v4XsnK9wgbZQvw) | 325 | 365 | 581 |
| [Queen · −18.65, 13.31](https://www.google.com/maps/@?api=1&map_action=pano&pano=yGVDXfJdBEwMVaSkt7UhMw) | 235 | 277 | 502 |
| [Maloney · 0, 0](https://www.google.com/maps/@?api=1&map_action=pano&pano=QxUi7M_jCX0Fj5H96_uQfg) | 398 | 426 | 584 |

This self-contained check reproduces the original focal length in a ZIP or shallow clone. The centre column is 410 including the border. It tries 10,001 focal lengths from 215 to 315 pixels. The minimum RMS reprojection residual for the rotated frame is about 1.7834 pixels. This describes four correspondences at one storefront.

```sh
python3 - <<'PY'
straight = [407, 447, 460, 657]
turned = [142, 209, 229, 399]
def rms(f):
    offsets = [((x-410)-f)/(1+(x-410)/f) - (y-410)
               for x,y in zip(straight, turned)]
    return (sum(d*d for d in offsets)/len(offsets))**0.5
f = min((n/100 for n in range(21500, 31501)), key=rms)
print(f, rms(f))
PY
```

### From a pixel to a 3D coordinate

Use the [window draft](continuation/adl-windows.json) for a worked example. The first feature is **West corner of middle pink frame at header**. The F02 row is `[2, 328, 692, 178, 0.871, 1]`, ordered as station, heading, pixel X, pixel Y, zoom, pitch. It refers to the middle bank further along the wall. Nine views [F00](https://www.google.com/maps/@?api=1&map_action=pano&pano=9oR8POMUqjdVvnjG2jcdRg&heading=358&pitch=1&fov=92.11) through [F08](https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=246&pitch=0&fov=58.01) fit that point to approximately `[198.975, 4.903, 111.756]` with a residual of 1.01 px. Reproduce the estimate directly from the draft without modifying the model.

```sh
python3 - <<'PY'
import json
from pathlib import Path
from tiepoints import solve
batch = json.loads(Path("continuation/adl-windows.json").read_text())
key = "West corner of middle pink frame at header"
result = solve(batch, batch["points"][key])
print(result["fitzroy"], result["rmsPowerPx"], result["offsetsPx"])
PY
```

Use at least two different stations for a point, preferably several with parallax. Two zooms from one camera cannot establish depth. Check individual residuals and omit a station in turn to test stability. A narrow baseline can fit a distant roof with a low error and a very uncertain depth. In [Y07](https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=294.5&pitch=3.5&fov=87.38), (342, 127) is still a single tentative pick. Leave it unsolved until identified elsewhere.

| Input family | Purpose and outputs |
| --- | --- |
| [measurements/](measurements/) | Six-field point rows above. [tiepoints.py](tiepoints.py) uses a robust reprojection fit and writes [tiepoint-report.json](tiepoint-report.json). `profile: "fitzroy"` selects the road grade and camera offsets. Older rows may omit zoom or pitch. |
| [survey/](survey/) | Level façade rows `[station, heading, leftX, rightX, eaveY]` with missing edges allowed. [fit.py](fit.py) estimates centre, width, setback and height in the file’s basis and records sensitivity after 128 perturbations in [fit-report.json](fit-report.json). [survey-frames.json](survey-frames.json) preserves original pitch and zoom by subject and one-based view number. |
| [Supplemental measurements](measurements/fitzroy-grade.csv) | Fourteen CSVs at this checkpoint document grade and feature studies. Preserve the source URLs and distinctions between data used to fit a result and data used to check it. The JSON tools do not recreate every supplemental table. |

### Frames and grade

Three.js uses metres, Y up. The original Maloney sightline points roughly down negative Z. A station is `[worldX, worldZ, pano]`. A raw point report’s `position` is `[worldX, −worldZ, elevation]`. Its `fitzroy` field is `[Euston X, height relative to the local road, Euston Z]`. Those two arrays have different order and signs.

Use the origin in [assets/fitzroy-grade.json](assets/fitzroy-grade.json), also used by [scene.js](scene.js). For a world position let `dx = X + 445.95`, `dz = Z − 544.9`, `a = −1.253` radians.

```text
u = dx cos(a) − dz sin(a)
v = dx sin(a) + dz cos(a)

Parent group       Local X           Local Z
euston             u                 v
fitzroy            u                 v − 120.5
weymouth          −v                 u − 153.799
```

F02 itself is near (187.967, 121.404) in Euston coordinates. The target wall is near Z 111.6. The ADL fragments work directly in `euston`. [fitzroy.js](fitzroy.js) and [weymouthFitzroy.js](weymouthFitzroy.js) use their own frames. Confirm the parent before entering any coordinates.

The [estimated slope](fitzroy_grade.py) is −0.0112351 m/m between u 188.12 and 302.974. [src/roadGrade.js](src/roadGrade.js) blends it between v 15 and 84 and holds the end height past Cumberland. It deforms level-space surfaces during rendering. [comparison_heights.py](comparison_heights.py) adjusts particular cameras relative to a 2.55 m default. The [camera corrections](assets/comparison-heights.json) are local relative estimates.

**Avoid applying grade twice.** An unlisted wall file follows the road at every vertex. A rigid floor registered with `level(station, files)` keeps its upper surfaces level and lets the bottom of the foundation follow the terrain. The new brickwork starts almost exactly where the slope begins. Check whether each run is level or stepped using the sills across F01–F08. For a rigid run convert a fitted height by adding the ground offset at the point and subtracting the run’s chosen floor offset. Check that the changed file, its trim and windows agree at the seam. Keep the lawn, drains and paths on the ground. Add a regression to [qa/roadGrade.js](qa/roadGrade.js) when extending grade logic.

## Editing the scene

### Code map

| Area | Entry points and responsibilities |
| --- | --- |
| Runtime | [src/main.js](src/main.js) starts one WebGL renderer, perspective camera and scene. [scene.js](scene.js) defines the build order. [Vite](vite.config.js) and the [exporter](build.js) both expand the same [source fragments](sourceFiles.js). |
| Static geometry | [geometry.js](geometry.js) supplies `group`, `part`, `box`, `face`, `post` and `beam`. [houseKit.js](houseKit.js) has house details. [banks.js](banks.js) supports sampled ground surfaces. [districtParts.js](districtParts.js) retains transforms and file ownership. [batches.js](batches.js) combines geometry into spatial cells. |
| Materials | [surfaces.js](surfaces.js), [textures.js](textures.js), [shading.js](shading.js), [yardShader.js](yardShader.js) and [src/signCanvas.js](src/signCanvas.js) handle recurring materials, weathering and deferred sign textures. [adlLetters.js](adlLetters.js) shows relief lettering built from outlines. |
| Lighting | [Daylight](src/daylight.js), [baked light](src/lighting.js), [sample lookup](src/lightCells.js), [sky](sky.js), [environment](environment.js) and [weather](climate.js). Contact shadows and local reflections depend on the static geometry. |
| Navigation | [navGrid.js](navGrid.js) defines parcels, walkable areas, road centres, connections and direction. [motion.js](motion.js) and [explore.js](explore.js) handle movement and the study hooks. [atlas.js](atlas.js) draws the map. [controls.js](controls.js) handles interaction and photo comparison. |
| Source inspection | [src/inspect.js](src/inspect.js) ranks hits and photographs, [src/sourceDirectory.js](src/sourceDirectory.js) serves the search index, and [source.js](source.js) offers a terminal lookup. [parkingIndex.js](parkingIndex.js) links static vehicle instances. |

The individual street files are JavaScript fragments with shared enclosing scope. Add a line such as `// INCLUDE adlWindows` once in the static section of [scene.js](scene.js) after `// INCLUDE adlBands`. Use a new matching `adlWindows.js`. Keep local variables inside braces and use `euston` as the parent. The example name is a suggestion for the next pass. It does not exist at this checkpoint. [sourceFiles.js](sourceFiles.js) adds the extension and rejects a duplicate. Keep browser-only logic outside the geometry section so the Node light baker and navigation checks can run it.

The existing [glass](adlGlass.js) and [bands](adlBands.js) are siblings. The latter contains [the oval](adlOval.js) and [the front return](adlFrontSkin.js), which defines `south` and includes [the fascia](adlFascia.js), [veneer](adlVeneer.js), [letters](adlLetters.js), [receiving door](adlReceiving.js), [landing](adlLanding.js) and [grass bank](adlBank.js). The bank includes [the old diagonal path](adlDiagonal.js). Names like `p`, `south` and `skin` inside that block are local. Check nested includes before borrowing a helper.

* Keep procedural detail deterministic. Save `const old = seed` before a local seed change and restore `seed = old` at the end. Inspect the release diff if an unrelated street starts changing. Sign drawing can run later than geometry creation.
* Check `captureDistrict()` in [navGrid.js](navGrid.js) first. It registers large building boxes, certain vertical cylinders and parked vehicles automatically. For a thin wall or custom face outside that coverage, use `recordParcel(owner, x, z, width, depth, …)` where needed. Avoid duplicate obstructions and preserve openings. Verify foot clearance, below-grade closures, curb cuts, loading access and the overhead map. Use [qa/topology.js](qa/topology.js) with `--bounds` to investigate overlapping volumes.
* Before extending asphalt, inspect [Weymouth at Fitzroy](weymouthFitzroy.js), [east Fitzroy](fitzroyEastRoad.js), [the loading markings](fitzroyLoading.js), [cables](fitzroyEastCables.js), [college lot](hollandLot.js) and [gate](hollandChain.js). Match road cuts to `navigationRoute()`, extend the walking surfaces, check turns and direction, and only then update lengths. A new camera or a visible road surface does not connect a route.

### Register a change

1. In [cameras.json](cameras.json) keep each panorama ID unique and associate it with the street the camera stands on. Add new observed `[heading, pitch, zoom]` values to [view-angles.json](view-angles.json) against that ID. A named view in [places.json](places.json) is `[name, pano, heading, pitch, verticalFov]`. Append views. Existing keyboard shortcuts and tests reference indices, including home at 2 and overhead at 4.
2. Copy the verified subset of a draft into `measurements/<name>.json`, preserving `profile`, labels and the matching station list. Reduce or remap the list only by panorama ID. Keep unconfirmed features in the notebook. The four draft JSONs are a snapshot of unbuilt work at 3.11.0. Mark what you promoted and why in the [next block notes](continuation/README.md).
3. In [model-sources.json](model-sources.json), inspect `streets["Fitzroy Street"]["adlGlass"]`. Use the new file stem as key. Values can be exact place names, exact `measurementStem/feature label` strings or a review object. A valid example of the latter is `{"label":"First window bank from Fitzroy","pano":"DRyEcBTgyutilY5xygO3WQ","heading":328,"pitch":1,"zoom":0.871}`. Add the actual measurement keys as well. Put the best view first. Use `shared` only for truly reusable modules.
4. For a measured parked vehicle, preserve its location file and set `.userData.vehicle.subject` on the returned car to the exact feature. Check both views when available. Moving traffic is synthetic. Never give a moving car a false location record.
5. Run `npm run references`. [model_index.py](model_index.py) and [coverage.py](coverage.py) generate the first two lines of each location file, camera and angle registers, street tables, [model index](Model-references.md) and [viewer data](assets/observations.json). The `// Street View source:` marker also triggers surface ownership through the include system. A hand-edited URL may be overwritten or invalidate inspection. Rebuild the parking table and run the checks below.

## Release checklist

All commands below start in `Charlottetown/`. For a documentation-only change, check links, packaging and the existing viewer. A geometry release has additional steps.

**1. Reproduce the inputs.** Generate references before the grade solver reads them. If you changed the underlying fit inputs, run the relevant generators without `--check` and review the outputs. An unchanged calibration should pass these checks. Regenerate the reports when their input JSON changes.

```sh
npm run references
python3 fit.py
python3 fitzroy_grade.py --check
python3 comparison_heights.py --check
python3 tiepoints.py
npm run references:parking
npm run test:references
python3 continuation/review.py --solve
python3 qa/notebook.py
python3 qa/handoff.py
```

Run `python3 continuation/review.py --write` before `--solve` if you changed the notebook inputs or registered one of its pending stations. It regenerates [the angle list](continuation/Views.csv), [point rows](continuation/Picks.csv), [fits](continuation/Fits.csv) and [photo links](continuation/Photos.md). This is independent of the active source generator. [qa/handoff.py](qa/handoff.py) checks the documentation links against the saved registers, validates local files and heading destinations, and replays the notebook’s URLs and jumps through the actual viewer parser.

**2. Compare interim geometry.** Refresh `npm run study` after every change to source or baked data. Study-only `@` names and `!` camera arguments require `qa/test.html`. For example, rerun the first comparison with `--tag after`, then check the completed corner, the sign and home.

```sh
npm run study
python3 qa/check.py --file qa/test.html --size 800x465 --clean --hour 13.77 --tag after '!-502.54,761.39,328,1,64.739' '!-499.69,770.6,327.5,1.5,63.027'
python3 qa/check.py --file qa/test.html --clean '@Nine panes round the dairy' '@Raised letters on Fitzroy' '@26 Maloney Drive'
python3 qa/exercise.py --test sources references
python3 qa/exercise.py
```

Use `python3 qa/three.py --url http://127.0.0.1:5173/` with Vite running to check real draw calls, the perspective camera and narrow screens. [qa/check.py](qa/check.py) also supports an online `--compare`. A successful local link check proves the ID and camera settings are consistent. Open the actual photographic sources separately.

**3. Regenerate static light after geometry changes.** Run all three stages, including for moved geometry that preserves vertex counts. Inspect [bake.py](bake.py), [probes.py](probes.py) and [cell_bounds.py](cell_bounds.py) if results drift. Reuse `.cache/` locally. For suspected stale samples add `--fresh` to the bake. A clean clone can rebuild without that cache.

```sh
npm run geometry
python3 probes.py
python3 bake.py --rays 64 --ground 32
npm run test:lighting
npm test
```

Keep [ao.bin](assets/ao.bin), [cells.json](assets/cells.json), [contact.webp](assets/contact.webp), [bounds.json](assets/bounds.json), [local-light.webp](assets/local-light.webp) and [reflections.json](assets/reflections.json) together. At this checkpoint there were 3,158 cells and 11,882,900 samples. Counts will change. `npm test` includes grade, light, sign, reference, vehicle, road and 1,800-second traffic checks. See [the test guide](README.md#checks) for targeted diagnostics.

**4. Publish a viewer only when its inputs agree.** For a new release update the version in the manifest and lockfile together, for example with `npm version patch --no-git-tag-version` if a patch is appropriate. Refresh the tour, counts, stopping point and source links. Run the production build, recheck the baked view and package the sources.

```sh
npm run release
python3 qa/portable.py --source adlReceiving.js
python3 qa/check.py 2 0 4 10 19 --smoke
python3 qa/package.py
sha256sum Charlottetown.html
git status -sb
git diff --stat
```

[qa/portable.py](qa/portable.py) loads the HTML contents into a blank page with networking disabled, checks home and a second location and validates a photo link. It does not test a particular device’s download policy. The 3.11.0 export is 23,693,496 bytes with SHA-256 `89cfa2b69c293fe146006b464f7b57e483104a50cb84126f2034192dbfd14885`. Future releases should have their own size and hash. Serve `dist/` over HTTP for the split web build. Send the single generated HTML for offline use.

**5. Commit and verify on GitHub.** Use the GitHub connection for [this repository](https://github.com/shahrdazri-ctrl/PEI). Commit coherent passes as you go, keeping code, source observations and generated links together. Include rebuilt light files and `Charlottetown.html` for the release. Preserve [the licence](THREE-LICENSE.txt) and [material credits](README.md#credits). Exclude virtual environments, dependencies, caches, browser captures, QA builds, local ZIPs, secrets and Google imagery.

Inspect `git diff --cached --stat` and `git diff --cached --check`. With the connector, base the tree on the current main tree, verify any uploaded binary bytes, create the commit against that parent, then advance `refs/heads/main` without force and verify the returned commit. If main moved, fetch it and reconcile before publishing. Confirm the final remote SHA with `git ls-remote origin refs/heads/main` and check the working tree. Give the owner a permalink with the actual SHA, using [this pinned download](https://github.com/shahrdazri-ctrl/PEI/raw/40b0fb459e9585859430a834085dbf7514357105/Charlottetown/Charlottetown.html) as the pattern. A link into a temporary workspace can expire.

### Field guide and offline copies

The [single-file field guide](https://github.com/shahrdazri-ctrl/PEI/raw/refs/heads/main/Charlottetown/Field-Guide.html) contains the tour, this handoff, the next-block guide, 55 photo links and a searchable copy of the model register. The photos and code links open online. The [full repository ZIP](https://github.com/shahrdazri-ctrl/PEI/archive/refs/heads/main.zip) includes that file, the Three.js source, both walkthroughs and the original Maloney reference tables. The repository clone also provides the project history.

For changes to any of the four written chapters, their illustrations, the register or the [reader](guide/reader.js), regenerate the reading copy with [guide/build.py](guide/build.py). It uses [Pandoc](https://pandoc.org/installing.html) for Markdown and the existing esbuild installation for the search code. You can run the model and open the bundled guide without Pandoc. Run these optional documentation commands before packaging when updating the guide.

```sh
python3 guide/build.py
python3 guide/build.py --check
python3 qa/guide.py
```

### Verified at the 3.11.0 checkpoint

A clean clone of the handoff revision reproduced the 3.11.0 HTML byte for byte with `npm ci` and `npm run release`. In a separate extracted copy, rebuilding the references, parking register, geometry, reflections and lighting with an empty cache reproduced the released files. The calibration checks and both numerical fits reproduced the stored reports. The browser tests covered file and feature search, multiple pages of results, a pasted model view, camera inspection from opposite sides of a building, walking, driving, both one-way starts, weather and narrow screens. [qa/guide.py](qa/guide.py) and [qa/notebook.py](qa/notebook.py) exercise the two documentation tools offline. The checks do not guarantee that Google will keep a particular image online.

## If something goes wrong

| Symptom | First check |
| --- | --- |
| Page opens but 3D stays blank | Check WebGL 2, console and memory. Use the bundled viewer or run Vite for the source. Opening the source HTML directly bypasses the build plugin. |
| Browser shows the previous version | Distinguish Vite, the last `qa/test.html`, the last `Charlottetown.html` and a previously downloaded copy. Check the exact file length, commit and version. |
| A photo shows the wrong house | Compare the panorama ID, compass, pitch, zoom, date and surroundings. Try the next saved angle and reset the embed. Watch for the horizontal FOV cap. |
| Points are uniformly shifted | Check the 10 px border, 800 × 465 native image, device scale, pitch and station list. A browser zoom or panned photo invalidates direct picks. |
| New surfaces select an older file | Check the include position, file mapping and generated source header. Rebuild the study, then try both sides with **I**. |
| Wall leans, floats or drops below the sidewalk | Recheck parent group, signs and coordinate order, grade compensation, rigid file list and the bank’s top surface. |
| A wall looks right but can be walked through | Inspect the parcel and footway data. Keep the gate and steps reachable. Rerun topology, walk and drive checks. |
| Visible change causes no light diff | A constant vertex count can hide a moved surface. Re-export the mesh, rebuild probes and bake again. Keep cell and buffer files synchronized. |
| CSV or index looks incomplete on GitHub | Download the raw file, use the split street tables or run `node source.js --all filename.js` locally. |

End the next pass by recording the last verified angle, the first missing detail, the strongest opposing view, unresolved observations, actual test results, release hash and GitHub commit. Continue from the visible boundary in the photographs.
