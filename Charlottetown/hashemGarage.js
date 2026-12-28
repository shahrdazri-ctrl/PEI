// Street View source: Garage beside 249 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=304.5&pitch=-4&fov=79.02
// Garage facing the staff lot. The line of the garage doors sits
// behind the lattice and is slightly oblique to the main shop wall.
const garage=group(286.778,0,110.895,-.0462,euston)
{
 const p=garage,smoke=0x959ba3,shadow=0x454447
 const volume=(a,b,u,v,y,h,c,m)=>box(p,(a+b)*.5,(y+h)*.5,(u+v)*.5,b-a,h-y,v-u,c,m)
 volume(-2.542,3.34,-7.809,-.957,.044,3.096,smoke,'side')
 volume(-1.895,3.343,-1.312,-.116,.046,2.887,smoke,'side')
 // The side bay steps back where the cartons are stacked.
 volume(-2.544,-1.883,-1.122,-.831,.066,2.902,0x5a514a,'wood')
 for(let [x,w] of [[-1.678,.454],[1.733,.344]]){
  box(p,x,1.667,-.101,w,2.45,.152,smoke,'side')
 }
 box(p,0,2.727,-.099,3.62,.191,.155,smoke,'side')
 box(p,0,.467,-.08,3.61,.326,.091,0x584f4c,'cement')
 box(p,-1.884,1.672,-.448,.073,2.317,.849,0x9b9891,'wood')
 box(p,-1.889,1.746,-.021,.071,2.213,.047,0x82796e,'wood')
 // Soffit, joists and small bulb above the centre of the doorway.
 box(p,-.394,2.834,.157,4.489,.082,.944,0x706f69,'wood')
 for(let i=0;i<7;i++)box(p,-2.489+i*.689,2.792,.232,.082,.061,.729,0x777570,'wood')
 box(p,.029,2.756,.039,.066,.196,.074,zinc)
 post(p,.03,2.795,.07,.058,.034,0x4d4a42)
 post(p,.03,2.74,.071,.036,.066,0xada78e)
 post(p,.03,2.722,.071,.043,.026,0x807768)
 box(p,1.779,1.866,.064,.129,.087,.189,0xe0d8c5)
 box(p,1.779,1.814,.072,.142,.018,.182,0x87837b)
 recordParcel(p,.352,-3.87,5.949,7.696,false,1)
 // INCLUDE hashemGarageRoof
 // INCLUDE hashemGarageDoors
 // INCLUDE hashemCartons
 // INCLUDE hashemPassage
}
