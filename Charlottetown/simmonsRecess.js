// Street View source: Wall cooler through the gap between trunks (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0-8xuxVgYjHyT2gmc0vwCw&heading=273&pitch=1.09&fov=25.5
// West return of the courtyard. The projection of the cooler straddles
// the dark opening in several views. Both objects are on the side wall,
// set a little round the corner from the widest pair of windows.
{
 const p=group(212.714,1.2,0,pi/2,euston),a=-335.055,b=-316.037
 const low=1.399,level=4.146,grey=0x958676,frame=0xd4d5d0
 const base=(l,r,y,k,c=grey)=>box(p,(l+r)*.5,(y+k)*.5,-.176,r-l,k-y,.352,c,'cement')
 let prev=a
 // The play equipment cuts across the far pair. The last sill and
 // its distance from the other two are less certain.
 for(const [l,r] of [[-325.186,-324.273],[-323.342,-322.152],[-321.627,-320.681]]){
  base(prev,l,low,level)
  base(l,r,low,2.547)
  base(l,r,3.87,level)
  simmonsCellar(p,l,r,2.547,3.87,3.156,3.485,3)
  prev=r
 }
 const left=-318.948,right=-317.116,w=right-left,x=(left+right)*.5,y=2.617,h=4.778
 // Tall inset, dark reveal and the two panes behind the white bar.
 base(prev,left,low,level)
 base(left,right,low,y)
 base(right,b,low,level)
 for(const u of [left-.159,right+.158])base(u-.159,u+.159,level,5.121,0x9b8975)
 base(left,right,h,5.121,0xa79583)
 box(p,x,(y+h)*.5,-.303,w,h-y,.053,0x181e21)
 for(let i=0;i<2;i++){
  const u=left+w*(i+.5)/2
  for(const [m,n] of [[y+.059,3.641],[3.67,h-.056]])
   part(p,plane,u,(m+n)*.5,-.231,w/2-.073,n-m,1,0x0e171a,'displayGlass')
 }
 for(const u of [left+.078,x,right-.078])
  box(p,u,(y+h)*.5,-.164,u===x?.079:.146,h-y,.146,frame)
 for(const u of [left+.035,right-.035])
  box(p,u,(y+h)*.5,-.081,.073,h-y,.169,0xdaded8)
 for(const v of [y+.048,3.66,h-.057])box(p,x,v,-.169,w-.123,v===3.66?.047:.108,.084,frame)
 box(p,x,y-.034,-.077,w+.043,.091,.272,0xb6a897,'cement')
 box(p,x,h-.033,-.007,w,.057,.179,0x48362b)
 simmonsBand(p,a,left-.318,4.086,.314,.155)
 simmonsBand(p,right+.316,b,4.086,.314,.155)
 simmonsWall(p,a,left-.312,level,5.121,[])
 simmonsWall(p,right+.312,b,level,5.121,[])
 // Only the edge facing Grafton is visible above the cooler.
 // Carry the sill and meeting rail back to the hidden jamb.
 simmonsWall(p,a,b,5.121,12.481,[[5.51,2.657,[[-321.358,1.35,[1,1],[],true]]]])
 simmonsBand(p,a,b,10.289,.271,.138)
 box(p,(a+b)*.5,12.518,-.086,b-a,.228,.399,0xd3d1c9)
 box(p,(a+b)*.5,12.609,.093,b-a,.051,.071,0xe8e9dc)
 recordParcel(p,(a+b)*.5,-.171,b-a,.35)
 // The outer grille and return are at right angles. The two mounting
 // arms stop just short of the lip round the bottom of the casing.
 const u=-319.881,v=3.855,ivory=0xbdbdb4,deep=0x434747,edge=0xaba99e
 box(p,u,v,.371,.888,.931,.398,ivory)
 for(const k of [-.31,.31]){
  box(p,u+k,3.597,.049,.052,.61,.069,0x615f56)
  box(p,u+k,3.351,.289,.069,.071,.543,0x716f65)
  beam(p,[u+k,3.169,.037],[u+k,3.324,.432],.023,0x6e655b)
  box(p,u+k,3.394,.439,.108,.051,.193,deep)
 }
 for(let z of [3.426,4.296])box(p,u,z,.365,.907,.052,.419,edge)
 box(p,u-.251,3.862,.573,.316,.771,.016,deep)
 box(p,u-.448,3.86,.361,.012,.768,.319,0x4e5452)
 for(let i=0;i<16;i++){
  const k=3.483+.049*i
  box(p,u-.251,k,.587,.32,.013,.021,0x91938c)
  box(p,u-.458,k,.361,.023,.011,.318,0x999b91)
 }
 for(let i=-1;i<=1;i++){
  box(p,u-.251+i*.098,3.86,.592,.012,.766,.021,edge)
  box(p,u-.459,3.858,.361+i*.098,.023,.77,.013,edge)
 }
 for(let k of [-.389,.105,.394]){
  box(p,u+k,3.86,.571,.008,.822,.011,0x898880)
  for(let s of [-.343,.343])
   beam(p,[u+k,3.86+s,.57],[u+k,3.86+s,.585],.011,deep)
 }
 box(p,u+.273,4.214,.576,.154,.048,.011,0xa9a89e)
 // Wrapped line arches down from the wall and back up under the
 // outer end of the cabinet. Build the elbows as arcs.
 const bends=[[-320.591,3.671,-.023],[-320.643,3.671,.114],
  [-320.589,3.622,.217],[-320.546,3.364,.35],[-320.491,3.216,.481],
  [-320.433,3.117,.521],[-320.373,3.079,.531],[-320.182,3.066,.516],
  [-319.835,3.072,.505],[-319.681,3.106,.497],[-319.578,3.195,.485],
  [-319.543,3.284,.436],[-319.543,3.404,.411]]
 for(let j=1;j<bends.length;j++){
  const t=bends[j-1],r=bends[j]
  beam(p,t,r,.049,j<3?0xdcdad0:0xc1bfb1)
  beam(p,t.map((k,i)=>k+[0,-.012,-.065][i]),r.map((k,i)=>k+[0,-.012,-.065][i]),.016,0x564e46)
  if(j>1)part(p,new T.SphereGeometry(1,9,5),...t,.049,.049,.049,0xc9c7bd)
 }
 box(p,-320.591,3.67,.017,.104,.157,.058,0x8f8476)
 recordParcel(p,u,.299,1.015,.59,false,2)
 // Close the back of West Wing inside the visible return. There is
 // no view of the inner face through the building from Grafton.
 const q=group(223.347,1.2,335.055,pi,euston),d=10.646
 box(q,d*.5,3.107,-.246,d,2.05,.492,0xa18b77,'cement')
 box(q,d*.5,8.879,-.369,d,9.494,.738,simmonsBrick,'faceBrick')
 recordParcel(q,d*.5,-.263,d,.526)
}
