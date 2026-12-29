// Street View source: Red rim above the timber beside the stair (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0-8xuxVgYjHyT2gmc0vwCw&heading=302.15&pitch=-2.04&fov=25.5
// At 288 Grafton the pale rings overlap the red rim. After the
// next step along the street the rim crosses the grey shed alone.
// Keep the timber, vessel and cream face in front of both roofs.
{
 const old=seed
 seed=248338
 const p=group(0,1.2,0,0,euston)
 const datum=terrain.floor('simmonsTub.js')+1.2
 const wood=[0x786148,0x837058,0x796854,0x856c50,0x90775e]
 const end=0x695641,rim=0x817058,iron=0x423d37
 // Above the fence the boards rise slightly to the right. The
 // back edge, support spacing and depth below the lip are inferred.
 const x0=247.969,z0=338.048,w=1.588
 const a=Math.atan2(.088,w)
 const q=group(x0,0,z0,a,p)
 const line=x=>1.381+x*.0257
 const foot=(x,z)=>terrain.at(...axis(q,x,z))-datum-.047
 function upright(x,z,top,width){
  const low=foot(x,z)
  box(q,x,(low+top)/2,z,width,top-low,width,0x60503e,'wood')
  box(q,x,low+.078,z,width+.003,.155,width+.003,0x544830,'wood')
 }
 function screw(x,y,z,side){
  post(q,x,y,z,.008,.006,iron).rotation.x=pi/2
  post(q,x,y,z+.003*side,.005,.004,0x8f8b79).rotation.x=pi/2
 }
 for(const x of [.047,.301,w-.061])for(const z of [-.052,-.635])
  upright(x,z,.882,.092)
 const depth=.69,base=.866
 box(q,w/2,base-.023,-depth/2,w+.025,.046,depth,0x655140,'wood')
 box(q,w/2,.798,-.63,w+.012,.092,.079,0x634f3b,'wood')
 box(q,.614,.798,-.09,2.052,.092,.079,0x634f3b,'wood')
 for(const z of [-depth+.017,-.017]){
  const side=z<-.2?-1:1
  const b=group(0,line(0),z,0,q)
  b.rotation.z=Math.atan(.0257)
  for(let i=0;i<4;i++){
   const y=-.069-.136*i
   box(b,w/2,y,0,w,.133,.034,pick(wood),'wood')
   box(b,w/2,y+.064,.017*side,w,.005,.004,rim,'wood')
   box(b,w/2,y-.066,.016*side,w,.004,.003,0x43362b)
  }
  for(const x of [.074,.293,w-.069]){
   box(q,x,line(x)-.272,z+.017*side,.123,.544,.045,pick(wood),'wood')
   for(const y of [.041,.114,.205,.364,.505])screw(x,line(x)-y,z+.042*side,side)
  }
 }
 {
  const x=w-.013
  for(let i=0;i<4;i++)box(q,x,line(x)-.069-.136*i,-depth/2,.032,.132,depth-.069,pick(wood),'wood')
  box(q,x,line(x)-.019,-depth/2,.046,.038,depth,rim,'wood')
 }
 // Fit both side tangents at three different heights. A thick
 // upper rim narrows to the neck before flaring out at the shoulder.
 const v=group(248.204,0,337.711,0,p)
 const red=0x853427,lip=0x924637,dark=0x51221e
 const turned=(points,tint)=>{
  const g=new T.LatheGeometry(points.map(a=>new T.Vector2(...a)),36)
  part(v,g,0,0,0,1,1,1,tint)
 }
 turned([[0,.866],[.23,.866],[.243,.879],[.256,.959],[.272,1.112],
  [.296,1.33],[.298,1.496],[.296,1.546],[.285,1.579],[.247,1.625],
  [.218,1.663],[.202,1.697],[.201,1.744]],red)
 turned([[.201,1.708],[.211,1.726],[.246,1.746],[.254,1.762]],dark)
 turned([[.254,1.762],[.259,1.777],[.256,1.794],[.246,1.804],
  [.217,1.806],[.213,1.795],[.212,1.778]],lip)
 turned([[.213,1.785],[.202,1.75],[0,1.744]],0x592820)
 const fine=new T.CylinderGeometry(1,1,1,32)
 part(v,fine,0,1.771,0,.212,.05,.212,0x64291f)
 // One raised, raked end and a much shorter dark projection.
 const cap=group(-.112,1.805,-.062,-.053,v)
 cap.rotation.z=.427
 box(cap,0,.024,0,.131,.175,.089,0x65261d)
 box(cap,0,.106,0,.141,.021,.101,0x873826)
 box(cap,-.049,.067,.045,.026,.052,.005,0x62231a)
 part(v,fine,.097,1.808,-.06,.083,.036,.083,0x372b29)
 part(v,fine,.097,1.83,-.06,.065,.019,.065,0x4b3934)
 recordParcel(q,w/2,-depth/2,w+.054,depth+.044,false,2)
 // Short blue section under the warm white rectangle. The angle
 // beside the shed resolves the little arch above its upper edge.
 const b=group(247.782,0,337.865,.079,p)
 const blue=0x1c3462,shade=0x1c2b48
 const cheek=0xc0bba5
 box(q,-.213,.84,-.211,.428,.052,.397,rim,'wood')
 box(q,-.383,.786,-.211,.042,.103,.405,end,'wood')
 upright(-.383,-.315,.813,.062)
 box(b,0,1.052,0,.258,.372,.254,blue)
 box(b,.001,1.215,0,.273,.055,.257,shade)
 box(b,0,1.332,0,.256,.181,.265,cheek)
 box(b,0,1.433,0,.249,.024,.255,0xb7b6ac)
 box(b,0,1.255,.132,.228,.018,.012,0x99978e)
 for(const k of [-1,1]){
  box(b,k*.123,1.337,.13,.013,.169,.014,0xa9a899)
  box(b,k*.109,1.086,.129,.016,.232,.007,0x203154)
 }
 function arc(i){
  const t=pi*i/18
  return [Math.cos(t)*.129,1.415+Math.sin(t)*.124,-.073-.039*Math.sin(t)]
 }
 for(let i=0;i<18;i++){
  beam(b,arc(i),arc(i+1),.013,i<14?0x717575:0xbfbcb1)
  face(b,[arc(i),arc(i+1),[0,1.398,-.073]],0x575e63)
 }
 for(const [x,y,d,c] of [[.004,1.193,.023,0x9cabad],[.047,1.128,.014,0x798fad],
  [.105,.938,.028,0xb39649]])post(b,x,y,.13,d,.008,c).rotation.x=pi/2
 recordParcel(b,0,0,.28,.289,false,2)
 // Beyond the end stile the fence leaves a sliver of a white panel
 // and a low coral-coloured end crossed by the swing legs. Only
 // the view between the trees shows their full width.
 const rail=group(249.55,0,338.012,0,p)
 box(rail,.144,.884,-.17,.312,.058,.368,rim,'wood')
 box(rail,.13,.968,-.147,.263,.117,.281,0x80725c,'wood')
 box(rail,.13,1.18,-.147,.253,.268,.274,0xe1e1d7)
 for(const x of [.026,.234])box(rail,x,1.18,-.005,.01,.24,.014,0xc4bdb2)
 box(rail,.13,1.308,-.15,.268,.021,.285,0xaca9a0)
 box(rail,.128,1.04,-.151,.278,.033,.301,0x726653)
 box(rail,.638,.881,-.073,.774,.063,.168,0xa18a64,'wood')
 box(rail,.88,.817,-.071,.251,.073,.134,0x4b4238)
 for(const x of [w+.079,w+.864])upright(x,.0554*x-.124,.88,.068)
 box(rail,.46,.962,-.045,.329,.134,.204,0xc96858)
 part(rail,fine,.317,.92,-.024,.093,.238,.093,0xb85448).rotation.x=pi/2
 part(rail,fine,.624,.945,-.046,.064,.215,.064,0xbe7968).rotation.x=pi/2
 recordParcel(rail,.517,-.075,1.024,.209,false,2)
 seed=old
}
