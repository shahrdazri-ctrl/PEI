// Street View source: Blue oval behind the basement glass (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=LhTdKsz9AGWNl_nSLQpOHQ&heading=324.48&pitch=-2.08&fov=25.5
// Last group before the slight step in the wall. The bottom left
// pair is almost closed. Across the third light the shade stops much
// higher. The blue oval lies behind the centre pane in the west views.
{
 const a=266.245,b=271.548
 const lower=[266.878,267.538,268.149,269.438,270.056,270.735]
 const middle=[266.609,267.32,268.022,269.493,270.209,270.926]
 const upper=[[266.63,267.65],[268.06,269.47],[269.87,270.9]]
 const setting={p:vocationalEastPlane(),foot:.426,head:2.45,midFoot:3.96,midHead:6.638,highFoot:8.091,highHead:10.783}
 const p=vocationalFront(a,b,lower,middle,upper,a-.018,setting)
 vocationalCourse(p,[265.816,266.747,268.1,269.48,270.87,b],[a,267.315,268.743,270.214,b])
 vocationalCoping(p,a,b,[268.18,270.798])
 vocationalPlinthPatch(p,.344,267.286,267.355,.049)
 vocationalPlinthPatch(p,.336,269.107,269.14,.062)
 vocationalSash(p,lower,setting.foot,setting.head,1.109,[.602,.613,1.48,.728,.74],
  {cellar:true,depth:.019,width:.117,blind:0xaebec4,colours:[,,0xcbd5d3,0xc2c8c2,0xc0c8c4],sill:.053})
 vocationalSash(p,middle,setting.midFoot,setting.midHead,5.045,[4.492,4.486,4.639,4.641,4.647],
  {width:.158,depth:.108,blind:0xb6c7c1,colours:[,,0xd8d9c5,0xbabfae,0xc5c7b6],obscured:[0,1,3,4]})
 vocationalHead(p,middle[0],middle.at(-1),setting.midHead)
 for(const u of [268.028,269.451])vocationalJoint(p,u,3.842,.108,.059)
 for(const [i,edges] of upper.entries()){
  const [u,v]=edges
  // The third blind drops to the steel channel over the cooler.
  vocationalSash(p,edges,setting.highFoot,setting.highHead,9.124,[[9.839,8.19,8.555][i]],
   {top:true,depth:.153,blind:[0xe3e7de,0xd5e0cc,0x9aa4ae][i]})
  vocationalHead(p,u,v,setting.highHead,true)
  vocationalJoint(p,[267.176,268.811,270.111][i],7.976,.105,.021,i===2?.112:-.036)
 }
 vocationalSplit(p,267.14,1.02,8.193,9.124,267.118)
 const oval=new T.SphereGeometry(1,16,11)
 box(p,269.363,.491,-.527,.181,.097,.168,0x5c6263)
 box(p,269.36,.546,-.514,.187,.021,.152,0x808588)
 post(p,269.349,.57,-.484,.021,.038,0x789098)
 part(p,oval,269.348,.639,-.485,.062,.066,.055,new T.Color(0x6595bc).multiplyScalar(1.62))
}
