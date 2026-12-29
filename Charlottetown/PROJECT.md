# Charlottetown, from Maloney Drive to Holland College

**A field guide to the Three.js project at version 3.24.0**

[Download this viewer](https://github.com/shahrdazri-ctrl/PEI/raw/24f9f9c95f6cb0f9490f65c87ba873f6a926fcd0/Charlottetown/Charlottetown.html) · [Get the latest source ZIP](https://github.com/shahrdazri-ctrl/PEI/archive/refs/heads/main.zip) · [Explore the code](scene.js) · [Open the photo register](street-view/README.md) · [Continue the work](HANDOFF.md)

![The starting view toward the light-blue house on Maloney Drive in the Three.js scene](guide/home.jpg)

*The opening view in the model. [Open the corresponding Street View photograph](https://www.google.com/maps/@?api=1&map_action=pano&pano=S6IwPFGIbs2PrCUTnpzXqw&heading=315&pitch=-1&fov=93.01) or inspect [the house](blueHouse.js), [its yard](theYard.js) and [the recorded points](measurements/blue.json). Every illustration on this page is a render of the geometry. The linked photographs open separately on Google Maps.*

This project began with a very specific request. Find the light-blue house near the parking area at the far end of Maloney Drive, reconstruct the street around it and make it possible to walk up to the house. That house still sets the opening camera. Press **H** from anywhere in the district to return to it.

The scene now connects **6.456 km of road on 22 named streets**. It includes the storefronts along University Avenue, the residential streets leading to Euston, the park and chapel on Ole King Square, the approach north on Weymouth, and the stretch of Fitzroy between houses, small shops, college parking and a dairy. Kent Street crosses Edward at the east end of the campus and continues a short way beside the park. The college residence wraps around the Kent and Edward corner. Across the intersection, the two porch stairs of the cedar duplex climb the lawn. A short walk east leads to the gates of Joseph A. Ghiz Memorial Park.

The longer-term aim is to build Charlottetown street by street with the visual detail and continuity expected of a high-end open-world environment. This release is a partial, metre-scale exterior model. Its most developed places reward a slow walk. Trees and parked cars can hide the very parts that took several camera positions to understand. Some streets still end at open ground. The [last section](#where-work-stopped) identifies the exact boundary of the latest work.

## Visit the city

Save [Charlottetown.html](https://github.com/shahrdazri-ctrl/PEI/raw/24f9f9c95f6cb0f9490f65c87ba873f6a926fcd0/Charlottetown/Charlottetown.html) and open it in a browser with WebGL 2. The file includes Three.js, the scene, its controls, materials, light data and local source search. The model works offline. Opening a Street View comparison or following an external link requires internet access. For the live JavaScript project, follow the [development instructions](README.md#run-the-threejs-project).

* **Walk** with W A S D and drag to look. Start by moving a few steps left and right. Watch the entrance move relative to the trees, then compare the side of the roof.
* **Travel** with **M**. Search for a place from the table below or choose **Play** for a tour. Use **B** for the overhead view and click a modeled road to return to street level. The overhead view comes from this same Three.js scene.
* **Drive** with **C**, press **Shift+C** for an exact start on clear pavement, steer with the arrow keys or W A S D, brake with Space, change camera with **V** and get out with **F**. The road network includes one-way sections. A camera can look against the direction of travel.
* **Inspect** a building, a sign or a parked vehicle by holding Shift and clicking, pressing and holding on a touch screen, or aiming and pressing **I**. Follow **Photo ↗** and **GitHub ↗** to compare the photograph with the code. Choose **Places → Sources** to search directly for a file or subject.
* **Change the light** to inspect relief and reflections. Try the same place in daylight and rain. Press **P** to hide the interface. See [all controls](README.md#controls).

## The roads and their photographs

The first column links to the full table for that camera street. The last column opens one useful source photograph. Type the same name into **Places** to stand there in the model. A photograph taken on one street can show a building on another.

| Road and CSV | Route | Cameras | Named views | Reference rows | A view to try |
| --- | ---: | ---: | ---: | ---: | --- |
| [Maloney Drive](street-view/maloney-drive.csv) | 190 m | 18 | 6 | 500 | [26 Maloney Drive](https://www.google.com/maps/@?api=1&map_action=pano&pano=S6IwPFGIbs2PrCUTnpzXqw&heading=315&pitch=-1&fov=93.01) |
| [Queen Street](street-view/queen-street.csv) | 496 m | 48 | 16 | 232 | [440 Queen Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=3WXtWsEBu5w5o1m58rIfQA&heading=65&pitch=7&fov=99.32) |
| [Eden Street](street-view/eden-street.csv) | 413 m | 38 | 9 | 143 | [Gaudet’s Auto Body](https://www.google.com/maps/@?api=1&map_action=pano&pano=CBR7XZ2Lxm2X5oxtz1o4Hg&heading=153&pitch=0&fov=96.32) |
| [University Avenue](street-view/university-avenue.csv) | 387 m | 39 | 24 | 263 | [Dairy Queen](https://www.google.com/maps/@?api=1&map_action=pano&pano=QQ5d7200szsvC-WR26Ytdw&heading=244&pitch=1&fov=78.73) |
| [Young Street](street-view/young-street.csv) | 147 m | 13 | 3 | 72 | [Young Street apartments](https://www.google.com/maps/@?api=1&map_action=pano&pano=vZqBSnaDggqavGzpxAKIqA&heading=77&pitch=1&fov=100) |
| [Upper Prince Street](street-view/upper-prince-street.csv) | 347 m | 31 | 23 | 4,824 | [Upper Prince and Young](https://www.google.com/maps/@?api=1&map_action=pano&pano=cEuZMZ6hU0sek_4ENdZE_Q&heading=65&pitch=-2&fov=87.27) |
| [Summer Street](street-view/summer-street.csv) | 514 m | 52 | 30 | 3,015 | [Double dormer](https://www.google.com/maps/@?api=1&map_action=pano&pano=YO4Oq0zLqc-LIOgDHeAI2w&heading=174&pitch=0&fov=86.08) |
| [Pond Street](street-view/pond-street.csv) | 499 m | 47 | 17 | 385 | [Community mailboxes on Pond](https://www.google.com/maps/@?api=1&map_action=pano&pano=EO9FPIKRcbS69q-NSmPE-g&heading=158&pitch=-8&fov=63.11) |
| [Gerald Street](street-view/gerald-street.csv) | 352 m | 30 | 12 | 191 | [Cottage garden](https://www.google.com/maps/@?api=1&map_action=pano&pano=-4LOxkqGucitVv2LV7_-EA&heading=155&pitch=-2&fov=86.08) |
| [Walthen Drive](street-view/walthen-drive.csv) | 310 m | 25 | 9 | 171 | [84 Walthen](https://www.google.com/maps/@?api=1&map_action=pano&pano=31EKz2QiE5RYKtRF0-bnJw&heading=65&pitch=3&fov=99.54) |
| [Hillcrest Avenue](street-view/hillcrest-avenue.csv) | 115 m | 10 | 1 | 57 | [Hillcrest at Orlebar](https://www.google.com/maps/@?api=1&map_action=pano&pano=7LXg5bJI1dxG7w_7uq8prg&heading=65&pitch=0&fov=100) |
| [Upper Hillsborough Street](street-view/upper-hillsborough-street.csv) | 388 m | 37 | 23 | 207 | [Island Petroleum tanker](https://www.google.com/maps/@?api=1&map_action=pano&pano=qyn4qoS5uuc3aoBGa-eWHA&heading=170&pitch=-1&fov=100) |
| [Orlebar Street](street-view/orlebar-street.csv) | 185 m | 24 | 10 | 507 | [Orlebar four-way stop](https://www.google.com/maps/@?api=1&map_action=pano&pano=EMJFgyjcre9M0tZJ92tA8w&heading=155&pitch=-6&fov=100) |
| [Euston Street](street-view/euston-street.csv) | 141 m | 17 | 13 | 228 | [Wreath at 225 Euston](https://www.google.com/maps/@?api=1&map_action=pano&pano=js_Q8rxrx5Pl6bVr8397hg&heading=311&pitch=19&fov=100) |
| [Hillsborough Street](street-view/hillsborough-street.csv) | 208 m | 19 | 22 | 396 | [Brick lodge](https://www.google.com/maps/@?api=1&map_action=pano&pano=1zcoIyIDqTp8Htu3o3nNQw&heading=71&pitch=11&fov=83.68) |
| [Fitzroy Street](street-view/fitzroy-street.csv) | 368 m | 36 | 175 | 9,691 | [Nine panes round the dairy](https://www.google.com/maps/@?api=1&map_action=pano&pano=9oR8POMUqjdVvnjG2jcdRg&heading=341&pitch=12.5&fov=80.22) |
| [Ole King Square](street-view/ole-king-square.csv) | 158 m | 15 | 16 | 664 | [Yellow arch at 29](https://www.google.com/maps/@?api=1&map_action=pano&pano=sGkKqMvuksPUtTUhSES7zA&heading=336&pitch=2&fov=73.58) |
| [Weymouth Street](street-view/weymouth-street.csv) | 342 m | 27 | 158 | 10,514 | [Bedford MacDonald House](https://www.google.com/maps/@?api=1&map_action=pano&pano=w_jKuugVT53gxBipEeA8xQ&heading=44&pitch=4&fov=82.26) |
| [Cumberland Street](street-view/cumberland-street.csv) | 225 m | 28 | 107 | 6,342 | [Sign under the east dormer](https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=243&pitch=8.5&fov=25.97) |
| [Kent Street](street-view/kent-street.csv) | 385 m | 35 | 178 | 9,827 | [300 Kent Street entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=qdNb1uxM_4_42Wc-0VpdHg&heading=125&pitch=7&fov=84.67) |
| [Edward Street](street-view/edward-street.csv) | 73 m | 6 | 40 | 1,986 | [Edward Street at Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=134&pitch=-7&fov=87.84) |
| [Grafton Street](street-view/grafton-street.csv) | 214 m | 21 | 179 | 15,808 | [College lane from the Grafton entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=A830HZr2hjzexo30zQgZbw&heading=332&pitch=1&fov=100) |

[Allen Street](street-view/allen-street.csv), [Elm Lane](street-view/elm-lane.csv) and [Gay Avenue](street-view/gay-avenue.csv) supply 21 more camera positions and four more reference rows. They help check the ends and backs of nearby blocks.

Lengths are measured along the model’s road centre lines. [The route test](qa/topology.js) sums full-precision distances and rounds once to 6,456 m. These counts describe coverage of the model and the available photographic evidence. A street with a continuous road can still have gaps between buildings.

## A walk through the work

### The house and the end of Maloney Drive

The original [walkthrough](../maloney/) follows [18 camera positions](../maloney/Camera-positions.csv) from Queen Street to the far end. Its [four street-level bookmarks](../maloney/Street-View.csv) survive alongside the [original HTML](https://github.com/shahrdazri-ctrl/PEI/raw/refs/heads/main/maloney/Maloney-Drive.html). The current application returns to those cameras with a more detailed house, terrain and road surface. The house was identified by its colour and position near the parking area. Google’s displayed address can repeat over several positions.

Stand at [26 Maloney Drive](https://www.google.com/maps/@?api=1&map_action=pano&pano=S6IwPFGIbs2PrCUTnpzXqw&heading=315&pitch=-1&fov=93.01). Look at the two sash windows, the screen door, mailbox, downspout, raised step and the change in slope across the lawn. The model gives the cottage a 7.37 m wide exterior and 9.38 m depth. These are working dimensions in [blueHouse.js](blueHouse.js). The [local measurement set](measurements/blue.json) contains 110 point features with 376 observations across the house and surrounding stretch, including the service drop, neighbouring roofs, parked cars and end of the pavement. The visible front constrains the shape more closely than the hidden rear.

Turn toward [the far end](https://www.google.com/maps/@?api=1&map_action=pano&pano=fBkNvoWPzDJWZhXdLQI4zw&heading=157&pitch=0&fov=97.41) and compare the parking area with the [vehicle register](Parked-vehicles.csv). The two taxis have individual roof measurements. Return to [the entrance at Queen](https://www.google.com/maps/@?api=1&map_action=pano&pano=QxUi7M_jCX0Fj5H96_uQfg&heading=193&pitch=-12&fov=81.51). The spacing between cars, end of the pavement, signpost and [trampoline](https://www.google.com/maps/@?api=1&map_action=pano&pano=AoyzmMLj5pr9K7bqlp-24g&heading=255&pitch=9&fov=59.72) helps align the two streets. For driveway detail, inspect [the side drive](westDrive.js).

### From shops to residential blocks

Start with [the repair shop on Eden](https://www.google.com/maps/@?api=1&map_action=pano&pano=CBR7XZ2Lxm2X5oxtz1o4Hg&heading=153&pitch=0&fov=96.32), then compare [Midtown Plaza](https://www.google.com/maps/@?api=1&map_action=pano&pano=ouQlLmuFNy1OcvXfk6oqKg&heading=308&pitch=0&fov=79.98) and [the sports storefront](https://www.google.com/maps/@?api=1&map_action=pano&pano=lzrey_7JAYa8UBclx_YAcg&heading=334&pitch=3&fov=95.23) with [Dairy Queen](https://www.google.com/maps/@?api=1&map_action=pano&pano=QQ5d7200szsvC-WR26Ytdw&heading=244&pitch=1&fov=78.73) and [the University Avenue view](https://www.google.com/maps/@?api=1&map_action=pano&pano=k-_PHgDqZHSne68o6kQt5w&heading=336&pitch=-1&fov=93.01). Signs, awnings, pole spacing, curb cuts and traffic lanes make each change of frontage legible. At the plaza, [Dollar Store](https://www.google.com/maps/@?api=1&map_action=pano&pano=ZwYML1hkbEILkoQ93dJy2Q&heading=197&pitch=0&fov=43.77) and [No Frills](https://www.google.com/maps/@?api=1&map_action=pano&pano=d86cofjCbSD0DsQTB_qBww&heading=235&pitch=0&fov=33.25) preserve different photographic states. Choosing a preset selects the corresponding storefronts. That choice stays in effect as you walk onward.

Follow [Young Street apartments](https://www.google.com/maps/@?api=1&map_action=pano&pano=vZqBSnaDggqavGzpxAKIqA&heading=77&pitch=1&fov=100), [Upper Prince and Young](https://www.google.com/maps/@?api=1&map_action=pano&pano=cEuZMZ6hU0sek_4ENdZE_Q&heading=65&pitch=-2&fov=87.27) and [the double dormer on Summer](https://www.google.com/maps/@?api=1&map_action=pano&pano=YO4Oq0zLqc-LIOgDHeAI2w&heading=174&pitch=0&fov=86.08). On Pond, the [solar crossing](https://www.google.com/maps/@?api=1&map_action=pano&pano=wG5smubyn6lLMXm-lqr62g&heading=50&pitch=-8&fov=54.04) leads past [a garage behind the fence](https://www.google.com/maps/@?api=1&map_action=pano&pano=wG5smubyn6lLMXm-lqr62g&heading=329&pitch=-2&fov=83.48), [the community mailboxes](https://www.google.com/maps/@?api=1&map_action=pano&pano=EO9FPIKRcbS69q-NSmPE-g&heading=158&pitch=-8&fov=63.11) and [the school zone](https://www.google.com/maps/@?api=1&map_action=pano&pano=LMAHpLmo0XCfKHaBkLNhiA&heading=233&pitch=-15&fov=100). Look along the entrances and paths as well as the roofline. There are unfinished frontages on Upper Prince and Pond. A privacy-blurred area on Walthen has been left open.

| ![Shutters, a low fence, steps and shrubbery on Gerald Street](guide/cottage.jpg) | ![The curved veranda behind the iron fence from Fitzroy](guide/veranda.jpg) |
| --- | --- |
| [Cottage garden](https://www.google.com/maps/@?api=1&map_action=pano&pano=-4LOxkqGucitVv2LV7_-EA&heading=155&pitch=-2&fov=86.08) · [Gerald Street model](geraldCottage.js) | [Curved veranda](https://www.google.com/maps/@?api=1&map_action=pano&pano=492DS8_k2kCom3qkq6yX4Q&heading=316&pitch=8&fov=83.68) · [House](hillsboroughVilla.js) and [bank](hillsboroughSlope.js) |

On Gerald and Walthen, compare [the two red chairs](https://www.google.com/maps/@?api=1&map_action=pano&pano=q-ZYdmNOT36J0cOwJyMYPQ&heading=335&pitch=5&fov=86.08), [the yard sale](https://www.google.com/maps/@?api=1&map_action=pano&pano=31EKz2QiE5RYKtRF0-bnJw&heading=31&pitch=0&fov=79.98) and [the rear court](https://www.google.com/maps/@?api=1&map_action=pano&pano=Lo4WLtkxCVf1Nyu6McAGdA&heading=245&pitch=0&fov=100). From Hillcrest, [the view at Orlebar](https://www.google.com/maps/@?api=1&map_action=pano&pano=7LXg5bJI1dxG7w_7uq8prg&heading=65&pitch=0&fov=100) supplies a useful check on how the buildings line up across the junction. The newer Geneva Villa wing differs from earlier coverage of this site.

### Euston, Hillsborough and the square

Follow Upper Hillsborough past [the tanker](https://www.google.com/maps/@?api=1&map_action=pano&pano=qyn4qoS5uuc3aoBGa-eWHA&heading=170&pitch=-1&fov=100), [the rooftop panels](https://www.google.com/maps/@?api=1&map_action=pano&pano=dVjvpTNgsi2D2eUOGtJb6Q&heading=284&pitch=10&fov=94.13), [the burgundy motorcycle](https://www.google.com/maps/@?api=1&map_action=pano&pano=ePjkYHdbTBHFDI7zwX7wGQ&heading=64&pitch=-8.5&fov=36.97) and [the green fire escape](https://www.google.com/maps/@?api=1&map_action=pano&pano=DDl7ocsyfCI7srxxg_A4lw&heading=61&pitch=14&fov=100). The [tanker](petroleumTruck.js) and [motorcycle](upperHillMotorbike.js) have individual geometry. The tanker appears in more than one position in the photographs. The scene uses one observed placement.

Near [the Euston shop](https://www.google.com/maps/@?api=1&map_action=pano&pano=PR3rMjU8m2hq_ja104io5g&heading=335&pitch=7&fov=100), compare [the wreath at 225](https://www.google.com/maps/@?api=1&map_action=pano&pano=js_Q8rxrx5Pl6bVr8397hg&heading=311&pitch=19&fov=100) with the corner siding. Earlier views show a lighter finish. The current house uses the charcoal siding and white trim from the newer Euston angle. On Hillsborough, look for [the brick lodge](https://www.google.com/maps/@?api=1&map_action=pano&pano=1zcoIyIDqTp8Htu3o3nNQw&heading=71&pitch=11&fov=83.68) and the iron fence. [Oval window above the bay](https://www.google.com/maps/@?api=1&map_action=pano&pano=UMFbaBR3uwgeRO2B4jhLoA&heading=227&pitch=19&fov=91.88) and [Curved veranda](https://www.google.com/maps/@?api=1&map_action=pano&pano=492DS8_k2kCom3qkq6yX4Q&heading=316&pitch=8&fov=83.68) show how a single building reads from two roads. A tree blocks part of the roof across from the square. Its visible ends support an estimated height.

Turn through [the entrance to Ole King Square](https://www.google.com/maps/@?api=1&map_action=pano&pano=bumzeGl58yaUfP7caLnhgw&heading=34&pitch=6&fov=82.46) and walk [the park path](https://www.google.com/maps/@?api=1&map_action=pano&pano=5UK0L4_fJ-Mst8Vy34RtBw&heading=157&pitch=4&fov=100). The porticos at [Swan Chapel](https://www.google.com/maps/@?api=1&map_action=pano&pano=WllcE4hAqOW92mcAJrOjmA&heading=321&pitch=8&fov=100) differ in height and width. At the far corner, the yellow building has an [arched entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=sGkKqMvuksPUtTUhSES7zA&heading=336&pitch=2&fov=73.58) facing the square and [a round canopy](https://www.google.com/maps/@?api=1&map_action=pano&pano=AmgRchtqZ5VCTk6T0TWsxA&heading=227&pitch=4&fov=97.08) on its other face. At the crossing, a single post carries [different signs](oleKingStop.js) for the two approaches.

| ![The yellow house and its arched entry at the edge of the square](guide/yellow.jpg) | ![Fitzroy Street with the visible extent of road, utility lines, houses and open areas](guide/street.jpg) |
| --- | --- |
| [Yellow arch at 29](https://www.google.com/maps/@?api=1&map_action=pano&pano=sGkKqMvuksPUtTUhSES7zA&heading=336&pitch=2&fov=73.58) · [House](oleKingYellow.js) and [entrance](oleKingArch.js) | [Downhill to Cumberland](https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=56&pitch=-2&fov=90.5) · [Road](fitzroyEastRoad.js) and [grade study](measurements/fitzroy-grade.csv) |

### Two sides of Fitzroy

On Weymouth the [camper](https://www.google.com/maps/@?api=1&map_action=pano&pano=AmgRchtqZ5VCTk6T0TWsxA&heading=226&pitch=-19&fov=87.76) and [roadwork trailer](https://www.google.com/maps/@?api=1&map_action=pano&pano=LeRxSVBWtS4UFAGtARL92g&heading=280&pitch=-9&fov=100) sit near the square. Continue past [the carved porch at 168](https://www.google.com/maps/@?api=1&map_action=pano&pano=W2CLgKaMtSiojIuMzPCAVg&heading=44&pitch=9&fov=46.02), [the yellow door at 172](https://www.google.com/maps/@?api=1&map_action=pano&pano=AmgRchtqZ5VCTk6T0TWsxA&heading=55&pitch=-1&fov=40.8) and [the plaque at 184](https://www.google.com/maps/@?api=1&map_action=pano&pano=w_jKuugVT53gxBipEeA8xQ&heading=29&pitch=6&fov=29.87). At the next junction, compare [the westbound bike marking](https://www.google.com/maps/@?api=1&map_action=pano&pano=uP53B2wSPO1rCWyrYVqnWw&heading=47&pitch=-14&fov=100) with [the one-way sign](https://www.google.com/maps/@?api=1&map_action=pano&pano=MFucIExqSKveM71Lu8gLSA&heading=44&pitch=-12&fov=100). At No. 190, [the Fitzroy entrance](fitzroy190Entry.js) and [the Weymouth porch](weymouth190Porch.js) belong to the same [blue house](fitzroy190.js).

Follow Fitzroy west through [City Taxi](https://www.google.com/maps/@?api=1&map_action=pano&pano=40C89ekBKru8ibqlkItaVQ&heading=308&pitch=6&fov=64.09), [the red shutters at 204](https://www.google.com/maps/@?api=1&map_action=pano&pano=3jTjlNe33Udc-9xZCuKo1Q&heading=145&pitch=4&fov=68.24) and [the green trim at 206](https://www.google.com/maps/@?api=1&map_action=pano&pano=yMLfzs0P0OYi4OXpLjcrhw&heading=155&pitch=7&fov=82.46). Look for [the white bay](https://www.google.com/maps/@?api=1&map_action=pano&pano=EDbO4tMOMD0QKJCBVRmfTw&heading=317&pitch=10&fov=88.44), [the pink door at 186](https://www.google.com/maps/@?api=1&map_action=pano&pano=Er0tpWBgXwnqLdFV87N7JQ&heading=149&pitch=8&fov=82.46) and [the red gables at 178](https://www.google.com/maps/@?api=1&map_action=pano&pano=m2pSOii-TCzMnsNtAqWMFA&heading=144&pitch=12&fov=91.88). Use a preset to return east. The [three blue entrances](https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=146&pitch=6&fov=87.01), [hanging decorations at 224](https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=128&pitch=-1&fov=30.21), [paired doors at 226 and 228](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=157&pitch=2&fov=73.12) and [shared driveway](https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=137&pitch=1&fov=77.61) each have close-ups. Look past the first row for [the garden gate](https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=132&pitch=-1&fov=25.5), [the small cottage](https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=146&pitch=2&fov=28.14) and [the wooden landing](https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=112&pitch=5&fov=45.6).

From [the storefront at 240](https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=131&pitch=2&fov=54.04) to [the octagonal projection at 246](https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=130&pitch=4&fov=59.49), the ground drops toward Cumberland. The repeated appearance of architectural features at different image heights made it possible to estimate a relative fall of about 1.29 m along 114.85 m of road. [The grade calculation](fitzroy_grade.py) fits fixed features and checks the result against parked vehicles held out of that fit. [The renderer](src/roadGrade.js) keeps individual house floors level while driveways, the road, wheel contact and paths follow the slope. Much of the earlier terrain is still level.

### The Cumberland corner and college lot

![View of Hashem’s Variety, the loading area, three vehicles and the street extending toward Weymouth](guide/hashem.jpg)

*[Hashem’s Variety](https://www.google.com/maps/@?api=1&map_action=pano&pano=HzExHrZ_ecJ_LvdqBobLlw&heading=266.5&pitch=6&fov=95.86) at 249 Fitzroy. Compare [the corner from Cumberland](https://www.google.com/maps/@?api=1&map_action=pano&pano=FqtGltFY7wkHcWAJyMhNOQ&heading=250.5&pitch=3&fov=49.11) and [the driveway behind the shop](https://www.google.com/maps/@?api=1&map_action=pano&pano=KHkcyXrh7MCkHBucfpLAzg&heading=191&pitch=-9&fov=70.89). The [main building](hashem.js), [window displays](hashemDisplay.js), [side wing](hashemGrocery.js) and [garage](hashemGarage.js) can be revised separately.*

The three-way stop and the construction work have their own geometry, including [the tactile ramp](https://www.google.com/maps/@?api=1&map_action=pano&pano=5HI3u9C_Cxo72sMcYzZ4OA&heading=131.5&pitch=-32&fov=100), [the barricades](https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=92&pitch=-11.5&fov=58.37), [the tools at the end of the rail](https://www.google.com/maps/@?api=1&map_action=pano&pano=299oVzkirMx9Kfg01iQTIg&heading=53.5&pitch=-31.5&fov=72.86) and [the transformer above the corner](https://www.google.com/maps/@?api=1&map_action=pano&pano=E3903gHEXvkkmCESnXw54A&heading=291&pitch=12.5&fov=66.92). At [No. 165](https://www.google.com/maps/@?api=1&map_action=pano&pano=V37RFBgLScsTbujTYYhsyA&heading=206&pitch=4&fov=72.25), the heating equipment, concrete slabs and narrow lane are tied to several angles.

The store uses two different sign faces. Compare the street-facing [shoes and clothing display](https://www.google.com/maps/@?api=1&map_action=pano&pano=ckr8acH97aWJq4Ox4kOiIw&heading=283.5&pitch=7.5&fov=34.57) with [the grocery entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=HzExHrZ_ecJ_LvdqBobLlw&heading=297&pitch=-1&fov=25.68) and the sign under the dormer. Stepping into the lane reveals the rear stairs, garage doors, empty boxes and carts. Three parked vehicles around this corner have separate detail work, including their lights, windows and wheel patterns.

| ![Detailed grocery sign and dormer at the Cumberland corner](guide/sign.jpg) | ![Dimensional red lettering on the stone veneer at the dairy](guide/letters.jpg) |
| --- | --- |
| [Sign under the east dormer](https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=243&pitch=8.5&fov=25.97) · [Painted sign](hashemBillboard.js) | [Raised letters on Fitzroy](https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=5&pitch=1&fov=35.47) · [Letter outlines and bevels](adlLetters.js) |

Across the block, the [Holland College lot](https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=303&pitch=-2.5&fov=25.8) includes the two entrances, directional markings, lighting, notices, planted verges and [the folded gate](https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=258&pitch=-2.5&fov=32.57). The first paint stripes are individually located. Farther rows use the spacing visible before the lines merge in the photograph. An illegible tablet stays blank. The [timber border](https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=346.5&pitch=-16&fov=71.11), [vines](https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=4&pitch=0&fov=26.07) and [split pine](https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=334&pitch=3&fov=25.9) give future work reference points along the yard boundary.

## Where work stopped

### Down the Grafton path

| [West Wing and the drop in the lawn](https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=303&pitch=12&fov=87.17) | [College play yard from Grafton Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=0-8xuxVgYjHyT2gmc0vwCw&heading=273&pitch=10&fov=80.73) |
| --- | --- |
| ![How the level window course meets the fall of the grass](guide/grafton-west-grade.jpg) | ![Looking up past the fence into the play yard](guide/grafton-fence.jpg) |

Stand on the sidewalk with West Wing to your left. The brick courses carry straight across the slope. The short windows at the bottom grow taller as the grass drops away. Follow the [path](simmonsLower.js) into the hollow.

| [Two scored strips climbing away from Grafton](https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=343.67&pitch=-11.6&fov=31.6) | [Double doors with low yellow board](https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=324.208&pitch=-2.1&fov=25.58) |
| --- | --- |
| ![Two scored strips beside the sloping path](guide/grafton-score.jpg) | ![The low yellow board beneath the glass doors](guide/grafton-doors.jpg) |

Watch the two scored strips change direction at the joints. Walk down to the [paired doors](simmonsGlazing.js) and turn back to see the curve in the retaining wall. The small notices on the glass are visible as shapes. Their print was too small to read from the street.

| [Turn at the exposed stair below the two wall lights](https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=313.18&pitch=1.14&fov=25.5) | [From the stair to the wall beyond the guard](https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=322.5&pitch=5.59&fov=31.02) |
| --- | --- |
| ![View along the exposed flight](guide/grafton-return.jpg) | ![Windows and bridge with the stair in front](guide/grafton-bridge.jpg) |

Take the steps back up. Look across the court for the [tree](simmonsCourtyard.js) that hangs down in front of the windows. The [terrace](simmonsTerrace.js) joins the upper flight to the brown door. The ends of the court are partly hidden by brick and foliage.

| [Shingled roof and two grey doors below the terrace](https://www.google.com/maps/@?api=1&map_action=pano&pano=fQPtcZ7yew7MRgEF-BBVig&heading=344.71&pitch=-0.78&fov=25.5) | [Blue fabric below the tilted ring](https://www.google.com/maps/@?api=1&map_action=pano&pano=0-8xuxVgYjHyT2gmc0vwCw&heading=283.58&pitch=-0.47&fov=25.5) |
| --- | --- |
| ![Two framed doors beneath a small gable](guide/grafton-gable.jpg) | ![Fold of the blue fabric under the ring](guide/grafton-fabric.jpg) |

Along the timber fence, two grey doors sit below one of the sloping roofs. Look between the posts for the blue fabric below the ring. Compare the tilt of the ring to the line of the [swing frame](simmonsSwing.js).

| [Red hoop seen edge on beside the first post](https://www.google.com/maps/@?api=1&map_action=pano&pano=mmNFoqGwdv8XZFS6rl-cAw&heading=9.11&pitch=-1.59&fov=25.5) | [Red rim above the timber beside the stair](https://www.google.com/maps/@?api=1&map_action=pano&pano=0-8xuxVgYjHyT2gmc0vwCw&heading=302.15&pitch=-2.04&fov=25.5) |
| --- | --- |
| ![Edge of the hoop above the timber rail](guide/grafton-hoop.jpg) | ![Red edge of a vessel beside the timber](guide/grafton-vessel.jpg) |

The [timber platform](simmonsDeck.js) rises in front of the steps. Look through its rails for the red rim of a separate [vessel](simmonsTub.js). Only part of the shape shows through the wood.

| [Two sets of three openings beside the slide](https://www.google.com/maps/@?api=1&map_action=pano&pano=ioEcLOhlShb86gQw48_P3Q&heading=329.79&pitch=-1.55&fov=25.5) | [Orange spots below the first fork](https://www.google.com/maps/@?api=1&map_action=pano&pano=ioEcLOhlShb86gQw48_P3Q&heading=315.64&pitch=-6.67&fov=25.5) |
| --- | --- |
| ![Six low openings in a timber wall](guide/grafton-shelter.jpg) | ![Marked bark beside the corner of the fence](guide/grafton-maple.jpg) |

Walk back along Grafton to the [marked maple](simmonsDotted.js). The orange spots appear on two faces of the fork. Behind it, the [open shelter](simmonsCabin.js) sits just inside the fence. Its six openings frame patches of brick and tree canopy.

| [Recessed sashes above the shelter](https://www.google.com/maps/@?api=1&map_action=pano&pano=ioEcLOhlShb86gQw48_P3Q&heading=334.47&pitch=6.4&fov=25.5) | [Two angled fittings and the loose wire](https://www.google.com/maps/@?api=1&map_action=pano&pano=ioEcLOhlShb86gQw48_P3Q&heading=343.88&pitch=4.44&fov=25.5) |
| --- | --- |
| ![Upper window lights and terracotta wall above the hut](guide/grafton-sashes.jpg) | ![Wire loop and two small wall lights](guide/grafton-repair.jpg) |

Look through the branches toward the [west wall](simmonsVocationalWest.js). Two small fittings point away from the corner. The sloping length of wire and the tops of the windows are hard to see together from a single position.

| [Five low lights on the Vocational Wing](https://www.google.com/maps/@?api=1&map_action=pano&pano=LhTdKsz9AGWNl_nSLQpOHQ&heading=295.21&pitch=-1.78&fov=25.5) | [Orange behind the fourth pane](https://www.google.com/maps/@?api=1&map_action=pano&pano=0-8xuxVgYjHyT2gmc0vwCw&heading=331.01&pitch=-2.4&fov=25.5) |
| --- | --- |
| ![Patterns behind the lowest group of windows](guide/grafton-lights.jpg) | ![Orange shape seen past a different glazing bar from the side](guide/grafton-oblique.jpg) |

Step sideways in front of the [first five windows](simmonsVocationalBank.js). The orange shape moves behind the glazing bars as you go by. Its position comes from the change between photographs. The exact object and the rest of the room are unresolved.

| [Three independent sills and dark last sash](https://www.google.com/maps/@?api=1&map_action=pano&pano=42AGW_8kpnZVRpPf2-lgVg&heading=271.4&pitch=15.92&fov=25.5) | [Roundel on the Grafton stone pier](https://www.google.com/maps/@?api=1&map_action=pano&pano=0-8xuxVgYjHyT2gmc0vwCw&heading=314.73&pitch=27.46&fov=25.5) |
| --- | --- |
| ![Three sills and the drawn shades](guide/grafton-sills.jpg) | ![Disc beneath the projecting cap of the stone pier](guide/grafton-roundel.jpg) |

At the top of the wall three narrow keys sit over three separate sills. Turn left to find the disc at the top of the [stone pier](simmonsVocationalPier.js). Continue east along the pavement to reach the edge of this pass.

### The walk from 140 Weymouth

| [Lanterns at 140 Weymouth Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=xmmVfwMzJnUThq_89F8_yw&heading=48&pitch=-8.8&fov=52.36) | [Paired benches inside the Performance Hall gate](https://www.google.com/maps/@?api=1&map_action=pano&pano=xmmVfwMzJnUThq_89F8_yw&heading=46.72&pitch=-2.9&fov=25.59) |
| --- | --- |
| ![Two lanterns at 140 Weymouth](guide/weymouth-gate.jpg) | ![Benches facing each other beside the path](guide/simmons-benches.jpg) |

Start on Weymouth Street opposite the two lanterns. On foot, cross the brick apron and turn through the gate. From here the pillars frame the Performance Hall entrance. The benches face one another with space for a walk between them. Turn back toward the street to see how the path widens at the sidewalk.

| [High windows of Florence Simmons Performance Hall](https://www.google.com/maps/@?api=1&map_action=pano&pano=QfhxxFUvm0Rl4i1jdS0IFg&heading=35&pitch=5.23&fov=31.54) | [Lattice and doors of Performance Hall](https://www.google.com/maps/@?api=1&map_action=pano&pano=xmmVfwMzJnUThq_89F8_yw&heading=47.9&pitch=2.29&fov=25.5) |
| --- | --- |
| ![Performance Hall behind the branches on Weymouth](guide/simmons-hall.jpg) | ![Lattice in the entrance arch](guide/simmons-door.jpg) |

Look up as you approach the steps. The lattice above the doors follows a shallow arch. Walk up on either side of the centre rail, then turn around and look back through the trees. The [entrance](simmonsEntry.js), [trees](simmonsTrees.js) and [gates](simmonsGate.js) each carry their own photographs.

| [Prince of Wales Campus marker on the Performance Hall lawn](https://www.google.com/maps/@?api=1&map_action=pano&pano=QfhxxFUvm0Rl4i1jdS0IFg&heading=42&pitch=0&fov=25.51) | [Small plaque and planting bed below the first three windows](https://www.google.com/maps/@?api=1&map_action=pano&pano=W_UUU3WvVu00F5XAVveFBw&heading=43.86&pitch=-1.1&fov=31.64) |
| --- | --- |
| ![Prince of Wales Campus marker on the lawn](guide/simmons-marker.jpg) | ![Planting below the brick sill](guide/simmons-plaque.jpg) |

Find the small plaque under the first three windows. Its lettering was partly obscured in the photographs. Nearby, compare the depth of the basement windows against the garden beds and follow the drain to the lawn. The openings in the branches are estimates from the street.

| [Weymouth shelter and mailboxes from Grafton](https://www.google.com/maps/@?api=1&map_action=pano&pano=ZcG9Mq4i52_CFyQqvYmvNw&heading=11.74&pitch=-3.81&fov=60.63) | [Open face of the shelter on Weymouth](https://www.google.com/maps/@?api=1&map_action=pano&pano=cZo-O6muIX-Y04BPSn-ncw&heading=58.56&pitch=-4.53&fov=68.28) |
| --- | --- |
| ![Mailbox row and shelter](guide/weymouth-mail.jpg) | ![Open side of the bus shelter](guide/weymouth-stop.jpg) |

Back on Weymouth, look along the pavement past the mailboxes. Step into the shelter through the open side. Follow the curb toward the lights and turn left onto Grafton.

| [Steps up to West Wing from Grafton](https://www.google.com/maps/@?api=1&map_action=pano&pano=-mZX8kIMJeE_uNlG-UCkrg&heading=315&pitch=13&fov=80.73) | [West Wing doors and curved transom bars](https://www.google.com/maps/@?api=1&map_action=pano&pano=-mZX8kIMJeE_uNlG-UCkrg&heading=311.1&pitch=9&fov=33.24) |
| --- | --- |
| ![Grafton steps and the tall wall above the lower lawn](guide/west-wing.jpg) | ![West Wing entrance below the divided transom](guide/west-transom.jpg) |

Climb the steps up to West Wing. On the far side of the building the grass falls away, exposing the lower windows. Follow that slope to the [recessed entrance beside the play yard](#down-the-grafton-path).

### Turning at Summer

| [Summer Street stop lines at Upper Prince](https://www.google.com/maps/@?api=1&map_action=pano&pano=8K-Nj3i3Ilw7dqy6-dIKWw&heading=255.55&pitch=-6.334&fov=61.84) | [Green shingles and sunroom at 139 Upper Prince](https://www.google.com/maps/@?api=1&map_action=pano&pano=0NNpqRiSqt862gKq9R7G1Q&heading=255.41&pitch=5&fov=55.5) |
| --- | --- |
| ![Approach from the east on Summer Street](guide/summer-stop.jpg) | ![The sunroom at 139 Upper Prince](guide/prince-shingles.jpg) |

Travel to the Summer Street stop lines. As you turn onto Upper Prince, compare the widths of the two approaches. At 138 there is room to pass the maple. At 137 the parked sedan leaves a gap beside the house. Farther along, the green shingles and rounded fanlight identify 139. The [street slope](src/roadGrade.js) uses the relative heights of 21 Street View cameras. Some distant features disagree by more than half a metre.

| [Gospel Hall on Upper Prince](https://www.google.com/maps/@?api=1&map_action=pano&pano=iAnxXQ6pjBMxJy6S9sNCYQ&heading=251.89&pitch=1.572&fov=43.29) | [Six rear bays behind Gospel Hall](https://www.google.com/maps/@?api=1&map_action=pano&pano=V3xumdwWweMrIRQGHSJc9Q&heading=19.04&pitch=3.08&fov=56.52) |
| --- | --- |
| ![Roof lines and covered entrance of Gospel Hall](guide/summer-hall.jpg) | ![Rear wall and paved spaces](guide/summer-bays.jpg) |

Try the two approaches to Gospel Hall, one from each street. Walk up the ramp, then return to the lot by the steps. Press **C** from a tight spot behind a parked car. If the starting direction is blocked, the car can turn in place to fit the gap. **Shift+C** preserves the heading. Occupied spaces and physical barriers can still prevent a drive through.

### Driving to the college on Grafton

| [Weymouth lights in front of Holland College](https://www.google.com/maps/@?api=1&map_action=pano&pano=MQ1b2P6lMzvOAYfTvp2kaA&heading=327&pitch=9&fov=56.49) | [College lane from the Grafton entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=A830HZr2hjzexo30zQgZbw&heading=332&pitch=1&fov=100) |
| --- | --- |
| ![Weymouth traffic light with curved arm](guide/weymouth-signal.jpg) | ![Approach across Grafton Street](guide/grafton-lane.jpg) |

From Kent, take Weymouth down the hill. The four long arms at Grafton have square red lights at either end. In the model the two streets take turns on a simulated minute cycle. The [signal measurements](measurements/graftonSignals.json) cover the curved arms, pedestrian lights, doubled poster board and utility cables. Look at the leaning pole just above the asphalt. The end of the crosswalk sits between two lowered curbs.

Turn left onto Grafton. A yellow stripe reappears partway down the hill. At the overhead crossing sign, turn left again. The college lane continues past the trailer to the service door. The 20 cm pavement scan now reaches the yard from Queen. Edward still has a separate roadbed behind its construction blocks.

| [Closed shipping door and service entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=-LUEBB1GSp-1-x9aREWPlQ&heading=223&pitch=8&fov=99.32) | [Charger markings by the cable bracket](https://www.google.com/maps/@?api=1&map_action=pano&pano=mgXfclKoknjb4NSnFklZUg&heading=317&pitch=-20&fov=100) |
| --- | --- |
| ![Shipping and receiving](guide/college-shipping.jpg) | ![Charging bays and cable bracket](guide/college-charging.jpg) |

Drive across the full width of the apron. Two slots have green charging marks. A projecting arm at the end of the trailer narrows the passage. The [garage observations](measurements/campusGarage.json) include the hitch and the shaft behind the jack.

| [Early Learning Centre from the white door](https://www.google.com/maps/@?api=1&map_action=pano&pano=xKdHGWO1zpYzBDuMYnqFmw&heading=199&pitch=22&fov=100) | [Fifteen minute pickup limit](https://www.google.com/maps/@?api=1&map_action=pano&pano=xKdHGWO1zpYzBDuMYnqFmw&heading=221&pitch=-2&fov=33.24) |
| --- | --- |
| ![Landing and rails at Early Learning](guide/childcare.jpg) | ![Pickup area by the fence](guide/college-pickup.jpg) |

A second row faces the fence. Across the court a pale canopy marks the Early Learning Centre. Follow the metal rail to the door and look back toward Grafton. The row of high windows and the low ones have different blind positions. Details behind the gate are still uncertain.

| [Holland College from across Grafton](https://www.google.com/maps/@?api=1&map_action=pano&pano=umNPPZQqG_ANcKFJ4vglqg&heading=351&pitch=9&fov=73.27) | [Glass bus shelter below the second arch](https://www.google.com/maps/@?api=1&map_action=pano&pano=5hSud1WJ6GUF11CiI8SmsQ&heading=328&pitch=0&fov=42.32) |
| --- | --- |
| ![Two arches on Grafton](guide/college-arches.jpg) | ![Shelter in front of the second arch](guide/college-shelter.jpg) |

On the opposite side of the lane, six steps lead to a pair of doors below the first arch. Look west from the shelter to see how far the railings extend in front of the masonry. The [arch survey](measurements/campusArches.json) includes the high trim seen over the upper windows. The advertisement uses approximate colours.

### Two walks at Holland College

| [Directory by the grass verge](https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=120&pitch=2&fov=47.59) | [Service lane behind the hoops](https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=133&pitch=-4&fov=26.15) |
| --- | --- |
| ![Brick wing and three campus banners](guide/campus-mall.jpg) | ![The asphalt beside the brick wall](guide/service-lane.jpg) |

At Kent, look through the two black hoops. The three poles form a shallow V, with WELCOME on the central banner. Look past the poles to count the windows. Three sashes sit over the brown door, followed by two pairs and another group of three. The last bay around the corner faces a strip of asphalt.

Follow the pavement past the crossover on foot. Stand on the asphalt beside the car and use **Shift+C** facing down the lane. In the driving tests, the car travels 36.44 m each way beside the parked vehicle. Kent and the lane are separated by the pedestrian mall. The connection to Grafton arrived in 3.22.0.

| [Curved walk to the upper science door](https://www.google.com/maps/@?api=1&map_action=pano&pano=jPiu6yZEhD2mUnLiWZZVxQ&heading=90&pitch=-9&fov=46.92) | [Coping above the steps on Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=jPiu6yZEhD2mUnLiWZZVxQ&heading=127&pitch=-7&fov=67.58) |
| --- | --- |
| ![Walk past the hydrant](guide/upper-science.jpg) | ![Stone coping and steel handrail](guide/campus-steps.jpg) |

The sign beside the hydrant is a useful check on the hill. From the east, the stone course hides the bottom of the door on the far brick wing. Look from the other side of the landing to see the handrail turn across the top step. The [terrace observations](measurements/campusTerrace.json) record both angles. Beside the maple the steps open into deep stone tiers. The flight nearest the science wing leads down to the lower walk.

| [Look through to the courtyard door](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=143&pitch=-1&fov=43.54) | [White cart beside the canopy](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=141&pitch=-2&fov=34.45) |
| --- | --- |
| ![The court and covered entrance](guide/residence-court.jpg) | ![The sloping lawn and cart](guide/residence-canopy.jpg) |

The second walk starts farther east on Kent. From the service gate the path passes between utility housings, narrows at a white cart and runs under the canopy. Walk through to the brick return to see the change in roof height. The back slope and lettering on the portico remain uncertain.

### North along Edward

| [Blue shingles across from Ghiz Park](https://www.google.com/maps/@?api=1&map_action=pano&pano=upSRkVHepN3QX3PBKuTr1Q&heading=311&pitch=6&fov=71.45) | [Branches over the tailgate](https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=355&pitch=-12&fov=77.23) |
| --- | --- |
| ![Porch and deck at Kent and Edward](guide/blue-corner.jpg) | ![The pickup beside the corner house](guide/edward-pickup.jpg) |

Turn north from Kent beside the blue house. The first gap between the pickup and the blue sedan leads to a short strip of asphalt. The bins stop the car just before the side wall of 50. Back out along the same line to clear the iron handrail.

| [Deck chairs and Canadian flag](https://www.google.com/maps/@?api=1&map_action=pano&pano=-9fRpC3Hrc_50LydsBuGJw&heading=308&pitch=-4&fov=45.4) | [Drawbar above the gravel](https://www.google.com/maps/@?api=1&map_action=pano&pano=-9fRpC3Hrc_50LydsBuGJw&heading=312&pitch=-3&fov=31.95) |
| --- | --- |
| ![Timber screen on Kent](guide/blue-deck.jpg) | ![Folded trailer beside the exterior stair](guide/blue-camper.jpg) |

Kent has two more entrances. The grass between the wheel tracks is part of the driveway. Press **Shift+C** there to keep your position and heading. At the trailer, leave space for the drawbar.

| [Green gable opposite 49 Edward](https://www.google.com/maps/@?api=1&map_action=pano&pano=ZpA53qO_0wRm2CtN0A0iaw&heading=59&pitch=7&fov=70.55) | [Red gable at 52 Edward](https://www.google.com/maps/@?api=1&map_action=pano&pano=ZpA53qO_0wRm2CtN0A0iaw&heading=10&pitch=5&fov=66.09) |
| --- | --- |
| ![Narrow green gable above the entrance](guide/edward-50.jpg) | ![Grey siding below the red roof](guide/edward-52.jpg) |

Climb the concrete steps to the dark door at 50. At 52, compare the white front lattice with the open timber rails around the side deck. The second entrance has a small octagonal light in the door.

| [Turned posts and lattice at 52](https://www.google.com/maps/@?api=1&map_action=pano&pano=9Ga8TDqias9vLdGWU1DJ_Q&heading=63&pitch=-6&fov=43.48) | [Octagon at the timber landing](https://www.google.com/maps/@?api=1&map_action=pano&pano=ZpA53qO_0wRm2CtN0A0iaw&heading=34&pitch=-1&fov=28.75) |
| --- | --- |
| ![White porch at 52](guide/edward-lattice.jpg) | ![Door at the side deck](guide/edward-side.jpg) |

Drive up the cracked lane on the south side of 52. The [browser trials](qa/exercise.py) travel 9.16 m from inside the driveway and reverse 3.17 m beyond their starting point. The other approach beside 52 is occupied. The gap between the two sedans leaves room to aim at the car with the roof rack.

| [White hatch with roof clamps](https://www.google.com/maps/@?api=1&map_action=pano&pano=9Ga8TDqias9vLdGWU1DJ_Q&heading=23&pitch=-9&fov=49.4) | [Glass panel in the blue sedan](https://www.google.com/maps/@?api=1&map_action=pano&pano=ZpA53qO_0wRm2CtN0A0iaw&heading=94&pitch=-27&fov=78.0) |
| --- | --- |
| ![Gravel drive and the white hatch](guide/edward-rack.jpg) | ![Sunroof and dark wheels](guide/edward-sedan.jpg) |

The street ends just past the dark crossover. Beyond the final registered camera the grade is an estimate from the wheel heights. The houses behind the crossover and much of the opposite sidewalk still need additional views.

### The cedar duplex and Ghiz Park

| [Twin walls of 47 and 49 Edward](https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=228&pitch=11&fov=82.7) | [Open gates at Ghiz Park](https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=102&pitch=-9&fov=54.69) |
| --- | --- |
| ![Cedar siding and steps on Edward Street](guide/cedar.jpg) | ![The path from the Kent crossing to the iron arch](guide/ghiz-gates.jpg) |

The corner at Kent has a short route for testing both controls. From the curb on Edward climb the steps to 47, turn and look over the railing. Walk along the lower edge of the lawn to 49 and compare the two flights. Four concrete treads lead to 47. The sidewalk is higher at 49, where there are three.

| [Red cedar on the Kent corner](https://www.google.com/maps/@?api=1&map_action=pano&pano=aZQWQOpyu_MEU51n5rsyTg&heading=269&pitch=10&fov=60.04) | [Concrete steps at 47 Edward](https://www.google.com/maps/@?api=1&map_action=pano&pano=aZQWQOpyu_MEU51n5rsyTg&heading=255&pitch=-6&fov=59.56) |
| --- | --- |
| ![Bracketed hood above 47 and the meters at the seam](guide/cedar-porch.jpg) | ![Concrete treads below the wooden stringers](guide/cedar-steps.jpg) |

Walk around the corner to the gate. The [81 measured features](measurements/edwardCedar.json) include the two gable peaks, the split in the trunk beside the gate and the headlights of the crossover. Its nose is close to the white fence. On the left the loading apron continues past the truck cabs. On the right the asphalt narrows to the steps. Drive up either branch, then back out.

| [Grass strip between the two drives](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=357&pitch=-5&fov=51.11) | [White fence behind the crossover](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=334&pitch=-5&fov=40.3) |
| --- | --- |
| ![Grass separates the drives behind the sidewalk](guide/cedar-drive.jpg) | ![Clearance between the crossover and the loading door](guide/cedar-yard.jpg) |

At the park entrance, pass through the open gates and follow the curve under a second hoop. From the park look back at the [sign and hanging baskets](ghizSigns.js). The playground and the buildings beyond the trees still need more views.

| [Iron arch and twin trees](https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=97&pitch=1&fov=25.75) | [Lake Of Shining Waters IODE](https://www.google.com/maps/@?api=1&map_action=pano&pano=upSRkVHepN3QX3PBKuTr1Q&heading=116&pitch=-3&fov=25.84) |
| --- | --- |
| ![The second arch from Kent](guide/ghiz-arch.jpg) | ![The park sign among the flower beds](guide/ghiz-sign.jpg) |

### Behind the Edward barriers

| [Edward roadbed behind the barrier](https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=129&pitch=-3&fov=30.11) | [Work site beside the residence](https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=149&pitch=-5&fov=41.13) |
| --- | --- |
| ![Exposed roadbed beyond the crosswalk](guide/edward-roadbed.jpg) | ![The work site and the college residence](guide/edward-work.jpg) |

The concrete barriers leave a gap at each end for a walker. Start the car inside the site to test the 90 m roadbed. The taller pile cuts into the east side. The clear strip to its west allows a run of about 79 m. These metres are outside the connected route total. The [roadwork survey](measurements/edwardWorks.json) uses distant views of a temporary site. The surface and equipment may have changed since the photographs.

### The residence and curbside parking

| [Residence from Edward](https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=189&pitch=9&fov=81.52) | [Residence entrance between the bins and the lawn](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=138&pitch=0&fov=45.77) |
| --- | --- |
| ![The college residence and the east end of Kent](guide/residence.jpg) | ![Walk to the portico beside the service gate](guide/residence-walk.jpg) |

Look across the crossing toward the corner windows. Follow the street lamps west to the concrete walk, then turn between the brick wall and the hedge. The path bends past the service gate and leads to a flat canopy carried by a single visible brick pier. Concrete blocks close the road beside the residence in the photographs.

| [Kent gables at the college residence](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=136&pitch=9&fov=89.43) | [Triple windows at the Edward corner](https://www.google.com/maps/@?api=1&map_action=pano&pano=1auXX0d6WFtwZrvPryeP5w&heading=144&pitch=10&fov=87.44) |
| --- | --- |
| ![Gable vents and alternating brick and siding on Kent](guide/residence-kent.jpg) | ![Triple windows facing the street corner](guide/residence-corner.jpg) |

| [Two-tone work truck on Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=VcxUfsJoYIP6bivPkWDIig&heading=10&pitch=-16&fov=71.11) | [Roof box outside the college mailboxes](https://www.google.com/maps/@?api=1&map_action=pano&pano=ifgyJaTM-vsE-hBpCA65ng&heading=288&pitch=-17&fov=73.76) |
| --- | --- |
| ![Single cab and rack behind the rear window](guide/work-truck.jpg) | ![The roof box and the yellow fog lamps](guide/roof-box.jpg) |

The two parked rows split at the working yards. The blue and white truck has a long bed, a gridded rack and a tool chest. The next car carries a dark box on two rails. Some wheels are doubled by panorama stitching. The [wheel and rack observations](measurements/kentCurb.json) use several views to resolve their position.

| [Grey car by the wide campus path](https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=93&pitch=-13&fov=72.62) | [Four gables along Edward Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=164&pitch=3&fov=48.68) |
| --- | --- |
| ![Parking ends at the college drive](guide/residence-parking.jpg) | ![Four gables facing the unfinished road on Edward](guide/residence-edward.jpg) |

To drive into the service yard, approach from the middle of Kent. Turning too close to the parked row catches the dark sedan. A wider entry clears its nose and leads past the trailer. The [clearance tests](qa/topology.js) check the full turn and the narrower approach.

### East on Kent to Edward

| [154 Cumberland Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=DbO-0ywbB0arpTbadzer5Q&heading=49&pitch=5&fov=82.3) | [Adult Education entrance on Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=eR532q5_Izsm2uaaITaD1g&heading=329&pitch=0&fov=25.56) |
| --- | --- |
| ![Six balconies facing Cumberland](guide/cumberland154.jpg) | ![Steps, handrails and recessed glass at Adult Education](guide/adult-entry.jpg) |

Start at 154 Cumberland, opposite the grey shingles of 151. Look along the balcony rails toward the back of Montgomery Hall. Two drives descend beside the college. Return to Kent and follow the north walk to the recessed entrance at 305. Look under the projecting brickwork for the landing above the steps.

| [East return at 300 Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=175&pitch=11&fov=64.14) | [White cab-over at 317](https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=353&pitch=0&fov=53.31) |
| --- | --- |
| ![The east wing at 300 Kent beside the service yard](guide/college-yard.jpg) | ![The refrigerated trucks across the street](guide/kent-trucks.jpg) |

At 317 the yard on one side of Kent faces the science wing on the other. The two trucks leave the east end of the loading pad open. From the opposite sidewalk, find the railing around the low roof and the circular stone inset above it. The box and tapered cone stand behind the gate.

| [Grey shingles at 317 Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=308&pitch=3&fov=63.43) | [Paired doors at the end of 300 Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=HsTeyYINNzsSEiT6ysx9gQ&heading=138&pitch=0&fov=45.2) |
| --- | --- |
| ![The gable and paired entrances at 317](guide/kent-shingles.jpg) | ![The double doors beyond the tandem trailer](guide/service-doors.jpg) |

Try the two clear lanes on the college side. One passes the trailer on the way to the brown doors. The other passes a bin set at an angle to the sidewalk. The model checks how the car and the bin sit relative to one another as the car turns. Both approaches are covered by [browser trials](qa/exercise.py).

| [Science wing medallion from east Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=197&pitch=8&fov=53.95) | [Edward Street at Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=134&pitch=-7&fov=87.84) |
| --- | --- |
| ![The science wing from farther east](guide/science-east.jpg) | ![Kent at the Edward crossing](guide/edward.jpg) |

Kent becomes a two-way street beyond Edward. The turn north onto Edward is open. The barriers to the south follow the photographed construction. Two gables face Kent at the residence beyond the service drive.

### Opposite Montgomery Hall

| [Grey shingles at 147 and 151 Cumberland](https://www.google.com/maps/@?api=1&map_action=pano&pano=ap58T3ERBIIi0y0okj4nFg&heading=222&pitch=3&fov=87.44) | [Green dormer at 161 Cumberland](https://www.google.com/maps/@?api=1&map_action=pano&pano=vV053zMYi0DSmRivHeqxvw&heading=227&pitch=6&fov=80.73) |
| --- | --- |
| ![The two entrances on Cumberland](guide/cumberland-grey.jpg) | ![The green dormer and gravel lane](guide/cumberland-green.jpg) |

Look at the two numbers on the grey house. The dark door serves 151. The other walk climbs concrete steps beside the fence at 147. The [railing](cumberland151Steps.js) has turned spindles and a skirt around the landing. Farther along, a small dormer breaks through the eaves of [161 Cumberland](cumberland161.js). Between the houses, the pole stands on a strip of grass between two distinct approaches.

| [Collection day at the parking entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=DbO-0ywbB0arpTbadzer5Q&heading=223&pitch=-6&fov=83.09) | [Outbuilding beyond the cone](https://www.google.com/maps/@?api=1&map_action=pano&pano=DbO-0ywbB0arpTbadzer5Q&heading=203&pitch=2&fov=29.71) |
| --- | --- |
| ![The two drives and the parking restriction](guide/cumberland-drives.jpg) | ![The small outbuilding behind the cone](guide/cumberland-shed.jpg) |

Drive in on the side with the bins. Aim between the cone and the parked row. The car can roll 31 metres into the court, brake beside the yellow van and back out. On the gravel side, the parked white car limits travel. The [survey](measurements/cumberlandCourt.json) includes both approaches, the pole attachments, fences, windows and porch details. The rear of the court needs further work.

### Along Weymouth from Kent

| [Grey gable at 164 Weymouth](https://www.google.com/maps/@?api=1&map_action=pano&pano=qv_eLVwS3C2z354eQLXz9g&heading=44&pitch=6&fov=88.24) | [166 Weymouth Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=pR_0Eyt5urGQkwa7LW-Z6Q&heading=62&pitch=4&fov=82.3) |
| --- | --- |
| ![Clapboard front at 164](guide/weymouth-grey.jpg) | ![The green house and the side lane](guide/weymouth-green.jpg) |

Walk from [158 Weymouth Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=w6boS6XZhi4bjk7k9bBu8A&heading=35&pitch=6&fov=88.63) past the two bays and the blue shingles, then follow the wires to 164 and 166. A parked car fills one lane. Try the other drive, where the pad continues beside the garden. The [158 survey](measurements/weymouth158.json) and [164 and 166 survey](measurements/weymouth164.json) keep the two sections separate.

### Holland College

![Across the lawn and the intersection from Cumberland Street](guide/campus.jpg)

From [Cumberland at Holland College](https://www.google.com/maps/@?api=1&map_action=pano&pano=KlGjQW30EZ8eEt5pNdHuRg&heading=54&pitch=9&fov=95.77), look past the campus sign. The brick piers on the left divide the front of [Montgomery Hall](montgomeryHall.js) into thirteen bays. On the right, the roof of [300 Kent](kentScience.js) rises to a gable above a tall arch. The road in the middle is [Kent Street](kentCampus.js). To drive there, select **Three-way stop at Kent** and turn left from Cumberland.

| [Montgomery Hall front lawn](https://www.google.com/maps/@?api=1&map_action=pano&pano=zfC8rfmRvZkroP0brjY6qw&heading=331&pitch=6&fov=81.91) | [300 Kent Street entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=qdNb1uxM_4_42Wc-0VpdHg&heading=125&pitch=7&fov=84.67) |
| --- | --- |
| ![The flagpole and path on the lawn in front of Montgomery Hall](guide/montgomery.jpg) | ![The angled stone bay, arched glazing and lamps at 300 Kent](guide/applied.jpg) |

Compare [the hall measurements](measurements/montgomery.json) and [the science building measurements](measurements/kentCollege.json). The same windows photographed from several positions help separate the slope of the road from the height of the building. The model uses 309 observations of 61 points here. Masonry colours, tree outlines, parked vehicles and surfaces behind the buildings still need refinement.

![The walkway, stairs and short courtyard return beside the science building](guide/college-walk.jpg)

Walk between the bollards to reach the [stairs](kentWalk.js). Look west from the [pedestrian entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=137&pitch=0&fov=100) to find the low brick wing, the higher wall behind it and the glazed entrance. The rear courtyard and buildings beyond the street remain incomplete.

### Around the block on Kent

| [Holland College glazed entrance](https://www.google.com/maps/@?api=1&map_action=pano&pano=TKcfAtuMoqAF4aoG0Pyrzg&heading=126&pitch=3&fov=76.45) | [President’s Office at 285 Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=3_cyaoqMgAShxLQL4KfwDA&heading=318&pitch=7&fov=90.62) |
| --- | --- |
| ![Glass atrium between the brick wings on Kent](guide/kent-atrium.jpg) | ![The bay and garden rail of the President’s Office](guide/kent-president.jpg) |

Look for the tall panes between brick piers, the broad arch over the door and the metal rack on the lawn. Across the street, the rail descends through the President’s garden in two flights. Beside the next drive the brick office has paired windows, a glazed porch and an outside stair. The façades draw on [549 campus observations](measurements/kentWest.json) and [413 across the street](measurements/kentNorth.json).

| [Vice President’s Office at 281 Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=d5RVZ5ILx9rAiNPJSFc4sA&heading=315&pitch=6&fov=86.65) | [Garage behind 295 Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=Dmf2MQJ0b4Xf9oVRw0kJOg&heading=252&pitch=6&fov=85.07) |
| --- | --- |
| ![Porch and maple at 281 Kent](guide/kent-vice.jpg) | ![Three garage doors at the back of the drive](guide/kent-garage.jpg) |

The [Weymouth junction](kentLoop.js) completes the route back to Fitzroy. Its [42 fitted points](measurements/kentLoop.json) include the leaning pole, the drain at the southwest ramp and the two timber feet of the welcome board. The shelter advertisement and college lettering are drawn in the project. Turn in front of the welcome sign and follow the striped parking edge east.

| [Kent at Weymouth Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=PKxhmMVn35lbxtbbDlWouQ&heading=46&pitch=-5&fov=100) | [Holland College welcome board](https://www.google.com/maps/@?api=1&map_action=pano&pano=d3GnhR-NRmyk_BFVfcyzVw&heading=118&pitch=3&fov=89.03) |
| --- | --- |
| ![Kent crossing and the road past Holland College](guide/kent-loop.jpg) | ![Campus welcome sign and bus shelter](guide/kent-welcome.jpg) |

See [the campus notes](HANDOFF.md#holland-college-and-kent-street) for remaining gaps and matching views.

### The wellness entrance on Kent

| [Holland College wellness sign](https://www.google.com/maps/@?api=1&map_action=pano&pano=a6ChVf4apMu3K73PCUOfLA&heading=329&pitch=0&fov=52.67) | [Holland College wellness centre](https://www.google.com/maps/@?api=1&map_action=pano&pano=a6ChVf4apMu3K73PCUOfLA&heading=320&pitch=7&fov=92.21) |
| --- | --- |
| ![Two runs and the central stair at 275 Kent](guide/kent-wellness.jpg) | ![The centre, white dormer and neighbouring grey house](guide/kent-north.jpg) |

At the [wellness centre](kentWellness.js) the upper path and lower path look almost level from the street. Walk between the metal rails and turn back at the landing to see how much the bank falls away. The [deck and steps](kentRamp.js) have separate heights for the walker. Compare the return from [277 Kent Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=gIVxgpOemsdIIPV7cPIPjQ&heading=308&pitch=7&fov=68.88) and look down the drive to the [Side entrance behind the sun porch](https://www.google.com/maps/@?api=1&map_action=pano&pano=gIVxgpOemsdIIPV7cPIPjQ&heading=339&pitch=1&fov=38.83).

| [White dormer on Kent](https://www.google.com/maps/@?api=1&map_action=pano&pano=arLgB-lEIj_48bjO5ibleA&heading=335&pitch=4&fov=63.09) | [277 Kent Street](https://www.google.com/maps/@?api=1&map_action=pano&pano=gaF74KWUsjM4V8kPWWZ1kw&heading=317&pitch=7&fov=91.03) |
| --- | --- |
| ![White dormer over the fanlight and new sapling](guide/kent-white.jpg) | ![The red roof and short steps down to the sidewalk](guide/kent-grey.jpg) |

The three façades and the side door use [470 image observations of 61 details](measurements/kentWellness.json). Tree ties, the dark sign with gold lettering and the first and last treads help check the height of the lawn. The depth of the garage beyond the sun porch is unresolved.

### Driveways and the Orlebar crossings

| [Orlebar four-way stop](https://www.google.com/maps/@?api=1&map_action=pano&pano=EMJFgyjcre9M0tZJ92tA8w&heading=155&pitch=-6&fov=100) | [233 Euston](https://www.google.com/maps/@?api=1&map_action=pano&pano=N1FA2-pvDclx-i2_ojsxKA&heading=308&pitch=12&fov=100) |
| --- | --- |
| ![The four-way stop at Gerald](guide/orlebar-stop.jpg) | ![The apartment entrance at Euston](guide/orlebar-233.jpg) |

Approach Gerald from Hillcrest and turn into the side lane. On the separate Euston section, drive past the apartment lot and try the sloped approach at the green house. The road stops beyond the driveway. The intervening stretch of Orlebar still needs photographs. The [Euston end](measurements/orlebarEntry.json) and [Gerald end](measurements/orlebarGerald.json) use separate sets of observations.

| [Orlebar apartment lot](https://www.google.com/maps/@?api=1&map_action=pano&pano=hEqQ1pNihU5BsI3VmWJkhg&heading=89&pitch=-7&fov=100) | [Twin drive at 48 Summer](https://www.google.com/maps/@?api=1&map_action=pano&pano=FHHz0reQcCN0ale4zLgMYw&heading=155&pitch=-5&fov=81.52) |
| --- | --- |
| ![Apartment driveway seen from Orlebar](guide/orlebar-lot.jpg) | ![Cracked and smooth strips at the double garage](guide/summer-drive.jpg) |

On Summer the narrow grass seam separates two uphill drives. The smoother strip was visible but blocked in the earlier build. The car now follows the asphalt layer on sloped terrain as well as gravel. Both garage doors still stop the car. The [browser tests](qa/exercise.py) drive up and back out on each side. The [access notes](HANDOFF.md#driving-and-access) cover remaining uncertainties.

### ADL and the Weymouth boundary

| ![Two storeys of glazing divided into nine bays with a red band](guide/dairy.jpg) | ![Blue fascia and concrete receiving stairs with open terrain at the right](guide/receiving.jpg) |
| --- | --- |
| [Nine panes round the dairy](https://www.google.com/maps/@?api=1&map_action=pano&pano=9oR8POMUqjdVvnjG2jcdRg&heading=341&pitch=12.5&fov=80.22) · [Glass corner](adlGlass.js) | [Blue fascia over receiving](https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=352&pitch=4.5&fov=81.13) · [Front return](adlFrontSkin.js) |

At the corner, [nine flat glazed bays](measurements/adlGlass.json) carry two storeys of glazing, metal divisions and a red band around the bend. The fixed points come from both Fitzroy and Weymouth. The near-straight end panels matter as much as the curve. The [side bands](adlBands.js) and [stepped front](adlFrontSkin.js) share a cladding rhythm. The two ADL ovals are placed on different walls.

On the front, a blue panel extends over the [receiving door](https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=348&pitch=0&fov=26.18). Below it, [28 courses of stone](adlVeneer.js) carry two rows of raised lettering. The [stairs and handrail returns](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=274&pitch=-3.5&fov=51.3) meet the lawn. [The old diagonal walk](https://www.google.com/maps/@?api=1&map_action=pano&pano=9oR8POMUqjdVvnjG2jcdRg&heading=308.5&pitch=-18&fov=90.94) cuts across the sloping bank. The [six ADL measurement sets](measurements/) contain **154 fitted points from 1,397 observations**.

### Beyond the receiving steps

In [F02](https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=328&pitch=1&fov=94.96), four blue blinds occupy the tall opening beside the lettering. The top louvres sit above the blinds. The narrower vents break the dark plinth below. Compare the top of the bank against the white brick return in [F03](https://www.google.com/maps/@?api=1&map_action=pano&pano=k2lGLGd-mGcLPTO1tES_fA&heading=327.5&pitch=1.5&fov=93.06).

| The 3.11.0 boundary | The 3.12.0 model from the same station |
| --- | --- |
| ![Old edge at the receiving door](guide/before-f02.jpg) | ![High windows with divided lights and grilles](guide/after-f02.jpg) |
| ![Earlier view east from F03](guide/before-f03.jpg) | ![Stepped roof and first two banks](guide/after-f03.jpg) |

The red alarm cover marks the end of the windows. Continue along the painted wall and turn at the driveway sign. In [Y08](https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=273&pitch=3&fov=86.83) the white meter enclosure hides part of a sectional door. Two tall tanks overlap a shorter one. Across the drive, a tanker and a refrigerated semi stand at the [red dock](adlDock.js). The [truck measurements](measurements/adlTrucks.json) include the front bumpers, hatch, grille and rear trailer corner.

![The gate, radio tower, tanks and trucks from the street](guide/after-y08.jpg)

Back on Weymouth, use [C08](https://www.google.com/maps/@?api=1&map_action=pano&pano=kzamsqHB_aJLLmA5J7dpUw&heading=58&pitch=10&fov=100) and [C09](https://www.google.com/maps/@?api=1&map_action=pano&pano=fQMRDG7NWEECwX0u1mfrZg&heading=88&pitch=8&fov=92.15) to locate the three community mailbox units, dark stonework and blue pickup. Look north along the white stripe and the road widens. The last three dashes are on the approach to Longworth. Follow [the continuation notes](continuation/README.md) for the remaining gap to the lights.

![Lower wall and delivery door looking back from Weymouth](guide/after-west.jpg)

The [ADL and Longworth notebook](continuation/README.md) preserves 55 camera settings, 257 marked image points and 47 preliminary estimates. Of those marks, 256 participate in multiview fits and one has no reliable second sighting. The [agent handoff](HANDOFF.md) explains how to reproduce the starting view and bring verified observations into the model. The original drafts remain in the notebook. The active measurement files identify which points were checked and used.

## The photographic record

A useful test of the project is whether someone can ask “Why is that there?” and reach the right photograph. [Model-references.md](Model-references.md) starts from a JavaScript file. [Street-View.csv](Street-View.csv) starts from any observed subject. [Camera-positions.csv](Camera-positions.csv) preserves the sequence and local position of each panorama. The specific Street View links have a panorama ID, heading, pitch and horizontal field of view. An adjacent model link preserves the vertical angle used in 3D. Windows, wires, gutters and a vehicle roof may all be measured in a single photograph.

| Record at 3.24.0 | What is counted |
| --- | --- |
| 637 camera positions | Unique panorama IDs on 25 camera streets, including approaches beyond the visible road. |
| 1,071 street-level presets | [places.json](places.json) has 1,072 entries including the overhead option `From above` at index 4. |
| 66,027 directed reference rows | 58,257 recorded angles, 5,601 review angles, 1,083 additional angles, 1,071 named views and 15 level measurement frames. |
| 7,927 distinct Maps URLs | A single URL can support many features. There are 8,204 distinct model view strings since wide Google links are capped at 100° horizontally. |
| 767 location files | Listed in [model-sources.json](model-sources.json), alongside 28 shared static fragments. A file can cover many objects and one building can use many files. |
| 931 fitted façade features | [61 survey files](survey/) with 4,618 observation rows. [Results](fit-report.json) include estimated dimensions and sensitivity to input changes. The [early Queen Street study](HANDOFF.md#why-the-fit-uses-26463-pixels) explains the focal length. |
| 6,087 fitted individual points | [106 measurement files](measurements/) with 53,654 pixel observations. [Results](tiepoint-report.json) include individual residuals. Fourteen supplemental CSVs preserve other studies. |
| 730 parked vehicle placements | The [parking list](Parked-vehicles.csv) includes two service-bay placements. Some views are obscured and some distant parking rows repeat a visible pattern. |

The grade and point fits describe consistency between views. Street View imagery can contain stitching errors, changing dates, moving objects and privacy blurs. Camera heights vary. An estimate with three decimal places carries that precision for repeatable joins, with no implication of millimetre accuracy. No measured property lines, floor plans or survey controls support the model. Interiors, inaccessible rear areas and hidden roof faces are outside the reliable coverage. The project cannot substantiate an inch-by-inch match.

## How the Three.js scene works

The [JavaScript entry point](src/main.js) creates a Three.js scene, perspective camera and WebGL renderer. The [scene assembly](scene.js) builds the district in shared street coordinates. Small [geometry helpers](geometry.js) create the posts, boards, faces, rails, panes and fittings. The [batching code](batches.js) groups these parts spatially to reduce draw calls and keeps enough ownership data to find the source of a selected surface.

Materials mix procedural patterns, drawn lettering and [credited CC0 surface textures](README.md#credits). The photographic source determines what is placed where. The photographs themselves stay in Google’s viewer. [Daylight](src/daylight.js), [weather](climate.js), moving vehicles and people are simulated. [The light bake](bake.py) estimates local occlusion and ground contact, while [637 reflection probes](assets/reflections.json) sample the modeled surroundings. The 3.24.0 light data covers 4,003 geometry cells and 18,221,656 vertex samples.

The [navigation grid](navGrid.js) describes walkable space and road connections separately from the observed camera track. The [release tests](README.md#checks) checked 36 crossings, 92 bends, 4,499 positions along turns, 35,992 lateral offsets, 26,733 driving samples and 155,271 apron, aisle, turn and boundary samples, with 736 parcel rectangles in the test. The traffic test simulated 1,800 seconds. This is coverage of the authored paths and collision data. It does not guarantee every possible movement around an unfinished structure.

## Project history

| Checkpoint | What changed |
| --- | --- |
| [Original Maloney Drive](https://github.com/shahrdazri-ctrl/PEI/commit/747471bfce1397dacd13223b0bd40b61edcb69ab) | The first 18-camera walkthrough and its editable scene. |
| [Queen Street](https://github.com/shahrdazri-ctrl/PEI/commit/f07934d6522f114335b6f42c17f2f45fcc7cafcd) and [University Avenue](https://github.com/shahrdazri-ctrl/PEI/commit/909540ea667d3296b1e34805fc6f1f45909dfc91) | The first connected streets, 58 then 104 camera positions, driving, weather and storefronts. |
| [Twelve streets](https://github.com/shahrdazri-ctrl/PEI/commit/d4d0e38ebc75203e9eaef4a93b70f8adead79c33) and [JavaScript application](https://github.com/shahrdazri-ctrl/PEI/commit/421091d26839faee064b440dfe89d14fa5ef2dd9) | The district grew to 372 camera positions. Vite and the ES module app became the main development path. |
| [3.4](https://github.com/shahrdazri-ctrl/PEI/commit/696df181063c211fdb12d214cde165534a1c1221) to [3.6](https://github.com/shahrdazri-ctrl/PEI/commit/bca7db77d2fd7856ce6b82bb441a6668e9a07c1b) | Faster loading, custom vehicle shapes, a touch map, Euston, Hillsborough and the first Fitzroy stretch. |
| [3.7](https://github.com/shahrdazri-ctrl/PEI/commit/0ee9dcedc2af6ed29a7f37820bfd1c5be0d15ee1) to [3.8.1](https://github.com/shahrdazri-ctrl/PEI/commit/5db63cdf54fafcbccf3edc5b1faf8af172dcedcd) | Ole King Square, the chapel, Weymouth, more precise source lookup, individual entrances, stairs and side lanes. |
| [3.9.0](https://github.com/shahrdazri-ctrl/PEI/commit/1ad499f2fea6b846a0fab5073ea3dde542805f28) | 250 named street-level views, the expanded Pond and Fitzroy studies and a test for opening the portable build offline. |
| [3.10.0](https://github.com/shahrdazri-ctrl/PEI/commit/b87529d3f5e19b131dbd7e23f16039a2116ec853) | 425 named views, the slope to Cumberland, the crossing, Hashem’s, the college lot and detailed vegetation. |
| [3.11.0](https://github.com/shahrdazri-ctrl/PEI/commit/40b0fb459e9585859430a834085dbf7514357105) | 436 named views, the ADL office, rebuilt lighting and links to the latest sources. [Download this exact HTML](https://github.com/shahrdazri-ctrl/PEI/raw/dc066e9f4f5a5175dc92dfc9c48dc60577f6282d/Charlottetown/Charlottetown.html). |
| [3.12.0 geometry](https://github.com/shahrdazri-ctrl/PEI/commit/3ca9db3c5deccc7e7ac166015fe9afade8c9c53e) | Three ADL window banks, the loading yard, the stone return and another 41.5 m on Weymouth. |
| [3.12.1 driving](https://github.com/shahrdazri-ctrl/PEI/commit/deeb160f2da88bc061fc049a4883ef55a38ebad3) | Parking aisles, drive cuts and junctions follow the modeled pavement. |
| [3.13.0 campus](https://github.com/shahrdazri-ctrl/PEI/commit/2f8cf3c6c3e833042dadf545b18ac31a65b5e644) | Cumberland reaches Kent, with Montgomery Hall, the science building, the pedestrian entrance and broader lot access. |
| [3.14.0 loop](https://github.com/shahrdazri-ctrl/PEI/commit/c7c3e07e3f3b1044d6fad74b93cfb31ea4860ca7) | Kent reaches Weymouth. The college frontage and offices, shelter, parking and through route join the earlier campus work. |
| [3.15.0 access](https://github.com/shahrdazri-ctrl/PEI/commit/72d6be67e0c16b7f6638a9b7efa25ac7afafda06) | Two Orlebar sections, the wellness entrance on Kent and sloping driveways. |
| [3.16.0 drives](https://github.com/shahrdazri-ctrl/PEI/commit/dc066e9f4f5a5175dc92dfc9c48dc60577f6282d) | Cumberland and Weymouth houses, the sloping parking court, driveway turns and a 20 cm pavement survey. |
| [3.17.0 east Kent](https://github.com/shahrdazri-ctrl/PEI/commit/2e0d90adba0e101d7b214ec5abc5575705acce8c) | Edward crossing, campus service lanes, Adult Education, 154 Cumberland, 317 Kent and the east science wing. |
| [3.18.0 residence](https://github.com/shahrdazri-ctrl/PEI/commit/b5c2e45f4d5463b5e6c53e8725606d7db8f29224) | College residence, the entrance walk, parked rows on Kent and close turns on Orlebar. |
| [3.19.0 Edward and Ghiz Park](https://github.com/shahrdazri-ctrl/PEI/commit/7ffb9aa484483e0c819cb5ea460e6c86e1e3d926) | Cedar duplex, two paved approaches, park gates and the roadbed beside the residence. |
| [3.22.0 Grafton drive](https://github.com/shahrdazri-ctrl/PEI/commit/ead80c55f695b8910ec80a4277df8ccb8b2153e1) | Traffic lights, connected campus lane, pickup and loading courts, arched entrance and bus shelter. |
| [3.23.0 Performance Hall](https://github.com/shahrdazri-ctrl/PEI/commit/821e25340a8b237e8dd901a5f419b0bfcc19197c) | West Wing, the walk from 140 Weymouth, Summer Street grades, Gospel Hall and parking starts. |
| [3.24.0 Lower court](https://github.com/shahrdazri-ctrl/PEI/commit/24f9f9c95f6cb0f9490f65c87ba873f6a926fcd0) | Grafton path, stairs and terrace, play yard, marked maple and first Vocational Wing windows. |
| [3.21.0 Campus walks](https://github.com/shahrdazri-ctrl/PEI/commit/7b3d4f90dbf24723ac4b7011cc28dacd046eb2fc) | Residence court, Cumberland crossing, science walk, drivable service lane and more turning room at Gerald. |
| [3.20.0 North Edward](https://github.com/shahrdazri-ctrl/PEI/commit/d7586f57dd28b1e22c110ce7749727a566cb51d6) | Three houses, two gravel pads on Kent, seven parked cars, a longer north approach and exact starts on clear pavement. |

[Full commit history](https://github.com/shahrdazri-ctrl/PEI/commits/main/) · [Reference workflow](README.md#adding-a-location) · [Handoff and release checks](HANDOFF.md#release-checklist) · [Next view on Weymouth](https://www.google.com/maps/@?api=1&map_action=pano&pano=SYhIuyoFsfW3aXtt19BUaA&heading=317&pitch=-3&fov=100)
