# PEI

An explorable Three.js reconstruction of Charlottetown, Prince Edward Island. All street layout and visible architecture are estimated from direct Street View observations. One scene unit represents one metre. Dimensions and hidden areas are approximate.

## Explore Charlottetown

The current build connects 3.63 km across 12 streets. Start at the light-blue house near the far end of Maloney Drive. Press **M** to jump between 101 views, **C** to drive, or **H** to return. Use **P** to hide the controls. Coverage is partial and some streets end at the model boundary.

[Download the self-contained viewer](https://github.com/shahrdazri-ctrl/PEI/raw/refs/heads/main/Charlottetown/Charlottetown.html) and open the saved HTML file in a browser with WebGL 2. The optional Street View comparison uses Google's online viewer. No Street View photographs are included.

![Charlottetown render](Charlottetown/Preview.jpg)

[Read the controls and build instructions](Charlottetown/README.md) · [View the editable city](Charlottetown/)

## Project history

- [The first Maloney Drive walkthrough](maloney/) follows 18 camera positions from Queen Street to the parking area.
- [Maloney Drive and Queen Street](https://github.com/shahrdazri-ctrl/PEI/tree/f07934d6522f114335b6f42c17f2f45fcc7cafcd/Charlottetown) adds the cross street, materials and an expanded camera study.
- [Eden Street and University Avenue](https://github.com/shahrdazri-ctrl/PEI/tree/909540ea667d3296b1e34805fc6f1f45909dfc91/Charlottetown) adds driving, walking, changing light and weather, and 104 reference positions across four roads.
- [The expanded district](Charlottetown/) connects Young, Upper Prince, Summer, Pond, Gerald, Walthen, Hillcrest and part of Upper Hillsborough. It includes 372 Street View reference positions, a switch between storefronts seen on different dates, and checks for collisions, lighting and navigation.
