// Street View source: Upright work sign on Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=5HI3u9C_Cxo72sMcYzZ4OA&heading=310.5&pitch=-9.5&fov=49.97
// In the view from the store the panel lies down in the crossing.
// Use the later, upright arrangement with two sleepers, bucket and cone.
{
 const stand=group(314.708,.04,118.686,.025,p)
 for(let f of [-1,1]){
  box(stand,.241*f,.046,0,.091,.093,.722,0x976f4b,'wood')
  box(stand,.24*f,.089,.271,.095,.011,.071,0x765133)
 }
 box(stand,0,.133,0,.63,.072,.126,0xb78d67,'wood')
 for(let f of [-1,1])post(stand,.248*f,.175,.001,.012,.011,0x524739)
 const panel=group(0,.549,0,0,stand)
 panel.rotation.x=-.094
 box(panel,0,0,0,.732,.732,.036,0xaa9274,'wood').rotation.z=pi/4
 box(panel,0,0,.019,.708,.708,.007,0xe5a665).rotation.z=pi/4
 sign(panel,0,0,.025,1.014,1.014,'rgba(0,0,0,0)',g=>{
  const poly=(arr,c)=>{
   g.fillStyle=c;g.beginPath()
   for(let [x,y] of arr)g.lineTo(x,y)
   g.closePath();g.fill()
  }
  const ink='#403730'
  poly([[.507,0],[1.014,.507],[.507,1.014],[0,.507]],'#f49b50')
  poly([[.507,.014],[1,.507],[.507,1],[.014,.507]],'#96513b')
  poly([[.507,.026],[.988,.507],[.507,.988],[.026,.507]],'#ebb77b')
  g.fillStyle=ink;g.beginPath();g.arc(.465,.285,.048,0,tau);g.fill()
  poly([[.421,.326],[.459,.359],[.443,.486],[.516,.556],[.512,.727],[.463,.728],[.452,.583],[.385,.528],[.341,.723],[.292,.721],[.312,.515],[.33,.441],[.295,.419],[.281,.512],[.249,.511],[.258,.381],[.355,.347]],ink)
  poly([[.421,.367],[.48,.466],[.526,.47],[.527,.503],[.458,.495],[.393,.431]],ink)
  poly([[.253,.365],[.681,.689],[.667,.701],[.245,.384]],ink)
  poly([[.58,.714],[.638,.651],[.671,.58],[.712,.574],[.759,.541],[.836,.661],[.78,.72]],ink)
  // A pale, scuffed crease runs down the middle of the panel.
  poly([[.501,.062],[.514,.076],[.534,.932],[.518,.941]],'#e29555')
  for(let k=0;k<336;k++){
   let x=range(.1,.9),y=range(.087,.913)
   if(Math.abs(x-.5)+Math.abs(y-.5)>.45)continue
   g.fillStyle=pick(['#dca06f','#b7835d','#f1bf88'])
   g.fillRect(x,y,.002,.007)
  }
 })
 for(let y of [-.338,.338])post(panel,0,y,.027,.012,.008,0x916e50).rotation.x=pi/2
 recordParcel(stand,0,0,.697,.761,false,1)
 const cone=group(314.259,.039,118.501,.12,p)
 const band=(q,y,h,a,b,c)=>part(q,new T.CylinderGeometry(b,a,h,20),0,y+h*.5,0,1,1,1,c)
 box(cone,0,.017,0,.386,.034,.386,0xcc512e)
 const orange=0xde4b27
 band(cone,.03,.407,.169,.079,orange)
 band(cone,.436,.093,.079,.061,0xe4dccc)
 band(cone,.528,.084,.061,.042,orange)
 band(cone,.612,.002,.032,.031,0x6a3124)
 recordParcel(cone,0,0,.392,.392,false,1)
 const bucket=group(314.08,.042,118.145,.111,p)
 band(bucket,0,.349,.137,.159,0xe1dbcb)
 for(let y of [.297,.32,.346])band(bucket,y,.014,.166,.166,0xd7cdb9)
 band(bucket,.359,.002,.151,.151,0xa08b6e)
 for(let s of [-1,1])post(bucket,0,.228,s*.151,.012,.024,0x756c62).rotation.x=pi*.5
 const hoop=new T.TorusGeometry(.155,.004,5,18,pi)
 part(bucket,hoop,0,.239,0,1,1,1,0x777574).rotation.set(2.324,pi/2,0,'YXZ')
 for(let y of [.117,.153,.193])box(bucket,-.004,y,-.151,.092,.022,.007,0x8b8278)
}
