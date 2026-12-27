// Street View source: Blue crossover and parking sign (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=f-4HlPb45lC4fOjxPJuT0g&heading=96&pitch=-6&fov=98.39
// The two-hour parking signs sit on poles in the verge. A separate service
// line runs to each house from the pole opposite the narrow side gap.
{
 const p=euston,save=seed
 seed=387848
 const x=117.211,z=196.715
 powerRun(p,[[93.794,196.792,10.981,null],[x,z,10.927,false,false]],[6.548,6.746,8.129,10.163],.381,-1)
 box(p,x,6.774,z-.321,.076,.068,.973,0x5a5146)
 beam(p,[x,9.885,z],[117.172,.04,198.201],.013,0x89847b)
 beam(p,[117.173,.191,198.183],[117.181,1.922,197.912],.036,0xe9ac3e)
 const permit=group(117.168,1.916,196.574,pi-.267,p)
 box(permit,0,0,0,.294,.476,.032,0x747771)
 sign(permit,0,0,.021,.279,.462,'#f4f3ed',(g,t)=>{
  t('P',.138,.135,.143,.181,'#1d2323')
  g.strokeStyle='#16583c';g.lineWidth=.018;g.beginPath();g.arc(.139,.131,.101,0,tau);g.stroke()
  t('2 hr.',.139,.284,.074,.236,'#202521')
  t('←   →',.139,.403,.086,.243,'#202521')
 })
 const zinc=0x767875
 for(let [a,b,top,depth] of [[116.599,183.209,5.771,.151],[117.894,180.349,6.548,.169]]){
  const q=group(a,0,b,0,p)
  post(q,0,top*.482,0,.024,top*.943,zinc)
  post(q,0,1.936,.071,.116,.163,zinc).rotation.x=pi*.5
  post(q,0,1.936,.171,.079,.044,0xa2a8a2).rotation.x=pi*.5
  box(q,0,1.661,.011,.176,.296,.156,0x7c7d75)
  for(let s of [-1,1]){
   beam(q,[0,top-.403,0],[s*depth,top,.123],.012,0x373a39)
   post(q,s*depth,top,.12,.031,.079,0x2a292f)
   serviceLine(p,[x,6.738+s*.093,z-.251],[a+s*depth,top,b+.132],.385,.011)
  }
 }
 // The climbing vine only reaches the upper service on the taller wall.
 const leaves=new T.IcosahedronGeometry(1,0)
 for(let k=0;k<139;k++){
  const h=range(1.431,6.227),w=.182+.153*Math.cos(h*2.97)
  const u=117.941+range(-w,w),b=180.4+range(-.087,.129)
  part(p,leaves,u,h,b,.078,.126,.064,pick([0x48572a,0x658235,0x5c7935,0x7d8e3b])).rotation.z=range(-.78,.842)
  if(k%4===0)beam(p,[117.893,h-.211,180.344],[u,h,b],.01,0x545a2d)
 }
 // Cars on both sides face toward Weymouth on this one-way stretch.
 park(p,112.412,189.496,pi*.5+.011,0x6e777e,0)
 park(p,117.747,189.492,pi*.5-.021,0x43282e,1)
 park(p,123.947,189.462,pi*.5+.006,0x203d75,7)
 park(p,113.615,196.771,pi*.5-.017,0x42454e,3)
 park(p,123.869,196.485,pi*.5+.023,0x1b2d4a,1)
 park(p,129.613,196.242,pi*.5-.034,0xbb3536,0)
 seed=save
}
