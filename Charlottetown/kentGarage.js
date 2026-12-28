// Street View source: Garage behind 295 Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Dmf2MQJ0b4Xf9oVRw0kJOg&heading=252&pitch=6&fov=85.07
// The fascia is continuous. Each little stepped parapet cap sits over
// a different overhead door. The wider west door has eight glazed panels.
{
 const p=group(273.029,1.2,212.212,-.014,euston),w=21.417,d=8.193,red=0xb5403c
 box(p,w*.5,1.624,-d/2,w,5.692,d,0x887568,'cement')
 box(p,w*.5,5.919,-d/2,w,3.037,d,red,'side')
 for(let s of [0,w]){
  face(p,[[s,7.419,-d],[s,7.419,0],[s,8.513,0]],red,'side')
  box(p,s,8.04,-d/2,.166,.171,8.529,white).rotation.x=-.129
 }
 box(p,w/2,8.039,-d/2,w+.198,.11,8.424,0x898281,'tin').rotation.x=-.129
 box(p,w/2,7.892,.04,w,1.547,.47,red,'side')
 box(p,w/2,7.893,.293,w-.171,1.283,.083,0xf8e8d9,'side')
 for(let [x,width,n] of [[3.18,5.092,8],[12.116,4.221,4],[18.541,4.226,4]]){
  box(p,x,8.924,.071,width+.283,.675,.255,red,'side')
  box(p,x,9.254,.076,width+.361,.061,.281,0xc2423d)
  box(p,x,5.641,.055,width+.237,2.653,.102,0xfdf6df)
  box(p,x,5.644,.126,width+.105,2.521,.082,0x862827)
  for(let j=0;j<n;j++){
   const a=x+(j+.5-n/2)*width/n
   box(p,a,5.634,.176,width/n-.006,2.479,.038,red)
   box(p,a,4.962,.197,width/n-.082,1.039,.036,0xe8ded7)
   for(let y of [5.823,6.476])part(p,plane,a,y,.207,width/n-.096,.502,1,0x241c26,'glass')
  }
  box(p,x,6.949,.176,width+.237,.052,.224,white)
 }
 box(p,7.681,5.789,.099,2.714,2.796,.219,0xf7e9d3,'side')
 box(p,6.894,5.491,.222,1.116,2.226,.062,white)
 box(p,6.893,5.513,.258,.957,2.109,.021,0xe3ded5)
 part(p,plane,6.892,5.914,.271,.641,.974,1,0x3e3641,'glass')
 post(p,7.23,5.342,.322,.043,.106,iron).rotation.x=pi/2
 const back=group(w-1.076,0,-d,pi,p)
 box(back,0,5.524,.037,1.067,2.319,.109,0x672522)
 box(back,0,5.458,.109,.932,2.18,.062,red)
 box(back,0,7.006,.111,.18,.189,.194,iron)
 // Readable part of the raised lettering. The short prefix is less clear.
 for(let j=0;j<6;j++){
  const x=7.398+j*.529
  decal(p,x,7.874,.351,.532,.825,'GARAGE'[j],'rgba(0,0,0,0)','#91362e')
 }
}
