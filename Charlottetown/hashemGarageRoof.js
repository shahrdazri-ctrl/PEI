// Street View source: Low roof below the lattice (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=20.5&pitch=0&fov=40.35
// Slight crossfall across the low roof. Keep both its shallow slope
// towards Fitzroy and its small twist relative to the garage doors.
{
 const x0=284.036,x1=288.577
 const y=(u,v)=>3.032+.137*u+v*(.601-.126*u)
 function pt(u,v,off=0){
  return [x0+(x1-x0)*u,y(u,v)+off,111.479+.033*u-4.572*v]
 }
 for(let j=0;j<8;j++){
  const a=j/8,b=(j+1)/8
  for(let i=0;i<8;i++){
   const t=i/8,s=(i+1)/8
   face(euston,[pt(a,t),pt(b,t),pt(b,s),pt(a,s)],tile,'roof')
   face(euston,[pt(a,t,-.098),pt(a,s,-.098),pt(b,s,-.098),pt(b,t,-.098)],shadow)
  }
  for(let u of [0,1]){
   face(euston,[pt(u,a),pt(u,b),pt(u,b,-.164),pt(u,a,-.164)],gutter)
   const top=(f,d)=>pt(u,f,d)
   entranceBoard(euston,top(a,-.033),top(b,-.033),.053,.073,aluminium,'plain')
  }
 }
 const fascia=(dir,x,len,h,b,z,c,m='plain')=>{
  const a=pt(x,0,h),t=pt(x+len,0,h)
  a[2]+=z;t[2]+=z
  entranceBoard(euston,a,t,dir,b,c,m)
 }
 fascia(.132,0,1,-.106,.188,.016,white)
 fascia(.159,0,1,-.061,.094,.067,0xcacdc9)
 fascia(.164,0,1,-.016,.023,.072,pearl)
 fascia(.141,0,1,-.121,.016,.074,zinc)
 fascia(.122,0,1,-.049,.017,.103,white)
 for(let u of [.058,.471,.919])fascia(.16,u,.006,-.063,.107,.073,aluminium)
 // A narrow kick in the gutter drops to the rectangular white pipe
 // in front of the west gate. The lower section is behind the cartons.
 const run=[[284.271,2.962,111.548],[284.237,2.883,111.54],[284.178,2.792,111.426],[284.164,2.716,111.382],[284.142,.664,111.373]]
 for(let j=1;j<run.length;j++)entranceBoard(euston,run[j-1],run[j],.087,.073,snow,'plain')
 for(let h of [1.482,2.148]){
  box(euston,284.151,h,111.381,.115,.031,.094,snow)
  box(euston,284.089,h,111.381,.201,.034,.059,aluminium)
 }
 // Lower return under the existing rail and the small gable above
 // the lane fence, seen most clearly from west of the parking lot.
 box(euston,287.092,3.198,105,5.772,.561,4.122,0x777977,'side')
 box(euston,287.112,3.534,105,6.091,.129,4.179,0x4c5054,'roof')
 box(euston,284.071,3.466,105.016,.081,.189,4.192,white)
 for(let j=0;j<8;j++){
  const a=j/8,b=(j+1)/8
  const low=(s,t)=>{const [x,,z]=pt(s,t);return [x,2.851,z]}
  face(euston,[low(a,0),low(b,0),pt(b,0,-.094),pt(a,0,-.094)],0x777877,'side')
  for(let v of [.028,.979])face(euston,[low(v,a),pt(v,a,-.079),pt(v,b,-.079),low(v,b)],0x777877,'side')
 }
 const small=group(286.602,0,102.875,.135,euston)
 box(small,0,3.544,-.213,2.868,.342,.408,siding,'side')
 triangle(small,0,0,1.444,3.568,.696,siding,4)
 shopSlope(small,-1.56,0,3.754,4.377,.121,-.676,1)
 shopSlope(small,0,1.542,4.377,3.712,.121,-.676,1)
}
