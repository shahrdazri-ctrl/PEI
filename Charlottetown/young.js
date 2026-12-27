// Street View source: Young Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=YolRRJlB5ImdW6OoO2nNEQ&heading=65&pitch=-1&fov=95.23
// Sighted from University to Upper Prince. This narrow street changes from
// a two-curb retail entrance to shared asphalt and a single walk on the south.
const young=group(283.12,0,253.817,-pi*.5)
{
 const p=young,save=seed
 seed=172123
 roadRun(p,7.21,84.14,-4.431,4.652,0xc3bdb6,[false,false],.033)
 roadRun(p,84.118,139.331,-4.278,4.743,0xaaa4a3,[true,false],.035)
 for(let [a,b] of [[9.234,27.556],[36.977,53.541],[62.573,72.31],[84.197,93.864],[114.016,135.157]]){
  box(p,(a+b)/2,.058,-4.435,b-a,.168,.187,0xc7b7a3,'cement')
 }
 for(let [a,b] of [[11.47,18.921],[37.25,51.232],[56.226,64.452],[71.211,79.897],[89.882,120.41],[126.858,135.724]]){
  box(p,(a+b)/2,.064,4.697,b-a,.17,.182,0xbcb0a3,'cement')
 }
 drivewayPath(p,10.871,136.277,4.899,1.296,[[21.04,35.999],[65.337,72.036],[80.759,89.943]],[],.103)
 apronLot(p,18.342,48.99,4.603,9.439,0xdecab5,'washed',.024)
 apronLot(p,8.236,15.86,4.631,6.591,0xbebeab,'cement',.021)
 apronLot(p,28.117,36.843,-12.866,-4.231,0xddd3c7,'washed',.026)
 apronLot(p,54.052,62.911,-12.673,-4.258,0xc8b5a8,'washed',.027)
 apronLot(p,42.109,70.922,-14.149,-7.325,0xe7d5c1,'washed',.021)
 // Small repairs, inspection covers, seams and long runs of crack seal.
 for(let [x,z] of [[17.813,-3.13],[34.238,2.728],[86.482,.106],[125.371,-1.654]])grate(p,x,z)
 for(let [x,z,a,b] of [[56.722,-1.174,1.089,1.146],[74.64,-2.935,2.916,1.946],[109.77,.012,2.536,1.65],[132.416,3.33,1.95,1.412]]){
  patch(p,x,z,a,b,0x918987,'road',.042).rotateZ(.052)
 }
 for(let j=0;j<16;j++){
  let x=11.037+j*7.317, z=range(-3.82,3.826)
  let pts=[[x,z]]
  for(let k=0;k<22;k++)pts.push([x+=range(.113,.619),z+=range(-.171,.169)])
  pavedPath(p,pts,range(.012,.035),pick([0x514b42,0x625c54,0x484947]),'plain',.04)
 }
 cornerStop(p,11.09,-4.972,pi*.5)
 signPost(p,11.12,-4.944,0,'UNIVERSITY','YOUNG')
 cornerStop(p,137.647,4.885,-pi*.619)
 signPost(p,137.647,4.885,0,'UPPER PRINCE','YOUNG')
 for(let x of [69.441,34.897])permitSign(p,x,x===69.441?-4.819:4.68,pi*.5)
 let posts=[[12.08,7.219,11.928,null],[37.452,4.954,10.636],[75.205,4.491,10.911,true],[99.328,4.971,10.887],[136.143,4.528,10.592]]
 powerRun(p,posts,[5.956,6.568,6.77,9.537],.596)
 powerRun(p,[[11.872,-4.892,11.052],[27.441,-4.821,10.435],[69.618,-4.979,10.434],[90.281,-27.56,9.781]],[7.01,9.794],.748)
 for(let h of [8.421,9.044])serviceLine(p,[11.872,h,-4.892],[12.077,h+.311,7.219],.398,.02)
 for(let [k,dx,z] of [[1,45.465,24.15],[2,61.632,9.078],[2,76.125,11.07],[2,90.166,-7.747],[3,98.829,8.142],[4,132.499,-4.88],[4,136.711,7.851]]){
  let [x,w,h]=posts[k]
  for(let n=0;n<2;n++)serviceLine(p,[x,h-2.128+.189*n,w],[dx,(k===1?3.95:k===4&&z>0?4.859:5.218)+.115*n,z],.433+.12*n,.015,0x353437)
 }
 for(let [u,w,k,c,a] of [[42.737,3.774,3,0x242d36],[50.246,3.741,0,0x343940],[61.527,3.849,0,0x9c9996],[72.297,3.699,2,0x913732],[127.527,-2.979,0,0x293137,-1]]){
  park(p,u,w,(a||1)*pi*.5+.019,c,k).scale.setScalar(k===2?.908:.941)
 }
 // A pair of joint aerial drops with the loose loops hanging from the anchors.
 for(let [x,z,y] of [[99.328,4.971,7.674],[37.452,4.954,7.115],[136.143,4.528,6.838]]){
  for(let r of [.172,.231])part(p,new T.TorusGeometry(r,.019,4,18),x-.212,y-r,z+.022,1,1,1,0x393635).rotation.y=.24
  box(p,x+.198,y+.007,z-.019,.508,.138,.144,0x414346)
 }
 // INCLUDE littleYoung
 // INCLUDE gardenYoung
 // INCLUDE youngFlats
 // INCLUDE upperHouse
 seed=save
}
