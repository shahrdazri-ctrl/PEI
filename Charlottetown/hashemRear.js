// Street View source: Back stair by the red hatchback (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=KHkcyXrh7MCkHBucfpLAzg&heading=195.5&pitch=1.5&fov=59.08
// From farther north the second roof resolves into a little
// street-facing gable and a shallower plane over the back stairs.
// The projecting west part of the wall starts one floor up.
const rear=group(0,0,-13.897,pi,q),upperRear=group(0,0,-14.243,pi,q)
{
 const left=-2.51,right=4.471,high=7.681,low=6.43,z=-14.254
 wall(-4.31,4.367,-13.899,-9.172,-.106,.985,0x777874,'cement')
 wall(-4.31,4.367,-13.897,-9.185,.963,5.128)
 wall(-4.311,.593,-14.235,-13.816,3.809,6.346)
 wall(-4.318,2.473,-13.875,-9.212,5.105,6.348)
 wall(.568,4.357,-13.891,-9.206,5.105,5.376)
 box(q,-1.867,3.798,-14.033,4.917,.061,.522,pearl)
 // Fill at an incline up to the shed plane on the west return.
 for(let i=0;i<12;i++){
  const pt=(k,y)=>{
   const x=left+(right-left)*k/12
   return [x,y===1?high-(high-low)*k/12-.085:6.317,.002]
  }
  const point=(k,y)=>{
   let [x,h,z]=pt(k,y)
   if(y===0)h=Math.max(h,5.835+Math.max(0,-x-.804)*1.099)
   if(x<-.803)z=-.053
   return [x,h,z]
  }
  face(upperRear,[point(i,0),point(i+1,0),point(i+1,1),point(i,1)],siding,'side')
 }
 face(upperRear,[[-.806,5.831,0],[-.586,5.552,0],[-.586,6.369,0],[-.806,6.369,0]],siding,'side')
 box(upperRear,-.566,4.734,.046,.08,1.857,.11,pearl)
 box(upperRear,4.268,5.096,.044,.123,2.527,.111,white)
 shopSlope(q,-4.471,2.51,low,high,-9.109,z,2)
 shopGutter(q,-4.398,6.425,-9.233,z+.037,-1)
 // Windowed gable towards the service lane. The upper wall and
 // small rake run slightly ahead of the window beneath them.
 triangle(rear,-2.485,.002,1.947,5.344,2.224,siding,4)
 box(rear,-4.346,2.9,-.029,.15,4.295,.125,snow)
 box(rear,-4.268,2.9,.039,.028,4.331,.032,pearl)
 box(rear,-.713,4.896,.016,.109,1.987,.108,pearl)
 shopSlope(q,2.477,4.721,7.674,5.201,-9.152,-14.219,2)
 shopGutter(q,4.682,5.189,-9.294,-14.185,1)
 // The far rake ends at the joint in the projecting return.
 shopSlope(q,.804,2.488,5.832,7.675,-13.88,-14.243,2)
 box(q,2.499,7.656,-11.693,.13,.045,5.117,0x525351,'roof')
 shopVent(upperRear,-1.176,6.954,.027)
 // Narrow return east of the stair landing under the shallow plane.
 face(q,[[.594,6.2,-14.238],[.594,6.2,-13.88],[.594,7.218,-13.88],[.594,7.218,-14.238]],siding,'side')
 box(q,.678,5.711,-14.051,.159,.2,.358,gutter)
}
