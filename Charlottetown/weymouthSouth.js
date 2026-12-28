// Street View source: Weymouth parking strip south of Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZcG9Mq4i52_CFyQqvYmvNw&heading=136&pitch=-10&fov=98.85
// The blue coupe and the pickup are parked inside the western
// strip. Use the actual kerbs on both sides of the yellow stripe.
const weSouthCuts=[
 [-391.51,-6.085,5.562],[-380.571,-5.993,5.979],[-375.821,-5.968,6.363],
 [-369.471,-5.942,6.509],[-363.764,-5.94,6.572],[-355.54,-5.897,6.483],
 [-349.67,-6.014,6.204],[-340.514,-6.077,6.411],[-330.62,-6.104,6.424],
 [-324.77,-6.127,6.386],[-315.847,-5.963,6.461],[-306.445,-6.036,6.531],
 [-296.661,-6.012,6.689],[-286.993,-5.982,7.037],weKentCuts[0]]
{
 const save=seed,p=weymouth
 seed=154173
 const w=curvingRoad(p,weSouthCuts,0xaaa39c,.028,[false,false],[[],[]],17)
 w.walk(0,-356.938,-272.34,1.316,[[-356.938,-355.617]])
 w.walk(1,-355.81,-272.34,1.383,[[-355.81,-354.627]])
 w.walk(0,-391.51,-375.277,1.444,[[-377.051,-375.277]])
 w.walk(1,-391.51,-375.521,1.375,[[-376.862,-375.521]])
 grate(euston,150.022,306.769,.27)
 post(euston,155.039,.037,331.965,.359,.025,0x605853)
 post(euston,155.039,.052,331.965,.283,.008,0x978d80)
 seed=save
}
