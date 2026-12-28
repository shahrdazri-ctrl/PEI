# ADL and the route toward Longworth

## Current boundary on Weymouth

Continue from **the tall white rib by the blue stripe**, facing the last six cars in the ADL row. Compare [W35](https://www.google.com/maps/@?api=1&map_action=pano&pano=f-HhWOM8hKaeHT7Pol0sIw&heading=317&pitch=-3&fov=100) and [W36](https://www.google.com/maps/@?api=1&map_action=pano&pano=SYhIuyoFsfW3aXtt19BUaA&heading=317&pitch=-3&fov=100) from the registered cameras. Open the [notebook](http://localhost:5173/continuation/#W36) and choose **Load Street View**. Use **Lane split on Weymouth** in Places. The left edge of the second striped wall, the enclosed equipment below it, the next high vents and the white pickup still need a pass. The neighbouring lot and opposite storefront are open work.

The [last cut](../weymouthDairy.js) is Weymouth X −49.337 m (Euston Z 49.337 m), at the end of the third broken white stripe. The new section shares its first cut with [the previous route](../weymouthFitzroy.js). It adds about 41.5 m and takes the route network to 5.216 km. The curb positions, driveway transitions and lane flare are estimated from W33–W36. Keep the road level until its slope can be established independently. The raised parking surface approximates the change in height visible behind the walk.

The [western measurements](../measurements/adlWestWing.json) use a local list of five stations, W32–W36 in order. The [comparison fit](../comparison_heights.py) uses nine shared features to extend the eye correction to W36 at 3.608 m. This is a relative camera height. It does not establish road elevation. Leave the last station out of the baseline when recalibrating it. Check the wall, then [the parked row](../adlWestParking.js) from both directions. The ends of cars are less certain than the building corners.

Register [W37](https://www.google.com/maps/@?api=1&map_action=pano&pano=2-w2-uQ2iFDtob0iOfezyw&heading=317&pitch=-3&fov=100) through [W42](https://www.google.com/maps/@?api=1&map_action=pano&pano=CTCnSet_h8pOV_RqTV3AHg&heading=317&pitch=-3&fov=100) with repeated features before extending the road through the signals. These six panoramic viewpoints are still outside the active camera register. Start with the high rib, the cabinet and the western curb. Preserve the separate survey drafts for the obscured roofs and distant trees.

## North wall study

The [supplementary measurements](north-wall.json) contain 115 pixel observations of 19 details in seven closer views. The first array index is local to the file, with W33 at zero and W39 at six. Each entry in `views` has a direct Google Street View link. Reopen those links before modelling. The original 55 notebook angles and their observations are unchanged.

Run `python3 continuation/north.py` from Charlottetown to check those settings and print each point and residual. It estimates relative eye heights for W37, W38 and W39 from 15, 13 and 13 features respectively. Only W33–W36 contribute to the baseline. The resulting estimates of 3.849, 4.079 and 4.336 m have no effect on the current viewer. Check the ground under the vehicles separately before shaping the next driveway.

From the tall rib, follow the wall toward Longworth. W37 and W38 show the dark cabinet between white side walls, the ladder with a small landing, a narrow door and red fittings. W35 and W36 show the four high vents and two black light fixtures along the wall. The top blue edge meets the rib around Y 8.43 m. The vent centres lie near Y 6.34 m. The fitted cabinet face spans roughly Z 46.66 to 49.57 m at X 174.1 m, reaching just across the existing pavement boundary. Check how the two surfaces join before placing it.

The horizontal residuals at W35 and W37 have a consistent bias of several pixels, reaching about 10 px on the cabinet. The third vent and pipe cross have weaker sight lines. Check the left edge of the pickup and the pole from the reverse direction before fixing any depths. W39 has strong glare. Retain the original camera coordinates pending a separate check of camera heading and panorama stitching.

## Fitzroy and the loading lane

* From [F02](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=328&pitch=1&fov=94.96), open **Four blue blinds at ADL** and press **I**. The [high bank](../adlWindows.js) starts at Euston X 189.02. Its four newly measured horizontal divisions fit F02–F04 to 0.58–1.05 px RMS. The [lower bank](../adlLower.js) and [final bank](../adlBrick.js) continue to X 228.18. Recheck the step in [F03](https://www.google.com/maps/@?api=1&map_action=pano&pano=k2lGLGd-mGcLPTO1tES_fA&heading=327.5&pitch=1.5&fov=93.06) and [C07](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=239.5&pitch=4.5&fov=45.78). The three rigid floor stations across the frontage keep the top of each parapet level.
* From [Y07](https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=294.5&pitch=3.5&fov=87.38) and [Y08](https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=273&pitch=3&fov=86.83), compare [the light sectional door and red siding](../adlYard.js), [gate](../adlGate.js), [radio equipment](../adlTower.js) and [three cylinders](../adlTanks.js). The third cylinder is partly hidden even in [Y11](https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=254.5&pitch=2.5&fov=77.59). Its diameter and service runs are approximate. The two full-size trucks use [custom geometry](../adlTrucks.js) and have separate source entries. The dock’s hidden return was shortened to clear the trailer. Rear roof depths, parts of the graphics, gate hardware and interior detail behind the glass remain estimates.
* Measurements in the [active directory](../measurements/) include the verified subset of the original notebook and additional observations. The original 257 picks and 47 draft fits remain available for comparison. Check each new point against the photographs. Use the [release checklist](../HANDOFF.md#release-checklist) after changing the mesh.

## Archived 3.11.0 starting point

The following field notes describe the original baseline. Use the current boundary above to resume.

**Begin at [F02](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=328&pitch=1&fov=94.96).** In this photograph the raised red name ends on a stone wall. The first four tall window bays start immediately to its right. The model stops at the narrow trim between them. Keep the trim, glass entrance and receiving steps. Build the four bays from this angle and compare with [F01](https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=355&pitch=0.5&fov=94.76), [F03](https://www.google.com/maps/@?api=1&map_action=pano&pano=k2lGLGd-mGcLPTO1tES_fA&heading=327.5&pitch=1.5&fov=93.06) and [C07](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=239.5&pitch=4.5&fov=45.78) before moving on.

[Agent handoff](../HANDOFF.md) · [Project description](../PROJECT.md) · [All 55 photos](Photos.md) · [Frame settings](Views.csv) · [All 257 picks](Picks.csv) · [47 preliminary fits](Fits.csv)

## Open the notebook

From the active `Charlottetown` directory, run `npm ci` and `npm run dev`. Open **`/continuation/#F02`** at the local address Vite prints. Alternatively, with the committed HTML in place, run `python3 -m http.server 8011 --bind 127.0.0.1` from `Charlottetown/` and visit [the notebook](http://127.0.0.1:8011/continuation/#F02). Files are read over HTTP, so opening `index.html` directly from a file manager will fail.

1. The blank grid shows the recorded points before any request to Google. Choose **Load Street View** to place the original framing underneath. **Google Maps** opens the corresponding panorama separately. The Maps share URL caps wide views. Use the embedded framing for measurements.
2. Pick a feature from the list. The matching dot is highlighted and the exact six numbers appear beside **Copy row**. Hide the dots to see small details. A phone scales the view, so use a desktop at native resolution when checking fine edges.
3. **Measure a point** resets a loaded photo and fixes the frame while measuring. Wait for the image to settle. Click once on a stable feature and copy the row. State is temporary. Changing frames discards an unsaved pick. After navigating inside Google, reset the photo before comparing marks.
4. **Open 3D view** uses the last built `../Charlottetown.html`. For current source edits, use the Vite app’s **Places** search with the `Model view` value from [Views.csv](Views.csv). The six pending cameras W37–W42 have no matching viewer position. W34–W36 are registered positions beyond the authored road.
5. If a panorama is blank, altered or blocked, try the photo’s direct link and check its ID. The local grid and CSVs remain usable. Do not substitute a different angle and keep its old pixel coordinates.

## Use the same information from a terminal

These commands assume the shell is in `Charlottetown/`. The lookup and the first check use only the standard library. The numerical fit uses the packages in [requirements.txt](../requirements.txt).

```sh
python3 continuation/review.py --frame F02
python3 continuation/review.py --frame Y07
python3 continuation/review.py --check
python3 continuation/review.py --solve
```

The first command prints both links and every observed row. To reproduce the F02 model angle after editing, run the following in the same directory.

```sh
npm run study
python3 qa/check.py --file qa/test.html --size 800x465 --clean --hour 13.77 '!-502.54,761.39,328,1,64.739'
```

The output is a **model render** under `qa/frames/`. The six numbers of a pick are `[station, heading, pixelX, pixelY, zoom, pitch]`. For example, `[2, 328, 692, 178, 0.871, 1]` in [adl-windows.json](adl-windows.json) marks the upper left of the **middle** bank in F02. The 800 × 465 photo occupies pixels (10, 10) through (810, 475) in the 820 × 485 capture. Subtract 10 on each axis only when plotting on a borderless image. The viewer command instead takes `!X,Z,heading,pitch,verticalFov`. Quote it to protect the exclamation mark from the shell.

## The exact views before editing

Both figures below were rendered from a clean 3.11.0 build, using the command above. Open the linked photos to see the missing section. Save new renders under a different tag and use these originals as a permanent comparison.

| [F02 · 15 marked points](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=328&pitch=1&fov=94.96) | [F03 · 16 marked points](https://www.google.com/maps/@?api=1&map_action=pano&pano=k2lGLGd-mGcLPTO1tES_fA&heading=327.5&pitch=1.5&fov=93.06) |
| --- | --- |
| [![Baseline at the end of the ADL stone veneer](../guide/before-f02.jpg)](../guide/before-f02.jpg) | [![Baseline at the missing vents and middle window bank](../guide/before-f03.jpg)](../guide/before-f03.jpg) |

### Pixel checks for the first pass

The coordinates here refer to the **borderless 800 × 465 renders**. Each pair already has 10 subtracted from both notebook coordinates. Origin is top left. The targets are approximate visual checks. They are useful even before the final materials and lighting are in place.

| Detail | F02 target in pixels | F03 target in pixels |
| --- | --- | --- |
| Outer corner of existing blue fascia | (367, 201) | Outside this set of picks |
| Tall bank, left header and sill | (367, 95) and (368, 293) | Use F02 |
| Tall bank, right header and sill | (525, 105) and (525, 289) | (164, 77) and (159, 299) |
| Vent, upper left to lower right | (588, 126) to (623, 149) | (254, 102) to (302, 128) |
| High and low corners of parapet step | (681, 109) and (680, 142) | (381, 85) and (380, 123) |
| Middle bank, left header and sill | (682, 168) and (682, 300) | (381, 153) and (381, 314) |

In [F02](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=328&pitch=1&fov=94.96) select points **12, 8, 9 and 13** to go round the first bank in clockwise order. Point **10** checks the old fascia. Point **1** belongs to the middle bank. The two darker openings above the first pair of blue panes and the horizontal slats above the second pair help distinguish glazing from vents. Check the red-pink panels above and below the blue band from [F01](https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=355&pitch=0.5&fov=94.76) and [F06](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=259&pitch=-0.5&fov=81.1). Keep the car and parking sign in place when evaluating the sightline. They are part of the existing scene.

The far fence and trees visible through the empty area in the F03 render are distant context. The flat grey return at the left of the render is the current closure of the office model. Replace or hide the exposed portion as the windows and brick return take shape. Do not read it as a photographed blank wall.

## Where the numbers come from

[frames.json](frames.json) defines the 55 angles and one unresolved pick. Its station numbers are local identifiers for this batch. They are unrelated to row numbers in [Camera-positions.csv](../Camera-positions.csv). The first 14 are the same Fitzroy baseline used by [adlGlass.json](../measurements/adlGlass.json). The Weymouth views start at local station 32. Never renumber a station without updating its observation rows.

| File | Features | Picks | Use |
| --- | ---: | ---: | --- |
| [adl-windows.json](adl-windows.json) | 21 | 147 | Four-pane banks, step in the roof, wall vent, cameras and condensers |
| [adl-yard.json](adl-yard.json) | 18 | 86 | Final bank, fire connection, end of brick, red door and white projection |
| [rear-roofs.json](rear-roofs.json) | 6 | 16 | Distant ridges, chimney and fence fitting viewed over the college lot |
| [distant-trees.json](distant-trees.json) | 2 | 7 | Canopy limits only, with weak depth constraints |

The 256 multi-view picks are suitable for recalculation with [tiepoints.py](../tiepoints.py). A separate observation at (342, 127) in [Y07](https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=294.5&pitch=3.5&fov=87.38) is tentatively labelled “Left edge of vent block”. Its identity and depth are open. There is no fitted location for it.

The four JSON files stay here to distinguish unbuilt work from live [measurements](../measurements/). Treat the notes and estimates as a starting point. Low reprojection error says the image rays agree, not how close the model is to surveyed dimensions. A roof point can be especially uncertain if all the cameras are nearly in one line. Distant trees can move.

## Build in this order

### 1. The three window banks

Use metres in the [Euston frame](../scene.js). In that frame, X increases along this frontage to the right when seen from Fitzroy, Y is height relative to the local road and positive Z faces the street. These are rounded, preliminary estimates. Check the actual [per-point values](Fits.csv) before choosing shared heights.

| Feature | Approximate X | Y | Z | Best comparison |
| --- | --- | --- | --- | --- |
| End of veneer and fascia | 188.83 to 189.02 | 1.06 to 3.53 | 111.60 to 111.66 | [C04](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=300.5&pitch=0.5&fov=40.44), [C05](https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=5&pitch=1&fov=35.49) |
| Tall bank of four | 189.03 to 193.67 | 1.08 to 6.52 | 111.55 to 111.61 | [F01](https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=355&pitch=0.5&fov=94.76), [F02](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=328&pitch=1&fov=94.96), [C07](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=239.5&pitch=4.5&fov=45.78) |
| Wall vent, small camera and first compressor | 195.74 to 197.77 | vent 5.43 to 6.04 | 111.63 to 111.96 | [F02](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=328&pitch=1&fov=94.96), [F03](https://www.google.com/maps/@?api=1&map_action=pano&pano=k2lGLGd-mGcLPTO1tES_fA&heading=327.5&pitch=1.5&fov=93.06) |
| Parapet step | 198.95 | 6.76 down to 5.74 | 111.75 | [F03](https://www.google.com/maps/@?api=1&map_action=pano&pano=k2lGLGd-mGcLPTO1tES_fA&heading=327.5&pitch=1.5&fov=93.06) |
| Middle bank | 198.97 to 203.78 | 0.68 to 4.93 | 111.73 to 111.82 | [F03](https://www.google.com/maps/@?api=1&map_action=pano&pano=k2lGLGd-mGcLPTO1tES_fA&heading=327.5&pitch=1.5&fov=93.06), [F04](https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=300.5&pitch=1.5&fov=90.72) |
| Second compressor | 206.53 | 1.45 at measured point | 112.16 | [F04](https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=300.5&pitch=1.5&fov=90.72) |
| Last bank | 208.66 to 213.47 | 0.80 to 5.03 | 111.85 to 111.97 | [F04](https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=300.5&pitch=1.5&fov=90.72), [F05](https://www.google.com/maps/@?api=1&map_action=pano&pano=mtQiKptAGa2ezlKZN68r3g&heading=269.5&pitch=1&fov=84.61), [Y04](https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=338&pitch=3.5&fov=88.41) |
| Red circular fitting | 214.60 | 2.18 | 111.98 | [F05](https://www.google.com/maps/@?api=1&map_action=pano&pano=mtQiKptAGa2ezlKZN68r3g&heading=269.5&pitch=1&fov=84.61), [Y06](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=303.5&pitch=3.5&fov=89.01) |
| End of white brick | 228.16 to 228.19 | ground 0.41, top 6.08 | 111.92 to 112.10 | [Y06](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=303.5&pitch=3.5&fov=89.01), [Y07](https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=294.5&pitch=3.5&fov=87.38) |

First compare the number and spacing of mullions, louvres, blue blinds and salmon panels. Then check the openings in the dark plinth, conduit, conduit elbows, narrow light and rough strip of gravel. Preserve the change in glazing height. The blank brick to the east is substantial. Recheck the end from the driveway. The vehicle, pole and wires obscure different details in each image.

The [office wall](../adlFrontSkin.js), [veneer](../adlVeneer.js) and [fascia](../adlFascia.js) already exist. The [bank](../adlBank.js) fades to the old ground between X 188.9 and 190.016. Replace that temporary taper with one continuous measured profile when extending the wall. Avoid a second coincident lawn. The small red return at the upper step is an exposed face only. Check its junction with the rest of the building in [C06](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=283&pitch=17&fov=89.72) and [C07](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=239.5&pitch=4.5&fov=45.78).

### 2. Utility equipment, yard and tanks

Start at [Y07](https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=294.5&pitch=3.5&fov=87.38) and move to [Y08](https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=273&pitch=3&fov=86.83), [Y09](https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=265.5&pitch=2.5&fov=84.61), [Y10](https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=259&pitch=2&fov=83.38) and [Y11](https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=254.5&pitch=2.5&fov=77.59). The measured white projection has two visible top corners near (227.69, 7.95, 95.82) and (232.70, 7.78, 96.60). The label “cool room” is a working identification. Only exterior faces are supported. The near door header spans roughly Z 105.45–108.51 around X 228.3, Y 4.3. Use the [draft yard measurements](adl-yard.json) to compare door, rain pipe and rooftop edges.

Measure the gate and meter enclosure separately from the projecting wall. Then resolve the red setbacks, communications equipment, cylinder outlines, visible bases, dock, waste containers and parked trucks from multiple stations. Use the [college lot](../hollandLot.js), [chain-link boundary](../hollandChain.js), [paint and lighting](../hollandLighting.js) and [existing pole spans](../fitzroyEastWires.js) as constraints. Keep the vehicle access clear. Do not infer the dimensions of a tank from a single apparent circle.

### 3. The other face and the route north

Look across from [C02](https://www.google.com/maps/@?api=1&map_action=pano&pano=uOYu0332Cq_PF_LPX2SmZA&heading=8&pitch=8&fov=96.93), [C08](https://www.google.com/maps/@?api=1&map_action=pano&pano=kzamsqHB_aJLLmA5J7dpUw&heading=58&pitch=10&fov=100) and [C09](https://www.google.com/maps/@?api=1&map_action=pano&pano=fQMRDG7NWEECwX0u1mfrZg&heading=88&pitch=8&fov=92.15) for the lower stone wall, bush, cabinets, power lines and parking. The existing [Weymouth road cuts](../weymouthFitzroy.js) reach local X −90.831 in the **Weymouth** group, equivalent to Z 90.831 in Euston coordinates. [W32](https://www.google.com/maps/@?api=1&map_action=pano&pano=uOYu0332Cq_PF_LPX2SmZA&heading=317&pitch=-3&fov=100) and [W33](https://www.google.com/maps/@?api=1&map_action=pano&pano=kzamsqHB_aJLLmA5J7dpUw&heading=317&pitch=-3&fov=100) overlap the route. [W34](https://www.google.com/maps/@?api=1&map_action=pano&pano=fQMRDG7NWEECwX0u1mfrZg&heading=317&pitch=-3&fov=100), [W35](https://www.google.com/maps/@?api=1&map_action=pano&pano=f-HhWOM8hKaeHT7Pol0sIw&heading=317&pitch=-3&fov=100) and [W36](https://www.google.com/maps/@?api=1&map_action=pano&pano=SYhIuyoFsfW3aXtt19BUaA&heading=317&pitch=-3&fov=100) are observation positions useful for extending it. A camera beyond the asphalt is intentional.

Follow [W37](https://www.google.com/maps/@?api=1&map_action=pano&pano=2-w2-uQ2iFDtob0iOfezyw&heading=317&pitch=-3&fov=100) → [W38](https://www.google.com/maps/@?api=1&map_action=pano&pano=YOoRGvft_zd1z9Yba9MLxA&heading=317&pitch=-3&fov=100) → [W39](https://www.google.com/maps/@?api=1&map_action=pano&pano=kTRLj_nOGkO7O5DXYaqBRw&heading=317&pitch=-3&fov=100) → [W40](https://www.google.com/maps/@?api=1&map_action=pano&pano=adNnG90nLTm6fHrr0eoFug&heading=317&pitch=-3&fov=100) → [W41](https://www.google.com/maps/@?api=1&map_action=pano&pano=5uVqlaWLBIkxKytUjb4WYA&heading=317&pitch=-3&fov=100) → [W42](https://www.google.com/maps/@?api=1&map_action=pano&pano=CTCnSet_h8pOV_RqTV3AHg&heading=317&pitch=-3&fov=100). These six observations are preserved in [frames.json](frames.json) with global coordinates and direct links. The last one is labelled Longworth Avenue in Street View. Check the street signs and both directions of the junction before naming or joining the new route. The visible façade across the road, the hedges, signal bases, crosswalk and the forecourt should follow the same procedure. Reobserve at side-facing headings. A forward-facing navigation photo alone leaves façades poorly constrained.

### 4. Distant roofs and trees

Use the R and T groups in [Photos.md](Photos.md) as silhouette checks. The apparent gables are on several depth planes. Do not assign them all to Euston from this evidence. Get views from the other side of the block before assigning addresses, walls or tree trunks.

## Promote verified data

Make a new `measurements/<subject>.json` with `profile`, the unchanged matching `stations`, and only the `points` you actually use. Preserve the original labels. A measurement from a different station list needs an explicit ID-based index remap. Add each active key to [model-sources.json](../model-sources.json), include the code in the right group and follow the [release checklist](../HANDOFF.md#release-checklist). Keep these four draft sets as a versioned record of the departure point. Note which points have been used when handing off again.

If editing this notebook, update [frames.json](frames.json) or its four inputs, run `python3 continuation/review.py --write`, then `python3 continuation/review.py --solve` and `python3 qa/notebook.py`. The last test exercises every link and pick locally, including phone scaling. It intercepts the iframe request. Verify live image availability separately. No saved image from Google is required.
