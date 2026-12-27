# Maloney Drive, Charlottetown, PEI

Open Maloney-Drive.html in a WebGL 2 browser. The scene uses bundled Three.js and generated geometry and textures. Only the optional Street View button contacts Google Maps.

Drag to look. Scroll or use W/S to travel along the road, A/D to turn, Shift to move faster. On touchscreens use one finger to look and slide two fingers vertically to move. The play button starts at Queen Street. The compass resets the view down the road.

## Reference and scale

Visual reference comes from Google Maps Street View. The 18 camera positions are listed in the ids array in scene.js in order along the street. The first is near Queen Street and the last looks into the trees at the far end. The comparison opens the closest of those panoramas and passes the current camera heading. Google's displayed address names the camera location and may differ from the house in view. No Street View photographs are included in the download.

One unit is one metre. The track uses distances and offsets estimated from the coordinates shown by Street View. The model uses a local frame looking roughly southwest along negative Z, with Y up. The final few metres are extrapolated. The overhead view shows the same model. The street is flat, with hand-modelled architectural features and simplified cars and vegetation. Measurements, rear walls, roofs, hidden yards and the surrounding context are approximate. No interiors are modelled.

## Edit

With Node.js installed, run npm ci and npm run build in this directory. Edit scene.js for geometry, materials, locations and controls, and template.html for the interface. build.js bundles the page without a runtime server. Three.js is distributed under the MIT license in THREE-LICENSE.txt.
