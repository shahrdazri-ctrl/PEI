// Street View source: Weymouth parking strip south of Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZcG9Mq4i52_CFyQqvYmvNw&heading=136&pitch=-10&fov=98.85
// The blue coupe and the pickup are parked inside the western
// strip. Use the actual kerbs on both sides of the yellow stripe.
const weSouthCuts=[
 [-391.51,-6.085,5.562],[-380.571,-5.993,5.979],[-375.821,-5.968,6.363],
 [-369.471,-5.942,6.509],[-363.764,-5.94,6.881],[-355.54,-5.897,7.154],
 [-349.67,-6.014,7.223],[-340.514,-6.077,7.166],[-330.62,-6.104,7.096],
 [-324.77,-6.127,7.018],[-315.847,-5.963,6.952],[-306.445,-6.036,6.744],
 [-296.661,-6.012,6.973],[-286.993,-5.982,7.093],weKentCuts[0]]
{
 const save=seed,p=weymouth
 seed=154173
 // Match the Kent strip along the full joint below the stencil.
 const height=x=>.028+.0036*softstep(-274.591,-273.072,x)
 const w=curvingRoad(p,weSouthCuts,0xaaa39c,height,[false,false],[[],[]],17)
 w.walk(0,-356.938,-272.34,1.316,[[-356.938,-355.617]])
 // The three utility pole feet stand in the gutter in front of the
 // concrete. Keep the sidewalk tangent to the Grafton return. The
 // strip narrows against the brick apron at the Performance Hall.
 const width=x=>{
  const t=Math.max(0,Math.min(1,(Math.abs(x+306.67)-5.02)/5.51))
  return 1.196+.187*t
 }
 w.walk(1,-355.81,-274.591,width,[[-355.81,-354.627]])
 w.walk(1,-274.591,-273.072,width,[],[],.116,1.523)
 w.walk(0,-391.51,-375.277,1.444,[[-377.051,-375.277]])
 w.walk(1,-391.51,-375.521,1.375,[[-376.862,-375.521]])
 grate(euston,150.022,306.769,.27)
 post(euston,155.039,.037,331.965,.359,.025,0x605853)
 post(euston,155.039,.052,331.965,.283,.008,0x978d80)
 seed=save
}
