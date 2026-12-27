// Street View source: Cottage path and stoop (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=139&pitch=-7&fov=43.02
// Short exposed-aggregate landing. Slender wrought sides have one
// repeated scroll each and a rounded return over the nosing.
{
 const landing=group(1.66,.662,.062,0,q)
 box(landing,0,-.215,.714,1.508,.436,1.441,0x9e9c93,'cement')
 box(landing,0,-.012,.735,1.529,.071,1.457,0xb9b6ab,'cement')
 box(landing,0,.059,.195,1.409,.079,.315,0xc2c4bf)
 box(landing,-.006,.034,.545,.774,.024,.426,0x303333)
 for(let i=0;i<16;i++)box(landing,-.367+.048*i,.048,.54,.011,.006,.396,0x444441)
 for(let s of [-1,1]){
  const rail=group(.695*s,0,0,0,landing)
  const edge=1.365,start=.167
  box(rail,0,.756,.729,.036,.031,1.147,iron)
  box(rail,0,.086,.773,.026,.024,1.184,iron)
  for(let j=0;j<9;j++){
   const z=start+j*(edge-start)/8,h=j===8?.587:.721
   const t=j===0||j===8?.023:.013
   box(rail,0,.022+h*.5,z,t,h,t,iron)
   if(j===0||j===8)box(rail,0,.039,z,.078,.029,.091,steel)
  }
  for(let j=0;j<10;j++){
   const pt=k=>[0,.672+.084*Math.cos(k*.24),1.279+.089*Math.sin(k*.24)]
   beam(rail,pt(j),pt(j+1),.014,iron)
  }
  for(let sign of [-1,1]){
   for(let i=0;i<34;i++){
    const point=j=>{
     const a=tau*j/34
     return [0,.409+.269*Math.cos(a),.766+.068*sign*(1+Math.sin(a))]
    }
    beam(rail,point(i),point(i+1),.0067,iron)
   }
   for(let j=0;j<18;j++){
    const curve=k=>[0,.387+.057*Math.sin(.342*k),.762+sign*(.073+.049*Math.cos(.342*k))]
    beam(rail,curve(j),curve(j+1),.0068,iron)
   }
  }
 }
}
