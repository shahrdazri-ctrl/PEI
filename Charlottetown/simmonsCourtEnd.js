// Street View source: Shaded window beyond the stair (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=318.37&pitch=5.67&fov=25.5
// Sight through the leaves from farther east to find the end of
// the meeting rail. The rest of the short return is hidden from
// that position. Use the nearer edge rather than the far facade.
{
 const p=group(0,1.2,301.086,0,euston)
 const a=235.49,b=237.973,x=235.946,r=236.902
 const tint=0xbda089,cap=0xd9d5c7
 const wall=(l,r,y,w)=>box(p,(l+r)/2,(y+w)/2,-.153,r-l,w-y,.306,tint,'cement')
 wall(a,x,2.313,10.324)
 wall(r,b,2.313,10.324)
 wall(x,r,2.313,4.026)
 wall(x,r,5.448,7.441)
 wall(x,r,8.831,10.324)
 courtSash(p,x,r,7.441,8.831,8.152,1,'west')
 courtSash(p,x,r,4.026,5.448,4.754,1,'end')
 box(p,237.694,6.511,.016,.092,7.516,.083,0xbc9a80,'cement')
 box(p,237.757,6.879,.047,.011,6.867,.055,0x9f806b)
 box(p,(a+b)/2,10.386,-.144,b-a+.056,.124,.364,cap)
 box(p,(a+b)/2,3.394,.023,b-a,.121,.062,0xac9078,'cement')
 recordParcel(p,(a+b)/2,-.158,b-a,.316)
 // The short return looks east along the terrace past the two
 // windows. Cap the exposed side and take the lower roof back under
 // the coping. The edges behind the gable are an estimate.
 const side=group(b,1.2,301.082,pi/2,euston),depth=301.082-courtBack(b)
 box(side,depth/2,6.38,-.158,depth,7.87,.316,0xceb49f,'cement')
 box(side,depth/2,10.36,-.15,depth+.011,.1,.372,cap)
 box(side,depth/2,10.412,-.164,depth+.064,.047,.401,0xe3dbc9)
 box(side,depth/2,3.415,.009,depth,.148,.077,0xaf9782,'cement')
 recordParcel(side,depth/2,-.161,depth,.322)
 box(p,236.694,10.293,-3.33,2.508,.136,6.299,0x8a8275,'roof')
 // Continue the brick to the back slope of the existing gable.
 const q=group(a,1.2,310.189,pi/2,euston),length=15.46
 box(q,length/2,2.856,-.154,length,2.624,.308,0xa99887,'cement')
 simmonsWall(q,0,length,4.168,12.453,[])
 simmonsBand(q,0,length,10.289,.268,.146)
 for(const back of [-.019,-.224])
  face(q,[[0,12.448,back],[7.613,12.448,back],[7.613,12.539,back],[0,14.627,back]],simmonsBrick,'faceBrick')
 const theta=Math.atan2(2.074,7.614)
 box(q,3.813,13.578,-2.931,7.945,.173,5.898,0x736e65,'roof').rotation.z=-theta
 box(q,3.796,13.71,-.156,7.895,.117,.342,0x948f82,'cement').rotation.z=-theta
 box(q,11.553,12.49,-3.142,7.973,.193,6.35,0xaea291,'cement')
 box(q,11.553,12.594,-.149,7.973,.071,.399,cap)
 recordParcel(q,length/2,-.151,length,.308)
}
