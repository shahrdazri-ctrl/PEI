// Street View source: Bus shelter (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=vLAM2C5jtsK1wEbtMaxcXQ&heading=245&pitch=0&fov=100
// West-side stop. Open front with hinged display case and mullioned roof.
{
 let f=group(-56.354,0,-7.493,0,p),metal=0x293535
 for(let x of [-1.556,1.556])for(let z of [0,-1.523]){
  post(f,x,.176,z,.09,.112,0x343433)
  box(f,x,1.35,z,.071,2.476,.079,metal)
  box(f,x,2.586,z,.129,.158,.122,0x38463e)
 }
 box(f,0,.279,-1.518,3.119,.111,.08,metal)
 box(f,0,2.58,-.757,3.378,.169,1.777,metal)
 for(let s of [-1,1]){
  box(f,0,2.901,-.751+s*.443,3.511,.088,1.036,0xcdc7b4,'tin').rotation.x=s*.492
  for(let x of [-1.707,0,1.707])box(f,x,2.951,-.752+s*.456,.066,.084,1.074,metal).rotation.x=s*.492
 }
 beam(f,[-1.751,3.183,-.751],[1.749,3.183,-.751],.06,metal)
 for(let x of [-.519,.519])post(f,x,1.438,-1.522,.029,2.412,metal)
 for(let y of [1.29,1.35])box(f,0,y,-1.51,3.121,.024,.045,0x9ca395)
 let board=group(-1.552,0,-.748,pi*.5,f)
 box(board,0,1.441,0,1.399,2.09,.143,0x23322f)
 sign(board,0,1.442,.079,1.279,1.956,'#19503e',(g,t)=>{
  g.fillStyle='#e6d39c';g.beginPath();g.arc(.665,.907,.531,0,tau);g.fill()
  g.fillStyle='#235c38';g.beginPath();g.ellipse(.677,.851,.385,.249,-.86,0,tau);g.fill()
  t('PEI',.643,1.717,.17,.716)
 })
 for(let x of [-.581,.598])box(f,x,.327,-1.235,.114,.489,.213,metal)
 for(let z of [-1.466,-1.303,-1.131])box(f,0,.612,z,1.649,.103,.134,0x735b3e)
 apronLot(p,-58.54,-54.356,-9.857,-6.159,0xd1c7b7,'cement',.033)
}
