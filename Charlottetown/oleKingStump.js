// Street View source: Tree stump behind the wagon (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=f-4HlPb45lC4fOjxPJuT0g&heading=96&pitch=-6&fov=98.39
// A short stump and an ivy-covered trunk appear between the two paths
// when looking into the square from the balcony house.
{
 const p=euston,save=seed
 seed=387911
 const stump=group(122.237,0,198.579,0,p)
 part(stump,new T.CylinderGeometry(.32,.456,.32,11),0,.153,0,1,1,1,0x6e6251,'barkpole')
 post(stump,0,.309,0,.306,.02,0xab8d68)
 post(stump,0,.322,0,.234,.011,0x907656)
 for(let i=0;i<7;i++){
  const q=group(0,0,0,i*tau/7,stump)
  beam(q,[.252,.194,0],[range(.471,.67),-.039,.021],.086,0x685542)
  gardenFringe(q,[.298,.014],[.582,.21],.124,.223,65,[0x577027,0x6b823e,0x747e34],()=>.015)
 }
 for(let [h,path] of [
  [.028,[[107.869,207.291],[113.628,206.183],[118.532,204.959],[123.618,204.097],[128.448,203.041],[131.976,202.177]]],
  [.026,[[107.869,222.922],[113.381,224.361],[119.222,226.262],[125.063,227.599],[131.956,229.49]]]
 ]){
  for(let j=1;j<path.length;j++){
   const [a,b]=path[j-1],[u,t]=path[j]
   pathSlope(p,a,b,u,t,1.571,h,'road',0xb6a79b,2)
   walkStrips.push([axis(p,a,b),axis(p,u,t),1.571])
  }
 }
 onSite(p,125.423,208.151,(x,s)=>tree(x,s,14.447,4.191,0x71872e,29,1.878,.462))
 onSite(p,116.738,209.913,(x,s)=>tree(x,s,5.518,1.739,0x4c6624,19,.714,.105))
 onSite(p,113.676,219.414,(x,s)=>tree(x,s,8.98,2.947,0x577430,18,1.418,.263))
 onSite(p,121.427,216.57,(x,s)=>tree(x,s,8.73,2.698,0x485e2a,20,1.38,.277))
 const leaf=new T.IcosahedronGeometry(1,0)
 for(let i=0;i<136;i++){
  const y=range(.11,5.162),a=range(-.984,3.141),r=.521-y*.048
  part(p,leaf,125.423+r*Math.cos(a),y,208.151-r*Math.sin(a),.104,.166,.123,pick([0x536321,0x62772b,0x758c39,0x4a6325])).rotation.z=range(-.913,.943)
 }
 seed=save
}
