// Street View source: Floodlight between two wedge heads (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=LhTdKsz9AGWNl_nSLQpOHQ&heading=316.81&pitch=25.07&fov=25.5
// The rectangular light sits between two independent brick heads.
// Its pale upper pin is close to the wall. The top of the glass
// projects farther than the bottom in both oblique views.
{
 const p=vocationalEastPlane(),x=266.216
 const iron=0x3b3c40,edge=0x252829
 box(p,x,10.683,.024,.215,.23,.05,0x474749)
 for(const d of [-1,1]){
  box(p,x+d*.135,10.674,.059,.036,.133,.134,iron)
  post(p,x+d*.141,10.674,.096,.026,.065,0x777069).rotation.z=pi/2
 }
 const q=group(x,10.651,.087,0,p)
 q.rotation.x=.397
 // Taper the back of the housing to clear the masonry.
 const base=new T.BoxGeometry(1,1,1)
 const a=base.attributes.position
 for(let i=0;i<a.count;i++)if(a.getZ(i)<0){
  a.setX(i,a.getX(i)*.84)
  a.setY(i,a.getY(i)*.66)
 }
 base.computeVertexNormals()
 part(q,base,0,0,-.019,.354,.239,.119,iron)
 box(q,0,0,.044,.353,.227,.023,edge)
 box(q,0,0,.056,.31,.198,.024,0x606566)
 box(q,0,0,.068,.289,.174,.009,0xcfd7d3,'lamp')
 for(const d of [-1,1]){
  box(q,.157*d,0,.063,.018,.216,.026,iron)
  box(q,0,.103*d,.065,.314,.019,.029,edge)
  for(const y of [-.1,.1])post(q,.157*d,y,.08,.0048,.008,0x949396).rotation.x=pi/2
 }
 box(q,0,-.114,.037,.354,.015,.073,0x2b2d31)
 post(p,266.207,10.811,.069,.019,.067,0x898880)
 post(p,266.207,10.838,.069,.024,.031,0xe8e7d4)
 luminaire(q,0,0,.096,false)
 // Short cream fitting beside the projecting pier. Its shadow is
 // wider than the base in the west views. The use is uncertain.
 const mount=group(271.252,6.081,0,0,p)
 post(mount,0,0,.023,.069,.051,0x74644d).rotation.x=pi/2
 const hood=group(0,0,.08,0,mount)
 hood.rotation.x=-.176
 const ring=(h,a,b,y,c)=>part(hood,new T.CylinderGeometry(a,b,h,20),0,y,0,1,1,1,c)
 ring(.123,.063,.079,0,0xcca975)
 ring(.023,.059,.065,.069,0xdecaa7)
 ring(.019,.079,.08,-.071,0xb29765)
 ring(.004,.061,.062,-.082,0x514337)
 ring(.018,.019,.019,-.088,0x7c6b50)
}
