// Street View source: Sports marquee (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xumbLxtDw9Oy-kj-hCcpiA&heading=251&pitch=0&fov=86.08
// Street View of the long face shows three fabric peaks and arched vinyl windows.
{
 let peaks=group(23.62,0,-9.257,0,p),cloth=0xf8f4ed
 const half=2.631
 for(let k=-1;k<=1;k++){
  let hut=group(k*5.262,0,0,0,peaks),rise=k<0?1.674:2.217
  box(hut,0,1.562,-half,5.26,3.081,5.265,cloth)
  for(let j=0;j<4;j++){
   let faceSide=group(0,0,-half,j*pi*.5,hut)
   let pos=(x,t)=>[x*(1-t),3.119+rise*(.57*t**1.17+.43*t**4.76)-.071*Math.sin(pi*t)*Math.cos(x*6.1),half*(1-t)]
   for(let a=0;a<12;a++)for(let b=0;b<9;b++){
    let x=half*(a/6-1),v=half*((a+1)/6-1)
    let corners=[pos(x,b/9),pos(v,b/9),pos(v,(b+1)/9),pos(x,(b+1)/9)]
    if(b===8)corners.pop()
    face(faceSide,corners,a%3===1?0xf6f5ef:cloth)
   }
   if(j===1&&k!==1||j===3&&k!==-1)continue
   post(faceSide,-half+.032,1.612,half+.019,.045,3.185,0xd1d2cf)
   box(faceSide,0,3.043,half+.033,5.276,.213,.099,0xecece7)
   for(let side of k<0&&j===0?[0]:[-1,1]){
    let u=side*1.097,glass=0x374052
    box(faceSide,u,1.264,half+.026,1.223,1.402,.044,glass,'glass')
    let points=[[u,1.932,half+.044]]
    for(let q=0;q<=12;q++)points.push([u+Math.cos(pi*q/12)*.611,1.932+Math.sin(pi*q/12)*.593,half+.045])
    face(faceSide,points,0x2f3642,'glass')
    box(faceSide,u,.985,half+.057,1.209,.819,.013,0x682d2d,'glass')
    for(let y of [1.265,1.91])box(faceSide,u,y,half+.082,1.218,.026,.013,cloth)
    box(faceSide,u,1.512,half+.079,.033,1.971,.02,cloth)
    for(let a of [-1,1])beam(faceSide,[u,1.931,half+.086],[u+a*.408,2.364,half+.086],.018,cloth)
   }
   for(let x of [-1.983,2.028])beam(faceSide,[x,2.911,half+.068],[x+.283,.083,half+.382],.011,0xbebbb8)
  }
  shade(hut,0,-half,8.151,8.215)
 }
}
