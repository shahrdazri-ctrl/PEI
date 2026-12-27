# Maloney Drive, Charlottetown, PEI

Open Maloney-Drive.html in a WebGL 2 browser. The scene uses bundled Three.js and generated geometry and textures. Only the optional Street View button contacts Google Maps.

Drag to look. Scroll or use W/S to travel along the road, A/D to turn, Shift to move faster. On touchscreens use one finger to look and slide two fingers vertically to move. The play button starts at Queen Street. The compass resets the view down the road.

## Reference and scale

[Open the four original street views](Street-View.csv) for **Queen St**, **Midway**, **No. 26** and **Far end**. Each URL uses the panorama and direction chosen by this viewer’s Street View button. Paste the **Model view** value into Places in the newer [Charlottetown viewer](../Charlottetown/) to compare the same angle. **Above** shows the 3D scene from the air and has no street-level source.

Visual reference comes from Google Maps Street View. [Open the original 18 Street View links](Camera-positions.csv) in the order used by the ids array in scene.js. The [26 Maloney Drive view](https://www.google.com/maps/@?api=1&map_action=pano&pano=S6IwPFGIbs2PrCUTnpzXqw&heading=315&pitch=-1&fov=93.01) faces the blue house. For closer observations of individual details, search for `measurements/blue.json` in the [expanded project’s register](../Charlottetown/Street-View.csv). The first camera is near Queen Street and the last looks into the trees at the far end. The comparison opens the closest of those panoramas and passes the current camera heading. Google's displayed address names the camera location and may differ from the house in view. No Street View photographs are included in the download.

One unit is one metre. The track uses distances and offsets estimated from the coordinates shown by Street View. The model uses a local frame looking roughly southwest along negative Z, with Y up. The final few metres are extrapolated. The overhead view shows the same model. The street is flat, with hand-modelled architectural features and simplified cars and vegetation. Measurements, rear walls, roofs, hidden yards and the surrounding context are approximate. No interiors are modelled.

## Edit

With Node.js installed, run npm ci and npm run build in this directory. Edit scene.js for geometry, materials, locations and controls, and template.html for the interface. build.js bundles the page without a runtime server. Three.js is distributed under the MIT license in THREE-LICENSE.txt.
