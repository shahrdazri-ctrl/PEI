// Street View source: Yellow arch at 29 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=sGkKqMvuksPUtTUhSES7zA&heading=336&pitch=2&fov=73.58
// The eaves facing the square look almost flat here. From Weymouth the
// long ridge is visible, running back across the width of the building.
// The rear outside stair and the entrance on the gable end are separate.
{
 const p=euston,save=seed
 seed=397505
 const o=group(137.346,0,182.864,0,p)
 const butter=0xefdaa6,trim=0xf7f3e8
 house(o,11.394,15.371,6.343,1.539,butter,true,0xada99e,.41)
 box(o,0,3.444,.041,11.342,.113,.116,0xd8b785)
 box(o,0,4.894,.081,11.417,2.881,.181,0xf2dcae,'side')
 box(o,0,3.411,.115,11.498,.118,.247,0xd1b083)
 box(o,0,6.322,.196,11.691,.132,.273,trim)
 box(o,0,6.168,.108,11.54,.096,.192,0xe2cda5)
 box(o,-5.72,3.294,.108,.113,5.954,.158,trim)
 for(let u of [-3.85,-1.91,.788,3.717])box(o,u,6.327,.337,.052,.149,.061,0xdad5c5)
 duplexWindow(o,-3.455,5.211,.171,2.069,1.273,[.227,.546,.227],0)
 duplexWindow(o,.383,5.188,.171,2.111,1.269,[.237,.526,.237],4)
 duplexWindow(o,-3.413,2.208,.003,2.737,1.594,[.238,.515,.247],5)
 duplexWindow(o,3.011,2.298,.003,2.144,.971,[.214,.419,.367],4)
 box(o,3.689,2.302,.19,.763,.876,.013,0xb0afa2)
 for(let k=0;k<15;k++)box(o,3.689,2.704-.053*k,.204,.762,.038,.016,0xc3bdac)
 const west=group(-5.695,0,-7.655,-pi*.5,o)
 duplexWindow(west,.441,4.936,.007,1.454,.731,[.5,.5],4)
 duplexWindow(west,.887,2.463,.009,1.437,.802,[.5,.5],4)
 drain(west,7.431,6.289)
 box(west,.226,1.171,.239,.586,1.054,.438,0xc2b59d)
 box(west,.226,1.706,.201,.637,.133,.523,trim)
 beam(west,[1.968,1.813,.07],[1.968,3.641,.07],.016,0xf5dbb5)
 beam(west,[1.968,1.813,.07],[1.634,1.749,.151],.019,0xf5dbb5)
 box(o,-3.198,7.283,-7.878,.521,1.441,.612,0xb47959,'redBlock')
 box(o,-3.198,8.043,-7.878,.583,.117,.672,0xc3b39e)
 post(o,-3.198,8.248,-7.878,.127,.409,0x777267)
 post(o,-3.198,8.417,-7.878,.162,.064,0x797975)
 // Slim vent rising over the wall below the gable.
 post(o,-2.429,6.709,-.644,.074,.612,0x978e81)
 post(o,-2.429,6.994,-.644,.098,.071,0xbfbdb3)
 seed=save
}
