// Street View source: Cottage porch and shutters (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=163&pitch=3&fov=29.33
// An enclosed white porch. The hipped black roof turns back at either
// end and tucks beneath the sill of the upstairs sash.
{
 const front=group((left+right)*.5,0,0,0,porch)
 const width=right-left,deep=2.83
 box(front,0,1.602,-deep*.5,width-.224,.497,deep-.039,0x575452,'cement')
 box(front,0,2.933,-deep*.5,width,2.662,deep,frost,'side')
 box(front,0,1.633,-deep*.5,width+.05,.104,deep+.078,white)
 box(front,0,2.561,.021,width,.047,.087,aluminium)
 box(front,0,2.612,.058,width+.065,.074,.144,white)
 box(front,0,4.168,.076,width+.164,.129,.182,white)
 const L=left-.336,R=right+.302,A=-2.79,B=.354
 const peak=[0,5.144,A],eave=4.351
 face(porch,[peak,[L,eave,B],[R,eave,B]],slate,'roof')
 for(let s of [-1,1]){
  const a=s<0?L:R,x=s<0?left:right
  face(porch,[peak,[a,eave,A],[a,eave,B]],slate,'roof')
  beam(porch,[a,eave,B],peak,.039,0x565961)
  beam(porch,[a,eave,A],peak,.031,0x454748)
  const b=group(a,eave,A,0,porch)
  box(b,0,-.041,(B-A)*.5,.109,.143,B-A,white)
  box(b,s*.049,.026,(B-A)*.5,.114,.057,B-A+.071,grey)
  box(b,-s*.156,-.103,(B-A)*.5,.424,.063,B-A,aluminium)
  box(porch,x,2.927,.026,.129,2.628,.139,white)
  const spout=group(x+s*.031,0,.142,0,porch)
  const drain=[[s*.248,4.329,.201],[s*.242,4.124,.202],[s*.014,3.932,0],
   [s*.014,1.769,0],[.129,1.528,.114],[s<0?.472:.52,1.449,.452]]
  for(let j=1;j<drain.length;j++)beam(spout,drain[j-1],drain[j],.054,white)
  for(let y of [1.915,2.812,3.766])box(spout,s*.012,y,0,.136,.028,.121,aluminium)
 }
 box(front,0,4.21,.152,width+.575,.067,.414,aluminium)
 box(front,0,4.294,B-.037,width+.688,.117,.107,white)
 box(front,0,4.361,B+.067,width+.774,.059,.096,grey)
 box(front,0,4.337,B+.111,width+.771,.038,.027,aluminium)
 // A white storm door with a dark opening above the solid lower panel.
 const entry=group(-1.996,2.017,.043,0,porch)
 box(entry,0,1.055,0,.989,2.161,.129,aluminium)
 box(entry,0,1.04,.074,.921,2.097,.078,white)
 box(entry,0,1.041,.112,.781,1.978,.024,0x969d9a)
 box(entry,0,1.043,.137,.731,1.935,.041,frost)
 box(entry,0,1.327,.173,.671,1.276,.044,0x172430,'glass')
 box(entry,0,1.678,.199,.658,.583,.022,0x9ea5a4)
 for(let i=-6;i<=6;i++)box(entry,i*.046,1.682,.214,.019,.554,.01,0x929996)
 box(entry,0,1.369,.218,.702,.053,.062,aluminium)
 box(entry,0,.671,.171,.727,.068,.076,white)
 box(entry,0,.019,.169,1.075,.069,.399,0x7b7669,'wood')
 post(entry,.319,.907,.239,.037,.084,grey).rotation.x=pi*.5
 box(entry,.291,.906,.29,.114,.029,.033,aluminium)
 const light=group(-.616,1.927,.166,0,entry)
 box(light,0,-.009,-.097,.109,.219,.061,grey)
 box(light,0,0,.018,.123,.145,.112,0xffce84,'lamp')
 for(let s of [-1,1]){
  box(light,0,.094*s,.017,.152,.046,.163,aluminium)
  box(light,s*.063,0,.065,.019,.147,.016,white)
 }
 luminaire(light,0,0,.134)
}
