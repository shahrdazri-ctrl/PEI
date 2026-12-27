// Street View source: Parking courtyard (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=S1qKXOE6Nyx3H63_PPkF_A&heading=214&pitch=6&fov=90.75
// Two lanes, seen through the deep gaps around the white pickets and
// the dark-green asphalt in front of the pickup.
{
 const p=upperHill,previous=seed
 seed=129202
 apronLot(p,-298.331,-294.92,22.546,38.479,0x887366,'lot',.021)
 gardenPickets(p,-300.572,38.63,-289.354,38.218,1.792,0x897564,.138)
 grove(p,[[-294.931,27.317,12.028,3.866,0x46732d],[-296.214,34.441,11.434,4.066,0x48692c],[-291.308,38.119,12.391,4.389,0x4e602b]])
 for(let j=0;j<12;j++)plant(p,-298.204+.929*j,37.369,.943,range(1.819,3.659),pick([0x587034,0x5a6330,0x506122]))
 let moss=0x496222
 gardenFringe(p,[-295.457,19.743],[-295.533,30.053],.938,.261,546,[moss,0x625838,0x5d7d34])
 apronLot(p,-352.134,-341.68,34.611,42.839,0x8e7969,'lot',.0201)
 apronLot(p,-347.812,-341.998,42.715,48.993,0x7f7166,'lot',.0191)
 const hedge=[[-345.163,29.301,2.488,2.707,0x576429],[-344.292,31.938,2.659,2.224,0x9c5039],[-343.401,34.382,2.314,2.016,0x7a8736],[-343.022,37.083,2.738,2.086,0x698431],[-343.153,40.361,2.538,2.883,0x455c24],[-343.597,46.599,2.695,3.09,0x455b27],[-346.843,48.55,2.471,2.914,0x344e26],[-349.105,46.678,3.409,3.667,0x3c5625],[-351.477,44.213,3.092,3.232,0x315126]]
 for(let a of hedge)plant(p,...a)
 gardenPickets(p,-350.63,46.972,-342.52,48.969,1.694,0x91816e,.159)
 gardenPickets(p,-343.139,47.984,-342.93,36.589,1.83,0x91816d,.144)
 for(let j=0;j<5;j++)plant(p,-348.651-j*1.116,45.298-j*.635,1.064,2.747,0x3c4b21)
 // Small garage behind the Orlebar pair, also visible from the back lane.
 const garage=group(-342.23,0,41.594,-.026,p)
 house(garage,3.714,5.873,2.487,1.176,0x52606c,false,0x4a4847)
 box(garage,0,1.184,.075,2.801,2.227,.131,0xdad7d1)
 box(garage,0,1.186,.148,2.526,2.105,.068,0x40454a)
 for(let j=0;j<5;j++)box(garage,0,.323+j*.425,.183,2.421,.381,.027,0x51565a)
 for(let j=-1;j<=1;j++)box(garage,.81*j,1.943,.208,.764,.264,.031,0x253038,'glass')
 gardenPickets(p,-344.181,37.004,-335.231,36.915,1.739,0x81644d,.171)
 grove(p,[[-339.675,37.271,10.633,3.177,0x587031],[-348.351,43.441,9.821,3.859,0x405328]])
 shade(p,-342.363,35.681,8.178,5.026)
 // INCLUDE orlebarPair
 seed=previous
}
