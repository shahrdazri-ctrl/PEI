// Street View source: Brick end wall at Adult Education (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=VcxUfsJoYIP6bivPkWDIig&heading=314&pitch=9&fov=84.67
// Facing Kent. The square soldier-course panels set into the bond
// are much shallower than the hood. They cast a thin broken shadow.
{
 const p=group(384.316,1.2,232.856,0,euston)
 const red=0xba6e53,metal=0xeae8d8
 box(p,0,.009,-.285,15.446,.627,.632,0xcbc0ae,'cement')
 box(p,0,4.465,.028,15.444,8.287,.042,red,'faceBrick')
 for(let i=-6;i<=6;i++)for(let j=0;j<7;j++){
  const x=i*1.168,y=.891+1.177*j
  if(Math.abs(x)<1.46&&j<3)continue
  box(p,x,y,.054,.275,.292,.039,0xa5614b)
  for(let k=-1;k<=1;k++)box(p,x+.086*k,y,.08,.079,.274,.032,0xbe7054)
 }
 for(let x of [-.669,.669]){
  box(p,x,1.01,.066,1.023,1.388,.103,metal)
  box(p,x,1.01,.13,.836,1.174,.045,0x38332f)
  part(p,plane,x,1.017,.163,.821,1.149,1,0x565653,'displayGlass')
  box(p,x,1.037,.17,.878,.069,.067,metal)
  box(p,x,.336,.128,1.068,.083,.214,metal)
  box(p,x,1.697,.094,1.114,.072,.174,metal,'sheet')
 }
 const hood=group(0,2.581,.054,0,p),w=1.226
 const curve=(x,i)=>[x,.462+.681*Math.cos(pi*i/24),.741*Math.sin(pi*i/24)]
 for(let i=0;i<12;i++){
  face(hood,[curve(-w,i),curve(w,i),curve(w,i+1),curve(-w,i+1)],0x9a8776)
  for(let s of [-1,1])face(hood,[[s*w,.462,0],curve(s*w,i),curve(s*w,i+1)],0x806959)
 }
 box(hood,0,.232,.376,2*w,.467,.743,0x977f6c)
 box(hood,0,.438,.758,2*w+.009,.034,.04,0x645044)
 box(hood,0,.016,.726,2*w+.028,.036,.098,0x756355)
 for(let s of [-1,1])for(let i=0;i<12;i++)beam(hood,curve(s*w,i),curve(s*w,i+1),.012,0xada08a)
}
