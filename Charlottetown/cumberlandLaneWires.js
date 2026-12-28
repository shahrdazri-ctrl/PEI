// Street View source: Wire loops above the lane (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=299oVzkirMx9Kfg01iQTIg&heading=225.5&pitch=33&fov=40.02
// Three parallel wires go south to the tall pole on the other side
// of Fitzroy. The paired service wires terminate lower on the wood.
{
 const line=(start,end,drop,r,colour=cable)=>serviceLine(p,start,end,drop,r,colour)
 const saddle=(a,b,t,h)=>a.map((x,i)=>x+t*(b[i]-x)-(i===1?h*Math.sin(t*pi):0))
 for(let i=0;i<3;i++){
  const a=cross[i],b=[303.345+(i-1)*.963,10.257+(i-1)*.034,130.915-(i-1)*.05]
  const sag=.572+.042*(i-1)
  line(a,b,sag,.011)
  const end=canPins[i],northSag=.793+(i-1)*.032
  line(a,end,northSag,.011)
  // Small folded stirrup on the north side of each pin.
  const u=saddle(a,end,.021,northSag),w=saddle(a,end,.024,northSag)
  const low=point=>[point[0],point[1]-.047,point[2]]
  beam(p,u,low(u),.004,metal)
  beam(p,w,low(w),.004,metal)
  beam(p,low(u),low(w),.004,metal)
 }
 line([303.186,8.984,99.318],[303.288,9.768,131.153],.501,.012)
 for(let [i,y] of [8.682,8.407,8.125].entries()){
  const start=[303.157,y,98.711]
  line(start,canRack[i],.706+.019*i,.01)
  const wire=[303.257,y-.036,98.546]
  const nub=[303.182,y-.13,98.376]
  line(start,wire,.022,.008)
  line(wire,nub,.023,.009)
  if(i!==1)line(nub,[303.266,7.812,98.506],.044,.007)
 }
 const ring=(x,y,z,r,turn,col,tilt)=>{
  const edge=part(p,new T.TorusGeometry(r,.0054,5,29),x,y,z,1,1,1,col)
  edge.rotation.y=turn
  edge.rotation.z=.081
  edge.rotation.x=tilt
 }
 // Separate loops on both sides of the bracket below the low tap.
 box(p,303.252,6.452,98.932,.126,.293,.187,steel)
 box(p,303.242,6.25,98.742,.049,.039,.566,metal)
 for(let i=0;i<6;i++){
  ring(303.199+i*.015,6.127+.015*Math.sin(i*1.3),98.466+.022*Math.cos(i),
   .123+i*.0063,1.129+i*.092,0x24252a,.293*Math.cos(.62*i))
 }
 for(let j=0;j<4;j++){
  ring(303.261+j*.01,6.239,98.817,.086+j*.011,1.35,0x2c2d32,.839+j*.086)
 }
 box(p,303.123,6.76,98.863,.145,.047,.117,steel)
 for(let y of [6.737,6.774]){
  const a=[303.13,y,98.836]
  line(a,[304.113,6.338+y-6.737,53.354],.927,.006)
  line(a,[303.11,y-.58,131.108],.879,.007)
 }
 for(let [y,dz,r] of [[6.357,.04,.018],[6.331,-.027,.021]]){
  const a=[303.242,y,99.014+dz]
  line(a,[303.147,y-.463,131.116+dz],.697,r)
  line(a,[canJoin[0]+dz,canJoin[1],canJoin[2]],.793,r)
 }
 line([303.246,6.347,99.027],[303.259,5.563,116.159],.39,.009)
 // Service secured below the projecting gable and the wire crossing
 // the entrance landing. Keep the characteristic slight droop.
 line([303.151,6.748,98.828],[299.092,5.099,98.455],.117,.009)
 line([299.092,5.099,98.455],[294.633,4.263,98.098],.159,.01)
 for(let j=0;j<3;j++)post(p,294.637,4.215+j*.065,98.104,.027,.05,steel).rotation.x=1.5
 line([303.241,6.337,98.826],[299.143,3.976,98.411],.22,.016)
 line([303.188,8.989,99.312],[303.133,8.677,98.799],.112,.007)
}
