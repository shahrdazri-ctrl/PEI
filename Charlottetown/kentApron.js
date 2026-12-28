// Street View source: Kent garage approach (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=yG2VggjknyelhDYKe-gRaw&heading=323&pitch=4&fov=52.99
// A narrow mouth opens to the west before the garage. Follow the toe
// of the grass on the lawn side. The east boundary behind 295 is approximate.
{
 const p=euston,save=seed
 seed=295212
 const cuts=[[279.93,283.54,230.3],[279.651,283.637,226.35],[278.07,283.912,224.173],[272.37,284.022,223.253],[272.5,284.102,220.804],[272.811,288.548,218.232],[272.872,291.3,216.91],[272.984,294.427,215.13],[273.02,294.501,212.114]]
 for(let i=1;i<cuts.length;i++){
  const [a,b,z]=cuts[i-1],[c,d,t]=cuts[i],n=Math.ceil((z-t)/.559)
  function pt(j,k){
   const x=a+(c-a)*j/n,u=b+(d-b)*j/n
   return [x+(u-x)*k/26,.048,z+(t-z)*j/n]
  }
  for(let j=0;j<n;j++)for(let k=0;k<26;k++)face(p,[pt(j,k),pt(j,k+1),pt(j+1,k+1),pt(j+1,k)],0xc6b6b1,'lot')
 }
 for(let x of [290.02,291.21]){
  post(p,x,.514,216.381,.107,1.039,0xd99526)
  post(p,x,.876,216.381,.112,.041,0xe5d698)
  recordParcel(p,x,216.381,.219,.219,false,2)
 }
 for(let [x,z,h,r] of [[297.82,215.23,1.812,.429],[297.56,206.368,2.923,.723]]){
  onSite(p,x,z,(u,v)=>tree(u,v,h,r,0x697332,13,.473))
  for(let a of [-1,1])post(p,x+a*.316,.728,z,.025,1.444,0x604637)
 }
 walkLot(p,272.973,294.48,212.234,221.18)
 walkLot(p,279.92,283.596,221.18,241.12)
 seed=save
}
