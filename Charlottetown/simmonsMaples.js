// Street View source: Corner tree on the West Wing lawn (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=_X5x3W83DDmDsxBOBUL-Iw&heading=355&pitch=16&fov=78.78
// West Wing lawn. Coordinates of the roots, exposed forks and leading
// shoots come from westLawn. Other twigs interpolate the visible fans.
// Heights in this file start at the root, including on the sloping bank.
{
 const save=seed
 const leaf=[0x496224,0x68782e,0x687d20,0x779133,0x506820,0x617823]
 const bronze=[0x90713b,0x896d33,0x93752c,0x775323,0xac8538,0x66612c]
 function maple(x,z,rad,fork,leader,arms,variant){
  const p=group(x,0,z,0,euston),origin=p.localToWorld(v(0,0,0))
  treeSeed(origin.x,origin.z)
  const y0=terrain.at(origin.x,origin.z)
  const b=trunk(origin.x,origin.z)
  function world(pt){
   const pos=p.localToWorld(v(...pt))
   // Long branches reaching over the drop to the road stay level.
   pos.y+=(y0-terrain.at(pos.x,pos.z))*softstep(.24,1.82,pt[1])
   return pos
  }
  const arm=(points,radii,n=6)=>b.woodPath(points.map(world),radii,n)
  const mix=(a,b,t)=>a.map((u,j)=>u+(b[j]-u)*t)
  const add=(a,x,y,z)=>[a[0]+x,a[1]+y,a[2]+z]
  const [u,h,d]=fork
  const stem=[[0,-.185,0],[0,.112,0],[u*.27,.478,d*.25],[u*.58,h*.61,d*.49],fork,...leader]
  const thickness=[1.56,1.279,1.013,.922,1.056,.763,.507,.288,.084]
  arm(stem,thickness.map(f=>rad*f),13)
  for(let i=0;i<9;i++){
   const a=tau*i/9+range(-.18,.18),len=rad*range(1.94,3.861)
   const pt=(t,y)=>[Math.cos(a)*len*t,y,Math.sin(a)*len*t]
   arm([stem[2],pt(.23,.139),pt(.61,.046),pt(1,-.099)],[.37*rad,.47*rad,.282*rad,.051*rad],6)
  }
  // Build short sprays along a fork, not a single sphere at its tip.
  function cluster(at,w,tone,light){
   // The central tree has a large window through its living crown.
   // Leave its silver, leafless scaffold exposed through the opening.
   if(variant==='fan'&&at[2]>.492&&at[1]>5.196&&at[1]<10.812){
    const gap=1.052+.117*(at[1]-5.2)
    if(Math.abs(at[0]+.363)<gap)return
   }
   const top=world(at)
   sprays.push([top.x,top.y,top.z,w,w*.831,w,tone])
   const phase=range(0,tau)
   for(let i=0;i<11;i++){
    const a=phase+2.39996*i,rise=range(-.438,.71),r=w*range(.69,1.37)
    const tip=world(add(at,r*Math.cos(a),w*rise,r*Math.sin(a)))
    const base=top.clone();base.y-=w*(rise>0?.21:.002)
    pushFrond(base,tip,w*range(1.112,1.724),tone,light*range(.66,1.73)+rise*.49,0,range(-1.56,1.56))
   }
  }
  const crown=leader[3]
  // Each line starts on a particular scaffold limb. A negative spread
  // marks the thin, winter-coloured sprays and a zero a bare branch.
  const heads=arms.concat([[7,leader[3],1.1]])
  for(let [k,to,w,elbow] of heads){
   const from=stem[k],span=to[1]-from[1]
   const a=Math.atan2(to[2]-from[2],to[0]-from[0]),c=Math.cos(a),s=Math.sin(a)
   const point=(t,side,rise=0)=>add(mix(from,to,t),-s*side,rise,c*side)
   const mid=elbow||point(.48,range(-.32,.31),-.15*span)
   const low=add(mix(from,mid,.53),range(-.13,.11),.098,range(-.13,.13))
   const high=add(mix(mid,to,.57),range(-.168,.209),-.132,range(-.25,.24))
   const thick=rad*range(.37,.618)*Math.max(.33,1-(k-4)*.21)
   arm([from,low,mid,high,to],[thick,thick*.743,thick*.528,.157*thick,.013],7)
   const width=Math.max(1.07,Math.abs(w))
   const sparse=w<=0,branches=sparse?7:5
   for(let j=0;j<branches;j++){
    const start=j===0?low:j<4?mid:high
    const side=(j%2?-1:1)*width*range(.49,1.097)
    const tip=add(mix(start,to,range(.45,1.102)),-s*side,width*range(-.364,.633),c*side)
    const bend=add(mix(start,tip,.56),range(-.156,.131),range(-.192,.095),range(-.129,.159))
    arm([start,bend,tip],[thick*.384,thick*.205,.006],5)
    const light=.57+.74*tip[1]/crown[1]
    for(let i=0;i<(sparse?7:3);i++){
     const angle=a+i*2.39996+range(-.29,.29)
     const foot=mix(bend,tip,range(.05,.93))
     const length=width*range(.304,.846)
     const end=add(foot,Math.cos(angle)*length,range(-.359,.682)*width,Math.sin(angle)*length)
     const joint=add(mix(foot,end,.518),range(-.08,.119),range(-.15,.09),range(-.11,.12))
     arm([foot,joint,end],[.015,.009,.002],4)
     if(sparse){
      for(let f of [-1,1]){
       const t=add(end,-.236*f*Math.sin(angle),range(-.14,.47),.236*f*Math.cos(angle))
       arm([joint,t],[.009,.002],3)
      }
     }
     if(w===0||(sparse&&r()<.536))continue
     const warm=sparse||variant==='rust'&&r()<.48||variant==='gold'&&end[1]>10.6&&r()<.31
     cluster(end,width*(sparse?range(.175,.36):range(.4,.68)),pick(warm?bronze:leaf),light)
    }
    if(w>0)cluster(tip,w*.75,pick(leaf),light)
   }
  }
  b.place()
  recordParcel(p,u*.39,d*.36,2.017*rad,2.017*rad,false,2)
  shade(p,0,0,rad*9.8,rad*9.63)
 }
 // The corner tree is split low. One bare bough runs out over the
 // sign, with only a few bronze sprays below the narrow green crown.
 maple(177.188,350.356,.466,[-.305,2.058,.291],
  [[-.52,4.622,.38],[-.636,7.65,1.02],[-1.8,11.76,1.531],[-2.489,15.02,2.501]],[
   [4,[-5.18,7.38,.77],-1.63,[-2.585,5.12,.183]],[4,[-3.71,8.27,-1.5],-1.42],[5,[2.298,5.638,2.336],-1.648],[6,[-1.735,9.151,3.29],-1.411],
   [4,[-1.636,4.824,2.882],-1.549],[5,[.24,5.827,4.235],-1.656],[5,[.95,6.949,5.781],0],[5,[3.39,6.585,1.659],-1.4],[5,[-2.789,7.811,3.67],-1.26],
   [5,[2.951,9.216,-1.4],-1.438],[6,[1.167,11.07,4.406],-1.137],[6,[-4.311,10.354,1.375],-1.408],
   [6,[-4.6,11.94,-.74],1.207],[6,[-.865,12.328,-1.931],1.37],[7,[1.537,11.41,4.719],-1.687],[7,[2.859,13.381,2.3],-1.28],
   [7,[-.37,12.19,3.291],1.055],[7,[-3.716,12.714,3.668],1.42]],'rust')
 maple(185.46,350.438,.266,[-.19,2.22,.19],
  [[-.192,4.159,.284],[.21,6.318,.563],[.356,8.276,1.759],[.639,11.385,2.228]],[
   [4,[-2.603,3.478,1.148],1.289],[4,[1.734,3.549,2.097],1.421],[4,[1.843,4.02,-.93],1.222],
   [5,[-2.116,5.067,-1.249],1.506],[5,[-1.094,5.541,3.192],1.352],[5,[2.594,6.183,.308],1.419],
   [6,[-2.791,7.68,1.642],1.526],[6,[.99,8.16,-1.223],1.492],[6,[2.094,8.68,2.171],1.394],
   [7,[-1.72,9.862,.042],1.549],[7,[1.112,10.429,.186],1.298],[7,[-1.475,10.401,2.82],1.285]])
 // The open fan of pale twigs facing the gas pipe is visible through
 // two tiers of foliage, from the camera just west of the entrance.
 maple(193.083,350.492,.247,[.11,2.541,.159],
  [[.366,4.145,.48],[.058,6.339,.926],[-.281,8.13,1.852],[-.568,11.225,2.666]],[
   [4,[2.341,3.96,.683],1.311],[4,[-2.477,3.654,1.437],1.378],[4,[.119,4.165,2.93],1.241],
   [5,[-1.97,5.879,-1.677],1.411],[5,[2.088,5.201,-.477],1.49],[5,[1.857,6.397,2.54],1.241],
   [5,[-2.337,7.052,2.135],1.337],[6,[2.427,8.722,.629],1.549],[6,[.258,9.31,-1.791],1.266],
   [6,[-2.221,9.823,1.03],1.446],[6,[-1.934,10.191,3.693],0],[5,[.428,9.143,4.132],0],[6,[1.385,9.751,3.328],0],[6,[.17,10.058,3.526],0],
   [7,[1.29,10.541,2.561],1.494],[7,[-.773,11.105,.328],1.157]],'fan')
 maple(199.889,350.686,.261,[.06,2.81,.156],
  [[.173,4.4,.491],[-.068,6.487,.746],[-.435,8.86,1.18],[-.448,11.273,1.779]],[
   [4,[-2.047,3.775,.305],1.343],[4,[2.084,3.729,.661],1.267],[4,[-.18,4.42,2.317],1.423],
   [5,[1.52,5.698,-1.41],1.362],[5,[-1.746,5.49,-1.358],1.483],[5,[-2.147,6.35,2.511],1.457],
   [5,[1.415,6.704,1.808],1.297],[6,[-1.329,7.51,-.796],1.366],[6,[2.275,8.324,.031],1.539],
   [6,[-1.784,8.486,2.517],1.464],[7,[1.027,9.433,2.375],1.535],[7,[.47,10.211,-.771],1.38],
   [7,[-1.751,10.35,.214],1.318]])
 maple(206.631,350.684,.308,[-.019,3.341,.278],
  [[-.24,4.841,.534],[.084,6.92,1.002],[.561,9.451,1.351],[.782,12.82,2.239]],[
   [4,[-2.815,4.214,1.344],1.467],[4,[.634,4.517,2.514],1.531],[4,[3.339,4.094,-.713],1.418],[4,[3.415,4.787,1.571],1.338],
   [4,[-.694,5.218,-1.581],1.508],[5,[-1.814,6.218,2.303],1.532],[5,[2.374,6.871,2.019],1.476],
   [5,[-2.714,7.483,-.686],1.516],[6,[.667,7.98,-1.417],1.494],[6,[2.589,8.392,1.437],1.328],
   [6,[-1.627,9.542,2.263],1.429],[7,[-1.974,11.009,.532],1.364],[7,[2.13,11.412,1.237],1.466],
   [7,[.242,11.57,-.41],1.462],[7,[-.069,11.194,3.366],1.268]],'gold')
 maple(217.679,350.85,.335,[.236,3.031,.171],
  [[.309,4.788,.382],[.074,7.031,.555],[-.156,9.908,.931],[-.791,12.981,1.641]],[
   [4,[-3.963,4.419,.121],1.467],[4,[-3.912,5.17,2.44],1.398],[4,[-1.833,4.264,2.873],1.581],[4,[1.641,4.423,3.228],1.513],
   [4,[3.892,4.615,.143],1.561],[4,[2.013,5.123,-2.047],1.389],[5,[3.459,6.702,1.493],1.518],
   [5,[-.858,5.696,-1.927],1.454],[5,[-3.147,7.946,2.313],1.339],[6,[1.342,8.176,-1.862],1.46],
   [6,[-2.633,9.775,-.02],1.627],[6,[3.29,9.933,1.152],1.356],[6,[-.467,9.228,3.047],1.356],
   [7,[-2.177,11.671,2.718],1.574],[7,[1.457,12.414,1.322],1.48],[7,[2.623,12.569,2.601],0],
   [7,[.897,11.968,3.119],-1.051]],'gold')
 // Above the two poster boards, looking north up Weymouth.
 maple(168.076,346.147,.289,[-.063,1.971,.08],
  [[.13,3.813,.408],[.503,6.687,.81],[.271,9.836,.462],[.516,13.017,-.139]],[
   [4,[-2.842,3.119,3.066],1.479,[-1.768,2.548,1.802]],[4,[-3.112,4.534,-1.975],1.263],
   [4,[1.929,4.497,-2.699],1.538],[4,[.964,4.973,3.658],1.578],[5,[2.829,6.938,1.795],1.42],
   [5,[-2.824,7.144,1.266],1.369],[5,[-1.424,6.705,-3.082],1.581],[6,[3.009,9.121,-.723],1.528],
   [6,[.79,9.627,2.674],1.443],[6,[-1.567,9.452,-2.229],1.364],[6,[-2.237,9.795,.79],1.538],
   [7,[2.51,11.682,.629],1.512],[7,[-1.479,11.961,2.43],1.421],[7,[-.184,11.352,-2.068],1.619]])
 maple(168.347,334.975,.377,[.05,2.68,.124],
  [[-.28,5.036,.285],[-.86,8.481,.441],[-1.291,12.027,.027],[-1.174,17.047,-.833]],[
   [4,[-2.518,4.746,3.184],1.714],[4,[-1.843,5.019,.181],1.849],[4,[-2.847,5.209,-2.316],1.873],[4,[.436,4.351,-3.578],1.857],[4,[3.368,5.32,2.152],1.786],
   [5,[-4.138,6.521,-.846],1.639],[5,[-.917,7.591,-4.466],1.638],[5,[-.632,7.248,4.855],1.871],
   [5,[3.144,7.724,-3.157],1.927],[6,[3.071,10.544,1.889],1.865],[6,[-4.497,10.071,1.744],1.836],
   [6,[-2.153,11.461,-4.814],1.671],[6,[1.335,11.327,-1.678],1.832],[6,[-.387,11.962,4.491],1.65],
   [7,[-3.469,12.883,.985],1.867],[7,[1.252,14.577,1.738],1.79],[7,[-.794,15.214,-2.851],1.939],
   [7,[-2.916,14.468,-1.81],1.766]],'rust')
 seed=save
}
