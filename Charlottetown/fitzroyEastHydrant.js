// Street View source: Green cap on the Fitzroy hydrant (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FqtGltFY7wkHcWAJyMhNOQ&heading=164&pitch=-14.5&fov=37.26
// The red hydrant has a green bonnet and a dull white band at
// the front, ahead of the concrete steps and downpipe.
{
 const x=321.998,z=131.007
 const body=group(x,0,z,.046,p)
 const red=0xb5322f,shade=0x782124,burgundy=0x952828
 const cap=0x46775e,plate=0x6b9584,lip=0x365f4c,bolt=0x9a9e96
 function ring(q,y,h,a,b,c,n=20){
  return part(q,new T.CylinderGeometry(b,a,h,n),0,y,0,1,1,1,c)
 }
 ring(body,.208,.136,.106,.099,shade)
 ring(body,.253,.041,.148,.146,burgundy)
 ring(body,.283,.033,.132,.109,red)
 ring(body,.511,.443,.107,.104,red)
 ring(body,.738,.018,.109,.11,shade)
 ring(body,.769,.048,.116,.114,red)
 ring(body,.804,.022,.128,.128,cap)
 ring(body,.824,.019,.131,.121,lip)
 ring(body,.864,.062,.109,.075,cap)
 ring(body,.898,.016,.079,.06,plate)
 ring(body,.913,.021,.037,.037,lip)
 ring(body,.936,.033,.026,.023,0x6c857b,5)
 const inset=group(0,.782,-.117,pi,body)
 box(inset,0,0,0,.051,.055,.006,0xebebe0)
 const patch=group(-.046,.858,-.078,-pi*.84,body)
 patch.rotation.order='YXZ'
 patch.rotation.x=-.446
 box(patch,0,0,.004,.072,.047,.004,0xc7d1d7)
 for(let i=0;i<8;i++){
  const q=group(0,0,0,i*pi/4,body)
  ring(group(0,0,.129,0,q),.276,.019,.012,.011,bolt,6)
  if(i%2===0)ring(group(0,0,.113,0,q),.836,.021,.009,.009,0x798274,6)
 }
 for(let a of [pi,-pi/2,pi/2]){
  const face=group(0,.682,0,a,body)
  const axis=group(0,0,0,0,face)
  axis.rotation.x=pi*.5
  const radius=a===pi?.078:.054
  ring(axis,.096,.109,radius*.969,radius,red)
  ring(axis,.129,.029,radius*1.152,radius*1.152,lip)
  ring(axis,.153,.026,radius*1.137,radius*1.052,cap)
  ring(axis,.17,.019,radius*1.056,radius*.94,plate)
  ring(axis,.183,.011,radius*.974,radius*.724,cap)
  ring(axis,.199,.033,radius*.303,radius*.29,lip,5)
  for(let j=0;j<8;j++)box(axis,Math.cos(j*pi/4)*radius,.153,Math.sin(j*pi/4)*radius,.014,.026,.015,0x618375)
 }
 recordParcel(body,0,0,.379,.39,false,1)
 const hold=seed
 seed=321978
 gardenFringe(p,[321.791,130.921],[322.184,131.154],.126,.051,72,[0x8c8e52,0x786f37,0x686932],()=>.214)
 seed=hold
}
