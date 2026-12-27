# Charlottetown in Three.js

Open **Charlottetown.html** in a current WebGL 2 browser. The model, controls, textures and lighting data are all in that one file. Only the optional Street View comparison needs an internet connection. On a computer with a software graphics renderer, initial loading and long views can take several seconds.

The first view faces the light-blue house identified as No. 26, near the parking area on Maloney Drive. Try **Play** for a tour, **Map** to jump to a place, or **Drive** to explore by road. Choose a time or rain level in the lighting panel. **Street View** opens the nearest saved panorama in Google's embedded viewer. The two lenses and eye heights can differ. Choose **Return to 3D** to close the comparison.

## Controls

| Action | Keyboard and mouse |
| --- | --- |
| Look around | Drag, or turn with left and right arrows on foot |
| Walk | W A S D, wheel or two-finger drag. Hold Shift to move faster |
| Enter a car | C |
| Accelerate, steer and reverse | W, A D, S or the arrow keys |
| Brake | Space |
| Switch between chase and hood cameras | V |
| Leave the car | F |
| Zoom | Plus and minus |
| Open the map or search for a destination | M |
| Toggle overhead view | B. Click a modeled street to land there |
| Return to the light-blue house | H |
| Toggle traffic and pedestrians | T. Driving and tours keep traffic running |
| Hide the interface for a screenshot | P. Press P again, tap or use Escape to restore it |

On a touch screen, drag to look and use the on-screen pad and pedals. Tap the compass to align with the road or straighten the driving camera. The rendering resolution and visible detail adapt during movement on slower devices.

## What is modeled

This is a partial reconstruction of Charlottetown, Prince Edward Island. It covers Maloney Drive from Queen Street to the parking area, about 496 m of Queen Street, about 265 m along Eden Street and the first 135 m along University Avenue by Eden. The interactive map shows the roads you can explore. The city and the full 10 km radius are incomplete. Street ends, gaps in distant scenery and empty terrain are visible at the boundaries.

The project uses observations from 104 distinct Google Street View camera positions on those four streets. No satellite imagery, other building data or other street maps supplied the layout. Camera-positions.csv lists the local coordinates and links to the source panoramas. Google imagery is viewed through the comparison button and is not packaged. The supplied JPEGs are renders of the 3D model. Panorama dates differ, and some locations have inconsistent address labels. Access and the available images can change.

One scene unit represents a metre. Positive X runs approximately northwest and negative Z points down Maloney Drive from Queen. The geometry was estimated by comparing visual features across viewpoints. The fit reports cover 54 building fronts and 110 individual features near the blue house. Their residuals describe agreement between the estimates and image observations. They cannot establish inch-level dimensions. There are no survey controls.

The front steps, lawn slope, side stairs, hedges, paths and surrounding buildings were adjusted from several directions. The rest of the terrain is largely level. Hidden surfaces, building depths, vegetation, signs and parked cars are approximations. Buildings have no explorable interiors. Lighting, reflections, people, traffic and weather are simulated. The moving vehicles use preset routes, yield logic and collision checks. Walkable areas and driving are limited to the reconstructed corridors. Use this for visual exploration only.

## Rebuild

Use Node.js 20 or newer. In the extracted Charlottetown directory run `npm ci`, then `npm run build`. The release contains the precomputed lighting, so no Python install is needed to rebuild the standalone viewer.

The entry point is scene.js. build.js expands the INCLUDE directives and bundles the result into template.html. The camera locations and named viewpoints are in cameras.json and places.json. The layout uses local street coordinates in maloney.js, queen.js, eden.js and university.js. Other modules implement specific buildings, props, plants, vehicles, the scene renderer and controls.

For geometry edits, install the Python dependencies in requirements.txt. Run the following commands from the project folder to regenerate the lighting, camera list, correspondence reports and viewer.

```sh
node build.js --geometry
python3 probes.py
python3 bake.py --rays 64 --ground 32
python3 coverage.py
python3 fit.py
python3 tiepoints.py
npm run build
```

probes.py samples the modeled scene for approximate local reflections. bake.py estimates visibility at mesh vertices and on the ground. pavement.py can regenerate the procedural road wear texture. fit.py estimates façade dimensions from observations in survey/ and repeats each fit with perturbed inputs to estimate sensitivity. tiepoints.py checks manually identified features in measurements/blue.json. No panorama images are required to run these scripts.

## Checks

- `node qa/junctions.js 1800` simulates 30 minutes of traffic and pedestrian movement. It checks for overlaps, stalls and obstacles along the authored routes.
- With Playwright and Chromium installed, run `python3 qa/check.py 2 0 4 10 19 --smoke`. Add `--compare` to test the online comparison. Images go to qa/frames/.
- `node build.js --study` creates qa/test.html with camera and simulation inspection hooks. Use `python3 qa/exercise.py` to check walking, driving, the map, mobile layout and weather.
- `python3 qa/package.py` recreates the source archive in the parent directory.

## Credits

Three.js is distributed under the MIT licence included in THREE-LICENSE.txt. The following Poly Haven textures are CC0 materials used for surface appearance.

- [Asphalt 02](https://polyhaven.com/a/asphalt_02)
- [Asphalt 04](https://polyhaven.com/a/asphalt_04)
- [Brick Wall 001](https://polyhaven.com/a/brick_wall_001)
- [Brushed Concrete](https://polyhaven.com/a/brushed_concrete)
- [Grass Ground](https://polyhaven.com/a/grass_ground)
- [Grey Roof 01](https://polyhaven.com/a/grey_roof_01)
- [Maple](https://polyhaven.com/a/maple)
