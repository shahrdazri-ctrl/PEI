// Street View source: Side drive at the stairwell (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ap58T3ERBIIi0y0okj4nFg&heading=4&pitch=-3&fov=92.62
// Euston frame, looking southeast. Extend from the actual last section.
const campusCuts=[cumberlandSouth.at(-1),[166.4,304.49,313.34],[176,304.36,313.26],
 [187,304.21,313.19],[197.7,304.13,313.04],[207,303.98,312.96],[219,303.87,312.79],
 [230,303.69,312.64],[236.2,303.57,312.52],[239.2,303.47,312.61],[241.55,302.26,313.74]]
{
 const save=seed,p=euston,q=group(0,0,0,-pi/2,p)
 seed=147120
 const road=curvingRoad(q,campusCuts.map(([z,a,b])=>[z,-b,-a]),0xb4aba6,.0331,[false,false])
 road.walk(0,157.329,241.37,1.25,[[178.36,182.28],[188.18,192.08],[235,241.5]],[[230,235.2]])
 road.walk(1,157.329,241.37,1.31,[[167.64,170.58],[172.11,182.92],[238,241.5]])
 // Ragged asphalt edges and small aggregate repairs beside the concrete.
 for(let side of [0,1])for(let z=157.38;z<237.7;z+=.21){
  const a=-road.edge(z,side+1),s=side?1:-1,w=range(.26,.61)
  patch(p,a+s*w*.51,z,w,.248,pick([0xaeaaa7,0xbdb6b0,0xb7b0ac]),'lot',.0343)
  for(let j=0;j<2;j++)patch(p,a+s*range(.01,.95),z+r()*.21,range(.021,.14),range(.024,.091),pick([0x68615b,0xc8b7a4,0x847166]),'lot',.0356)
 }
 for(let [z,l] of [[178.4,3.88],[188.18,4.38]]){
  const x=-road.edge(z,1)+1.24
  const end=z<184?335.5:339.31
  for(let i=0;i<23;i++)patch(p,x+(i+.5)*(end-x)/23,z+l/2+(z<184?.033:.075)*i,(end-x)/23+.01,l,0xa89e96,'lot',.105)
 }
 // The two sloping entrances now share the fitted surface in cumberlandCourt.
 for(let [x,z] of [[301.888,202.633],[302.02,231.3],[313.66,187],[312.947,234.277]]){
  utility(p,x,z,x>310?8.41:10.78,false,z===202.633)
 }
 for(let [x,z,a,b] of [[301.888,202.633,302.02,231.3],[313.66,187,312.947,234.277]]){
  for(let y of x>310?[4.27]:[6.69,8.37,9.61,10.31])serviceLine(p,[x,y,z],[a,y,b],.56,.019)
 }
 // No intermediate pole on the lawn at 161. Carry the conductors
 // straight back to the crossarm at the Fitzroy corner.
 const pole=group(302.398,0,170.611,pi/2,p)
 post(pole,0,5.674,0,.136,11.348,0xa79a83,'barkpole')
 post(pole,0,.832,0,.143,1.622,0xe5e3d8)
 post(pole,-.141,4.652,.085,.033,9.195,0xcdcbc0)
 for(let y of [1.41,2.731,4.053,5.335,7.143,9.092])post(pole,0,y,0,.152,.038,iron)
 box(pole,0,2.198,.152,.333,.381,.034,white)
 decal(pole,0,2.231,.175,.263,.268,'Ⓟ','#e7e5df','#aa2a26')
 beam(pole,[-.085,2.324,.182],[.085,2.14,.182],.015,0xb7231b)
 for(let s of [-1,1])decal(pole,s*.119,2.056,.173,.067,.069,s<0?'←':'→','#e7e5df','#151419')
 box(pole,0,11.124,.617,.096,.122,1.675,0x928f85)
 for(let k=0;k<3;k++){
  const u=.754*k
  post(pole,0,11.329,u,.049,.207,iron)
  for(let y of [11.293,11.342,11.397])post(pole,0,y,u,.071,.031,0x938978)
  const pt=[302.398+u,11.384,170.611]
  serviceLine(p,[303.345+(k-1)*.963,10.257+(k-1)*.034,130.915-(k-1)*.05],pt,.76,.012)
  serviceLine(p,pt,[301.888,10.31-k*.147,202.633],.578,.012)
 }
 for(let y of [5.57,5.84,6.481,8.773]){
  serviceLine(p,[303.114,y+.326,131.171],[302.398,y,170.611],.776,.018)
  serviceLine(p,[302.398,y,170.611],[301.888,y+.129,202.633],.582,.018)
 }
 for(let y of [5.492,5.781])for(let u of [-.363,.59]){
  part(pole,new T.TorusGeometry(.141,.01,4,17),u,y,.077,1,.77,1,iron)
 }
 post(pole,0,9.436,.484,.287,.905,0xbebfb9)
 for(let y of [8.989,9.886])post(pole,0,y,.484,.316,.049,0x999b96)
 for(let s of [-1,1]){
  post(pole,s*.14,10.014,.46,.056,.217,0x6f6258)
  serviceLine(p,[302.858,10.119,170.611-s*.14],[302.398,11.351,170.611],.389,.009)
 }
 for(let j=0;j<11;j++){
  const pt=t=>[0,7.681+.655*Math.sin(t*pi/2),.087+2.252*t]
  beam(pole,pt(j/11),pt((j+1)/11),.038,0x9e9c96)
 }
 box(pole,0,8.292,2.389,.319,.149,.636,0x97988f)
 box(pole,0,8.21,2.389,.266,.044,.558,0xefe8cc,'lamp')
 luminaire(pole,0,8.024,2.389)
 beam(p,[299.703,.121,170.966],[302.398,9.17,170.611],.011,iron)
 beam(p,[299.703,.121,170.966],[300.304,2.123,170.887],.028,0xcea65a)
 for(let z of [230.21,233.14]){
  let b=group(313.11,.02,z,-.32,p)
  for(let i of [-1,1])for(let j of [-1,1])beam(b,[i*.8,.02,j*.38],[i*.8,.84,0],.046,0xdfd7c7)
  box(b,0,.704,0,2.09,.153,.072,0xf3e9da)
  for(let k of [-1,1])box(b,k*.49,.704,-.04,.58,.049,.015,0xc53529)
  recordParcel(b,0,0,1.96,.47,false,2)
 }
 cornerStop(p,301.89,235.29,pi)
 decal(p,301.89,1.474,235.249,.412,.196,'3 WAY','#ab2620','#fffcf7',pi)
 for(let [x,z,w] of [[305.83,236.11,4.32],[308,238.82,8.86],[308,241,10.03]]){
  patch(p,x,z,w,z<237?.274:.113,0xe6dfd1,'mark',.042)
 }
 // Parked row facing back towards Fitzroy, interrupted at the side door.
 for(let [x,z,c,k] of [[312.13,159.8,0x484f58,2],[312.08,169.8,0x37373b,0],
  [311.87,195.21,0xe4e4e0,3],[311.78,201.22,0xcfcecb,1],[311.72,207.12,0x494e51,0],
  [311.61,212.51,0x30343d,0],[311.52,219.19,0xc4c6c4,8],[311.42,225.35,0x51625c,0]])
  car(x,-z,pi-.015,c,k,p)
 // Apron up to the stair door. Keep the low side on the lane.
 for(let i=0;i<15;i++){
  const edge=(k,t)=>[314.26+k*.662,.102+(.248+.082*k/15)*t,192.13+k*.061+t*3.58]
  face(p,[edge(i,0),edge(i,1),edge(i+1,1),edge(i+1,0)],i<6?0xbeb2a5:0xa19688,'lot')
 }
 const plate=group(312.83,2.21,234.277,-1.28,p)
 box(plate,0,0,.028,.342,.729,.03,white)
 decal(plate,0,.164,.048,.314,.188,'NO PARKING','#f6f2ec','#91251b')
 decal(plate,0,-.126,.048,.314,.122,'ONE WAY','#f6f2ec','#242320')
 seed=save
}
