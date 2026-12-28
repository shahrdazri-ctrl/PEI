// Street View source: Dark door and mailbox at 50 Edward (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=iagQpc-OGIrr7oBNRPQ4vQ&heading=29&pitch=-3&fov=31.74
// The glazed half of the dark door has a white insert. A shallow
// gable above the door rests on two diagonal timber brackets.
{
 const door=group(2.145,0,.027,0,fifty),black=0x28252a,side=0x39373d,cream=0xe3dcd0
 box(door,0,.246,.024,1.096,2.087,.082,black)
 box(door,0,.236,.068,.948,2.037,.019,0x100f12)
 box(door,0,.242,.083,.909,2.004,.022,side)
 for(let s of [-1,1]){
  box(door,.217*s,-.312,.099,.291,.674,.016,0x222126)
  box(door,.217*s,-.312,.11,.226,.619,.012,side)
  box(door,.497*s,.228,.056,.079,2.068,.085,black)
 }
 box(door,0,.653,.115,.617,.989,.057,cream)
 part(door,plane,0,.648,.146,.514,.874,1,0x3f4144,'glass')
 for(let j=0;j<18;j++)box(door,0,.7+.022*j,.153,.515,.019,.011,j%2?0xb3ac96:0xb7b09e)
 for(let x of [-.143,.139])box(door,x,.869,.16,.007,.392,.004,0x989181)
 box(door,0,.641,.164,.538,.052,.029,cream)
 box(door,0,-.767,.11,.971,.035,.226,0xd7d2ce)
 box(door,0,-.876,.105,1.024,.157,.192,0x292628)
 post(door,-.379,.082,.129,.043,.074,0x141212).rotation.x=pi/2
 post(door,-.379,.082,.174,.027,.049,0x998869).rotation.x=pi/2
 box(door,.534,.315,.128,.056,.113,.024,black)
 post(door,.534,.319,.143,.013,.012,0xcfcbc5).rotation.x=pi/2
 // Separate raised figures on the siding with a short cast edge.
 const stroke=(a,b)=>beam(door,[a[0],a[1],.061],[b[0],b[1],.061],.012,black)
 const five=[[.662,.573],[.575,.573],[.566,.498],[.598,.512],[.641,.507],[.662,.485],[.66,.447],[.634,.425],[.588,.427],[.561,.448]]
 for(let j=1;j<five.length;j++)stroke(five[j-1],five[j])
 const oval=a=>[.752+.044*Math.sin(a),.5+.074*Math.cos(a)]
 for(let j=1;j<=14;j++)stroke(oval((j-1)*tau/14),oval(j*tau/14))
 box(door,.688,.075,.075,.429,.171,.121,0x181a20)
 box(door,.688,.166,.092,.468,.029,.173,0x27282d).rotation.x=.186
 for(let x of [.571,.824]){
  beam(door,[x,.016,.063],[x,-.114,.063],.009,0xa99e87)
  beam(door,[x,-.114,.063],[x,-.087,.118],.009,0xb5a990)
 }
 face(door,[[-.767,1.164,.881],[0,1.818,.881],[.767,1.164,.881]],0x757c78,'side')
 for(let j=0;j<5;j++)box(door,0,1.212+.126*j,.891,1.384-.295*j,.013,.018,0x444644)
 box(door,0,1.14,.458,1.548,.119,.943,0x302f2e,'wood')
 for(let s of [-1,1]){
  face(door,[[0,1.861,-.021],[s*.827,1.199,-.021],[s*.827,1.199,.986],[0,1.861,.986]],0x747473,'roof')
  const rake=group(0,1.861,.946,0,door)
  rake.rotation.z=Math.atan2(-.662,s*.827)
  box(rake,.533,-s*.043,0,1.065,.091,.08,0x4a4a49)
  box(rake,.533,-s*.018,.045,1.079,.036,.019,0xc5c6c9)
  box(door,s*.794,1.145,.471,.082,.116,1.009,black)
  box(door,s*.688,.881,.068,.079,.477,.097,side)
  beam(door,[s*.688,.696,.091],[s*.688,1.132,.735],.041,0x2d2c2c)
 }
}
