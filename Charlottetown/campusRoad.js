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
 road.walk(1,157.329,241.37,1.31,[[168,173],[238,241.5]])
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
 for(let [x,z,l] of [[303.08,168.27,3.32],[303,176.6,5.1]])patch(p,x-5.13,z,10.26,l,0xa69d95,'lot',.056)
 for(let [x,z] of [[302.69,158.3],[302.39,178.4],[302.18,201.1],[302.02,231.3],[313.66,187],[312.947,234.277]]){
  utility(p,x,z,x>310?8.41:10.78,false,z===201.1)
 }
 for(let [x,z,a,b] of [[302.69,158.3,302.39,178.4],[302.39,178.4,302.18,201.1],[302.18,201.1,302.02,231.3],[313.66,187,312.947,234.277]]){
  for(let y of x>310?[4.93]:[6.69,8.37,9.61,10.31])serviceLine(p,[x,y,z],[a,y,b],.56,.019)
 }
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
