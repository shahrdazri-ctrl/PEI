// Street View source: Cottage porch and shutters (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=163&pitch=3&fov=29.33
// Narrow upper sash, worn paired shutters and the four separate
// two-part porch lights. The horizontal rails are not all level.
function sash(p,x,base,w,h,tone,drop=.49,blind=false){
 const b=group(x,base,.024,0,p)
 const a=w-.081,hh=h-.129
 box(b,0,h*.5,.004,w+.071,h+.039,.093,aluminium)
 box(b,0,h*.5,.046,w+.016,h,.086,white)
 box(b,0,h*.5,.083,a,hh,.033,shadow)
 box(b,0,.013,.109,w+.099,.053,.176,white)
 box(b,0,h,.089,w+.113,.031,.123,frost)
 for(let s of [-1,1]){
  box(b,s*(w*.5-.011),h*.5,.112,.036,h-.053,.039,white)
  const l=s<0?.083:.078+hh*drop
  const u=s<0?.053+hh*drop:h-.077
  box(b,0,(l+u)*.5,.092,a-.025,u-l,.036,s===1?tone:glazing,'glass')
 }
 box(b,0,.071+hh*drop,.126,a+.046,.048,.07,aluminium)
 box(b,0,.087+hh*drop,.159,a+.051,.024,.043,white)
 if(blind){
  const tall=hh*(1-drop)*.858
  box(b,0,h-.079-tall*.5,.111,a-.017,tall,.012,tone)
  for(let v=.109;v<tall;v+=.041)box(b,0,h-v,.117,a-.018,.007,.01,0xa3a5a3)
 }
 return b
}
{
 const attic=sash(q,-.019,5.241,.693,1.227,0x676962,.497,true)
 for(let s of [-1,1]){
  const shutter=group(s*.488,.603,.058,s*.031,attic)
  box(shutter,0,0,0,.202,1.176,.047,0xa1a29d,'wood')
  for(let d of [-1,1]){
   box(shutter,d*.087,0,.031,.028,1.195,.034,0xb3b4ae)
   box(shutter,0,d*.552,.028,.174,.064,.043,0xb8b8b2)
  }
  for(let j=-9;j<=9;j++){
   const t=j*.052
   box(shutter,0,t,.026,.147,.047,.021,pick([0x949799,0xabaca5,0xa3a6a2])).rotation.x=.183
  }
 }
 const windows=[[-.795,.821,0x666c70,.484], [.146,.841,0x656b70,.48],
  [1.116,.86,0x525a5b,.514],[2.077,.803,0x676c70,.48]]
 for(let [x,w,col,bar] of windows){
  const b=sash(porch,x,2.669,w,1.431,col,bar)
  // Light catches the thin folds of the curtains just inside the glass.
  for(let j=0;j<4;j++){
   const u=-w*.5+.086+j*.028
   box(b,u,.704,.114,.026,1.217,.009,pick([0x757b7a,0x7d8486,0x5e686d]))
  }
 }
 // Side windows are seen obliquely and partly hidden by the downpipe.
 sash(outer,-1.64,5.359,.736,.837,0x373b40,.476)
 sash(outer,-5.234,5.356,.728,.665,0x373b40,.476)
 const mast=group(-1.384,3.153,.091,0,outer)
 for(let k of [-1,1]){
  const u=k*.147
  box(mast,u,0,0,.208,.321,.161,0x76797a)
  post(mast,u,.03,.098,.093,.084,0x676c68).rotation.x=pi*.5
  post(mast,u,.031,.148,.081,.037,0xa1b1b1).rotation.x=pi*.5
  post(mast,u,-.849,.018,.021,1.42,grey)
 }
 post(mast,.136,1.314,.022,.026,2.391,grey)
 for(let i=0;i<2;i++){
  const pt=k=>[.119+Math.cos(k*pi/8)*.112,2.432+.146*Math.sin(k*pi/8),.079+.104*i]
  for(let j=0;j<16;j++)beam(mast,pt(j),pt(j+1),.012,shadow)
 }
}
