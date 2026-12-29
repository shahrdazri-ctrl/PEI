// Street View source: Bright doorway above the lower lawn (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=313.03&pitch=3.43&fov=25.5
// Mitre the two roof planes at the change in wall direction. The
// seam runs from the pipe to the ridge on the half-angle, so both
// roof edges meet for the entire length of the slope.
function simmonsRoof(p,left,right,west){
 const geo=new T.BoxGeometry(1,1,1,Math.ceil(right-left),1,9)
 const a=geo.attributes.position,half=Math.tan(Math.atan(.098)*.5)
 for(let i=0;i<a.count;i++){
  const t=a.getX(i)+.5,z=-7.536+7.639*(a.getZ(i)+.5)
  const x=left+(right-left)*t+z*half*(west?t:t-1)
  a.setXYZ(i,x,12.633+(.078-z)*2.074/7.614+.174*(a.getY(i)-.5),z)
 }
 geo.computeVertexNormals()
 part(p,geo,0,0,0,1,1,1,west?0x767169:0x77736b,'roof')
}
// Upper doors in the return wall of the performance hall. Measurements
// refer to the brick. The two ends of the landing are well in front of
// that plane. The sunlit faces wash out in several of the Grafton views.
{
 const p=group(0,1.2,317.713,0,euston)
 const a=229.821,b=235.49,left=231.883,right=233.355
 const x=(a+b)*.5,w=b-a,c=(left+right)*.5,lo=4.446,hi=6.526
 const painted=0xedece5,grey=0x999996,edge=0xbab9b1
 // Thicker base below the brick, with a projecting course wrapping
 // around the building below the threshold.
 box(p,x,2.769,-.159,w,2.748,.318,0xa99984,'cement')
 simmonsWall(p,a,b,4.143,lo,[])
 simmonsBand(p,a,b,4.256,.356,.173)
 simmonsWall(p,a,left,lo,hi,[])
 simmonsWall(p,right,b,lo,hi,[])
 simmonsWall(p,a,b,hi,12.483,[])
 simmonsBand(p,a,b,10.289,.267,.138)
 recordParcel(p,x,-.149,w,.328)
 // Deep grey edge below the brick voussoirs. A light stone key stands
 // slightly proud of their centre line.
 const pt=(i,f)=>[232.607+i*(.779+.128*f),hi+.371*f,.021]
 box(p,232.607,hi+.186,.005,1.561,.37,.015,0xae8870,'cement')
 for(let i=-11;i<=11;i++){
  const l=(i-.438)/11.5,r=(i+.438)/11.5
  face(p,[pt(l,0),pt(r,0),pt(r,1),pt(l,1)],i%2?0x99533f:0x9e5c48)
 }
 face(p,[[232.521,6.526,.067],[232.693,6.526,.067],[232.724,6.961,.067],[232.49,6.961,.067]],simmonsStone,'cement')
 box(p,232.607,6.733,.038,.18,.416,.057,simmonsStone,'cement')
 box(p,232.607,6.516,.006,1.476,.027,.093,0x51473c)
 // Bright doors under the twin fittings. The division of the two
 // leaves and the depth of the frame are estimates.
 box(p,c,(hi+lo)*.5,-.117,right-left,hi-lo,.074,0x47433c)
 box(p,c,lo-.019,.056,right-left+.049,.048,.226,edge)
 for(const s of [-1,1]){
  box(p,c+s*.705,(hi+lo)*.5,-.024,.062,hi-lo,.127,painted)
  box(p,c+s*.337,(hi+lo)*.5-.022,-.035,.667,hi-lo-.071,.071,s<0?painted:0xe6e5df)
  box(p,c+s*.668,4.765,.019,.069,.074,.024,0xa3917c)
  box(p,c+s*.67,4.764,.036,.032,.056,.015,0x745a47)
 }
 box(p,c,hi-.038,-.022,1.431,.068,.122,painted)
 for(const u of [231.806,233.393]){
  box(p,u,4.757,.023,.061,.079,.057,0x825644)
  box(p,u,4.776,.057,.048,.017,.029,0x624431)
 }
 for(const [u,y,w] of [[232.205,7.279,.309],[232.873,7.298,.159]]){
  box(p,u,y,.041,w*.91,.134,.11,0x655041)
  box(p,u,y+.052,.096,w,.051,.201,0x8f7f6a)
  box(p,u,y-.017,.121,w-.041,.072,.078,0xe3d7c2,'lamp')
  box(p,u,y-.058,.114,w-.008,.019,.126,0x453425)
  luminaire(p,u,y-.017,.173)
 }
 // Thin copper return visible through both stone bands. The upper
 // stretch runs horizontally along the underside of the eave.
 const copper=0x8f5035
 beam(p,[229.794,4.184,.138],[229.838,12.403,.099],.029,copper)
 for(let y of [4.443,6.665,8.872,10.117,10.474,12.266]){
  const h=(y-4.184)/8.219
  post(p,229.794+.044*h,y,.138-.039*h,.037,.051,0x73462f)
  box(p,229.794+.044*h,y,.056,.058,.042,.133,0x73462f)
 }
 beam(p,[229.838,12.403,.099],[229.888,12.439,.104],.035,copper)
 beam(p,[229.886,12.439,.104],[230.644,12.409,.11],.024,0x755445)
 // Roof over the high door. Follow the fall from the two dark patches
 // on the shingles to the short upstand and the white fascia.
 const slope=Math.atan2(2.074,7.614)
 const roofY=z=>12.633+(.078-z)*Math.tan(slope)
 const roofPanel=(l,r,u,v,depth,height,tint,mat)=>{
  const z=(u+v)*.5
  box(p,(l+r)*.5,roofY(z)+height,z,r-l,depth,(v-u)/Math.cos(slope),tint,mat).rotation.x=slope
 }
 simmonsRoof(p,a,b,false)
 for(const [u,z] of [[231.285,-7.013],[232.629,-6.847]]){
  roofPanel(u-.218,u+.218,z-.158,z+.167,.026,.008,0x635d53,'roof')
 }
 box(p,x,12.52,-.091,w+.038,.226,.398,0xd5d3c9)
 box(p,x,12.615,.104,w+.049,.069,.075,painted)
 box(p,x,12.417,.064,w+.017,.035,.136,0xbebbb0)
 box(p,235.363,15.013,-7.501,.313,.728,.242,0xa6a496,'cement')
 roofPanel(235.169,235.511,-7.433,-.075,.129,.059,0x8b8b80,'cement')
 const q=group(b,0,0,pi/2,p)
 simmonsWall(q,.255,7.524,4.164,12.452,[])
 simmonsBand(q,.018,7.528,10.289,.268,.146)
 box(q,3.835,2.815,-.15,7.39,2.711,.293,0xaa9988,'cement')
 for(const z of [-.019,-.224])
  face(q,[[.215,12.448,z],[7.524,12.448,z],[7.524,14.628,z],[.215,12.551,z]],simmonsBrick,'faceBrick')
 recordParcel(q,3.791,-.155,7.529,.312)
}
