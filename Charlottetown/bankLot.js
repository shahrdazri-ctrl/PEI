// Street View source: Royal Bank (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=r6YJKukm4jLmseT88spRdg&heading=234&pitch=0&fov=68.86
{
 // Raised brick walk and the two bordered beds. The rope continues
 // between timber posts along the entrance drive.
 apronLot(p,-241.693,-214.553,-15.046,-5.22,0xc9a692,'paving',.129)
 apronLot(p,-223.122,-214.72,-30.484,-13.851,0x879656,'grass',.101)
 apronLot(p,-223.793,-220.631,-30.126,-9.05,0xcdbba6,'cement',.121)
 apronLot(p,-248.451,-227.24,-12.859,-5.743,0xa8b164,'grass',.14)
 apronLot(p,-249.623,-241.425,-31.777,-12.852,0xb2b56a,'grass',.048)
 apronLot(p,-216.066,-201.088,-65.115,-5.111,0xccc0b9,'road',.0278)
 apronLot(p,-242.227,-210.443,-65.12,-30.357,0xcdb499,'washed',.022)
 apronLot(p,-202.673,-187.378,-44.259,-6.517,0xc6b199,'lot',.0192)
 apronLot(p,-202.917,-172.561,-63.778,-48.917,0x939b53,'grass',.065)
 apronLot(p,-213.788,-201.003,-77.437,-54.475,0xbbaca6,'road',.0244)
 const green=[0x566b2e,0x3b612e,0x677736,0x626827]
 for(let [x,z,w,d] of [[-216.944,-7.369,4.778,2.953],[-233.847,-9.738,9.813,5.674]]){
  const bed=group(x,0,z,.023,p)
  patch(bed,0,0,w,d,0x57402d,'lot',.177)
  for(let s of [-1,1]){
   box(bed,0,.166,s*d*.5,w,.206,.177,0xc6b7a3,'cement')
   box(bed,s*w*.5,.174,0,.157,.217,d,0xccbba3,'cement')
  }
  if(x>-222){
   for(let j=0;j<18;j++){
    let u=range(-w*.427,w*.427),v=range(-d*.389,d*.389)
    if(u>-1.686&&u<.432&&v>-.648)continue
    plant(bed,u,v,.399,range(.428,.666),pick(green))
   }
   for(let j of [-1,1])gardenFringe(bed,[j*1.692,-1.152],[j*1.726,1.041],.395,.506,312,[0x8b9137,0xa1a43b,0xc2bd69,0x7f8f39],()=>.19)
  }else{
   for(let j=0;j<16;j++){
    const x=-3.814+.476*j
    plant(bed,x,1.467,.907,range(.878,1.314),pick(green))
    if(j%3===0)plant(bed,x,.435,.874,range(.77,1.2),pick(green))
   }
   plant(bed,-3.494,-.982,2.125,4.98,0x315621)
   plant(bed,-5.836,-1.07,1.921,2.139,0x334c25)
  }
 }
 // A sparse, forked garden tree silhouetted over the glass entrance.
 {
  let [x,z]=axis(p,-229.974,-8.183)
  const {woodPath,place}=trunk(x,z)
  let stem=v(x,.146,z)
  woodPath([stem,v(x+.113,1.174,z),v(x+.081,1.689,z-.066)],[.241,.136,.087],8)
  for(let k=0;k<11;k++){
   let a=k*2.399,t=(k+.25)/11
   const end=(p,a,rise,span)=>p.clone().add(v(Math.cos(a)*span,rise,Math.sin(a)*span))
   const start=v(x+.098,1.495,z-.057)
   let reach=range(2.423,4.327)*(1-t*.697)
   let b=end(start,a+.189,1.117+t,reach*.269)
   let c=end(b,a-.143,.537+t,reach*.324)
   let d=end(c,a+.07,.738+t,reach*.21)
   let h=end(d,a,.373+t,reach*.217)
   woodPath([start,b,c,d,h],[.079,.064,.039,.026,.011],6)
   for(let j=0;j<7;j++){
    let twig=[b,c,c,d,d,h,h][j],dir=a+(j%2?1:-1)*range(.38,1.63)
    let mid=end(twig,dir+.112,.387,.564)
    let ext=end(mid,dir-.162,range(.03,.884),range(.138,1.015))
    woodPath([twig,mid,ext],[.029,.014,.006],4)
    for(let i=0;i<5;i++){
     let o=i>1?ext:mid,n=end(o,dir+range(-1.538,1.61),range(.187,.849),range(.286,.827))
     if(i<3)woodPath([o,n],[.011,.003],3)
     if(r()<.733)pushFrond(o,n,.563,pick([0x69692f,0x70912f,0x425226,0x789535]),range(.83,1.614),0,range(-.692,.993))
    }
    sprays.push([ext.x,ext.y,ext.z,.388,.429,.401,0x5e702b])
   }
  }
  place()
 }
 plant(p,-244.717,-16.321,2.512,5.921,0x623a30)
 plant(p,-242.621,-10.579,1.441,2.479,0x426228)
 for(let [x,z] of [[-237.111,-8.477],[-228.876,-6.396]]){
  post(p,x,1.113,z,.044,2.089,iron)
  box(p,x,1.872,z,.557,.626,.099,0xccb690)
  box(p,x,1.841,z+.062,.342,.049,.033,0x74563c)
  box(p,x,1.72,z+.062,.221,.037,.038,0x866548)
 }
 for(let x of [-214.952,-219.805]){
  for(let i=0;i<5;i++){
   const z=-9.233-2.279*i
   box(p,x,.536,z,.147,.901,.144,0x725940,'wood')
   if(i)serviceLine(p,[x,.911,z],[x,.911,z+2.279],.292,.019,0xdbd1ba)
  }
 }
 signPost(p,-214.536,-6.35,0,'','UNIVERSITY')
 cornerStop(p,-214.527,-6.358,pi)
 patch(p,-208.35,-6.359,11.441,.166,0xe5daca,'plain',.048)
 for(let x of [-213.749,-202.611])box(p,x,.087,-6.771,.169,.143,2.374,0xd9c7ad,'cement')
 for(let [x,z,a,c,k] of [[-211.927,-9.263,-.129,0x6f8291,0],[-211.934,-15.324,.009,0x343d3e,0],[-211.339,-22.156,.016,0x373c40,1],[-216.811,-21.76,-1.629,0x1f272b,7],[-216.713,-24.731,-1.548,0x262b29,1],[-216.836,-28.134,-1.516,0xf5eddf,0],[-199.056,-19.14,-.142,0xe8e5d7,1],[-190.472,-32.493,1.683,0x802a2b,0]])park(p,x,z,a,c,k)
 for(let j=0;j<14;j++){
  const z=-31.073-2.855*j
  box(p,-214.73,.083,z,1.724,.095,.106,0xb8ab93)
  if(j<8)patch(p,-217.965,z,5.27,.101,0xc7b997,'plain',.043)
 }
 for(let x of [-231.698,-237.343]){
  stallRow(p,x,-32.703,10,2.942,5.398,pi/2,0xe1c078)
  for(let j=0;j<10;j++)if(r()<.59)park(p,x+range(-.091,.147),-34.129-j*2.942,(r()>.531?1:-1)*1.566+range(-.034,.063),pick([0xe4e1d8,0xb5b6b2,0x3a4142,0x1d3957,0x63292d]),pick([0,1,0,7,3,8]))
 }
 utility(p,-204.256,-57.525,10.11,true)
 powerRun(p,[[-200.61,-5.189,11.357,null],[-204.256,-57.525,10.11,null]],[7.013,9.553],1.107)
}
