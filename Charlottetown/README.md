# Charlottetown | Maloney Drive and Queen Street

Open Charlottetown.html in a WebGL 2 browser. This build contains the scene, Three.js and rendering assets. The Street View button opens Google’s viewer and requires a network connection. Maps availability can vary by browser, region and panorama. No panorama images are packaged in the model.

## Explore the scene

Choose No. 26 for the light blue house near the parking area. The Play button takes you out of Maloney Drive, past the pharmacy, along Queen Street and up to the northern crossing. South, Gables and Balconies take you to the southern stretch. Above shows the extent of the geometry. The position bar scrolls on narrow screens.

- Drag to look. Move with W A S D, the mouse wheel, or a two-finger drag. Hold Shift to walk faster.
- Left and right arrows turn the camera. Plus and minus adjust the field of view.
- Turn on Traffic to start the animated cars and walkers. The automated tour also enables movement. Traffic is a simple simulation with preset routes and no collision detection.
- Choose Street View to open the nearest saved panorama facing approximately the same way. The two cameras can have different fields of view. Use Return to 3D to close it.

## Extent and uncertainty

This is a work in progress. The walkable limits span approximately 173 m along Maloney Drive and 403 m along Queen Street. Side streets have only the portions visible from those corridors. The full city and 10 km radius remain unbuilt. Blank terrain and abrupt street ends indicate the current modelling limits.

Google Street View was the geographic and architectural reference. The model uses 18 panorama positions on Maloney Drive and 40 on Queen Street. Camera-positions.csv lists the local coordinates and public panorama IDs. Positive X runs roughly northwest and negative Z runs down Maloney Drive from Queen. One scene unit represents one metre. That convention does not establish survey accuracy.

A few pharmacy corners were fitted from corresponding image columns in several views. Other building widths, positions, and heights are estimated visually. Panorama capture dates differ. The ground is level, the façades are simplified, and building backs, hidden surfaces, vehicles and vegetation are approximations. Interiors are absent. Lighting and sky are synthetic. Moving cars and walkers are illustrative. The renders are stylized and the area is not suitable for measurement or navigation.

## Rebuild and check

Use a recent Node.js installation. Run `npm ci` followed by `npm run build` in the extracted project folder. Open the regenerated Charlottetown.html. The source is organized into scene.js and the modules it includes. The viewer controls and reference stops are in explore.js and template.html.

- Run `python3 coverage.py` to export camera positions, check unique panorama IDs and verify that street-level buttons land at those positions.
- Run `python3 survey.py` with NumPy installed to reproduce the pharmacy fit in survey.json. The candidate count measures camera focal length samples. It does not count artistic revisions or provide a citywide accuracy estimate.
- Preview.jpg and House.jpg are screenshots of the actual 3D scene. They contain no Street View photography.

## Changes checked in this build

The plaza was split into separate buildings and the pharmacy entrance recessed. The northern courtyard, stairs and solar array were adjusted from opposing views. The south block now includes different gables, a yellow solar-roof house, the apartment balconies and the frontages visible near 380 Queen. The No. 26 driveway, roof, bin and lawn were revised after comparing street-level renders. Test passes also checked the sidewalk openings, utility lines, shadow coverage, traffic and portrait layout.

## Materials and libraries

Three.js is distributed under the MIT licence in THREE-LICENSE.txt. Generic surface textures are from Poly Haven under CC0. They supply material appearance only. No separate geographic dataset was used.

- [Asphalt 02](https://polyhaven.com/a/asphalt_02)
- [Asphalt 04](https://polyhaven.com/a/asphalt_04)
- [Brick Wall 001](https://polyhaven.com/a/brick_wall_001)
- [Brushed Concrete](https://polyhaven.com/a/brushed_concrete)
- [Grass Ground](https://polyhaven.com/a/grass_ground)
- [Grey Roof 01](https://polyhaven.com/a/grey_roof_01)

