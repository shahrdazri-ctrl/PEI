// Street View source: Gravel lane and the two wheel tracks (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=upSRkVHepN3QX3PBKuTr1Q&heading=333&pitch=-3&fov=46.14
// One worn parking pad and a narrower pair of wheel paths. Preserve
// the grassy centre as part of the drivable surface. Both meet Kent
// independently, without a paved shortcut across the hydrangeas.
{
 const save=seed,p=euston
 seed=485236
 function drive(x,z,w,d,shift){
  stripYard(p,x+w/2,z+d/2,42,73,(s,t)=>{
   const wave=.084*Math.sin(67*t)+.121*Math.cos(27*t)+.062*Math.sin(17*s)
   const gap=Math.abs(s-.5)+.043*Math.cos(t*21)+range(-.058,.058)
   const worn=softstep(.036,.136,gap)*softstep(.506,.344,gap)
   const centre=softstep(.5,.195,gap)*softstep(.712,.16,t)
   const gravel=Math.min(1,.12+.72*worn+.37*centre+range(-.113,.196))
   return [x+shift*t+s*(w+wave),.066+.024*softstep(.81,1,t),
    z+t*d+.085*Math.sin(s*13)*(1-t),gravel,0,0]
  }).userData.paved=true
 }
 drive(474.249,232.266,3.297,5.902,.152)
 drive(485.327,228.947,2.925,9.173,.081)
 for(let [x,z,c] of [[485.984,230.955,0x484a47],[488.79,225.826,0x464644]])
  wheeledCart(p,x,.065,z,-.194,c,1.042)
 post(p,484.644,1.932,235.465,.089,3.864,0x998569,'barkpole')
 recordParcel(p,484.644,235.465,.183,.183,false,2)
 const f=group(489.259,0,236.091,.013,p)
 for(let i=0;i<74;i++)
  box(f,0,.514,-.123*i,.032,range(.948,1.018),.117,pick([0x777366,0x92887a,0x7f7b6f]),'wood')
 for(let i=0;i<5;i++)box(f,0,.526,-2.236*i,.094,1.052,.094,0x968c7a,'wood')
 for(let y of [.198,.912])box(f,.053,y,-4.48,.05,.078,8.992,0x9a917b,'wood')
 recordParcel(f,0,-4.48,.085,8.993,false,2)
 for(let i=0;i<3;i++)box(p,484.398,.048,226.668+.525*i,.641,.052,.509,0xb8aa96,'cement')
 seed=save
}
