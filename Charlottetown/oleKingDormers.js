// Street View source: White cottage and red transom (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=htoOxSD3mlGxFm2gyeYpfQ&heading=330&pitch=4&fov=81.23
// Four individually spaced lower windows with twelve lights each,
// narrow dormers and the wider, paired window of the central gable.
// The two left windows have tilted blinds. The other pair shows lace.
{
 const p=euston,save=seed
 seed=3819007
 const o=group(86.363,0,182.821,0,p),whitewash=0xf4efe4,board=0xd6cec2
 threeGables(o,9.636,10.635,4.406,7.389,7.357,5.957,3.394,
  [[-3.411,4.634,6.878,6.162,-.081,1.019],[3.396,4.618,6.915,6.173,-.069,1.058]],
  0xded7c9,'cedar',whitewash,0x716d69)
 function lattice(x,y,z,w,h,style){
  const shade=style===2?0x82919b:style?0x565e60:0x645b51
  box(o,x,y,z+.056,w+.131,h+.14,.104,whitewash)
  box(o,x,y,z+.114,w+.031,h+.023,.029,0x514f4a)
  box(o,x,y,z+.139,w,h,.036,shade,'glass')
  box(o,x,y+h*.5+.074,z+.097,w+.202,.057,.157,0xece7db)
  box(o,x,y-h*.5-.069,z+.113,w+.193,.058,.198,whitewash)
  if(!style){
   const n=x< -2?13:16
   for(let j=0;j<n;j++){
    let f=group(x,y+h*.473-j*.056,z+.168,0,o)
    f.rotation.z=x< -2?-.02:.02
    box(f,0,0,0,w-.011,.031,.027,pick([0x967556,0x8e7154,0xa1a095,0xbd956c])).rotation.x=-.418
   }
  }else if(style===1){
   const drape=0xdad6c8
   for(let j=-3;j<=3;j++){
    box(o,x+w*j*.117,y,z+.163,j%2?.027:.013,h,.012,drape)
    for(let t of [-1,1]){
     const y0=y+t*h*.252+h*.043*Math.cos(j*2.62)
     box(o,x+w*j*.117,y0,z+.174,.042,.067,.012,whitewash).rotation.z=.788
    }
   }
  }
  for(let j of [-1,1]){
   box(o,x+j*w/6,y,z+.195,.022,h+.016,.028,whitewash)
   box(o,x,y+j*h*.25,z+.194,w,.023,.029,whitewash)
  }
  box(o,x,y,z+.209,w+.029,.059,.046,whitewash)
 }
 for(let [x,y,w,h,s] of [[-3.372,2.435,.744,1.394,0],[-1.838,2.428,.777,1.396,0],[1.866,2.436,.803,1.392,1],[3.412,2.439,.771,1.373,1]]){
  lattice(x,y,.006,w,h,s)
 }
 for(let [x,w,z,y] of [[-3.407,.691,-.074,5.439],[-.376,.674,.102,5.277],[.376,.674,.102,5.277],[3.381,.699,-.066,5.439]]){
  lattice(x,y,z,w,1.136,2)
 }
 for(let s of [-1,1]){
  const side=group(s*4.817,0,-5.317,s*pi*.5,o)
  box(side,0,3.421,.05,10.668,.108,.107,0xbeb7aa)
  drain(side,s*4.634,4.446)
 }
 // Conduit drops past the left porch lamp. The wires attach to the
 // stepped porcelain pins just outside the large upper window.
 const zinc=0x928e86
 beam(o,[-1.022,.415,.195],[-1.022,5.687,.195],.018,zinc)
 for(let j=0;j<4;j++){
  const y=5.512+j*.183
  beam(o,[-1.037,y,.116],[-1.037,y,.358],.014,zinc)
  post(o,-1.038,y,.329,.024,.058,0x393c3b)
 }
 box(o,-1.019,1.794,.152,.151,.214,.113,zinc)
 post(o,-1.022,2.162,.199,.093,.193,0x697173).rotation.x=pi*.5
 post(o,-1.022,2.162,.307,.075,.023,0xc8cac3).rotation.x=pi*.5
 box(o,2.163,6.484,-4.776,.577,2.361,.549,0xaa6d53,'redBlock')
 box(o,2.165,7.704,-4.776,.714,.091,.672,0xc49b83)
 post(o,2.324,7.82,-4.776,.101,.163,0x796c60)
 post(o,2.327,7.922,-4.776,.127,.047,0x7c7774)
 seed=save
}
