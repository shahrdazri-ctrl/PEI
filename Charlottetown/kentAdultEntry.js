// Street View source: Adult Education entrance on Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=eR532q5_Izsm2uaaITaD1g&heading=329&pitch=0&fov=25.56
// The Kent door has two leaves, four sidelights, a low transom and
// two handrails. The stair glazing belongs to the upper wall behind it.
{
 const p=group(373.988,1.2,213.576,.04,euston),metal=0xc9c7ba,step=0xc1b39e
 const steel=0x838683
 box(p,0,2.219,-.248,5.207,3.329,.356,0x20201c)
 recordParcel(p,0,-.187,5.21,.337,false,2)
 box(p,0,3.781,-.137,5.369,.453,1.145,0x9c9385,'sheet')
 box(p,0,4.074,-.537,5.435,.174,2.19,0xe9e6da,'sheet')
 box(p,0,3.95,.562,5.438,.077,.068,0xa9a99d)
 const bounds=[-2.428,-1.692,-.958,0,.872,1.675,2.408]
 for(let j=0;j<6;j++){
  const x=(bounds[j]+bounds[j+1])/2,w=bounds[j+1]-bounds[j]
  const door=j===2||j===3
  for(let [a,b] of [...(door?[[.818,1.689],[1.927,2.863]]:[[.753,2.878]]),[2.937,3.491]]){
   const y=(a+b)/2
   box(p,x,y,-.049,w-.039,b-a,.047,door?0x201914:0x232424)
   part(p,plane,x,y,.008,w-.029,b-a,1,door?0x413831:0x455160,'displayGlass')
  }
  if(door){
   box(p,x,1.809,.039,w,.238,.091,metal)
   box(p,x,.769,.04,w,.117,.103,metal)
   box(p,x,2.844,.04,w,.083,.103,metal)
  }
 }
 for(let x of bounds)box(p,x,(x===0?1.814:2.107),.039,Math.abs(x)>2?.138:.069,x===0?2.207:2.807,.115,metal)
 for(let y of [.714,2.91,3.505])box(p,0,y,.04,4.943,.075,.122,metal)
 for(let y of [1.921,2.074])box(p,.058,y,.127,.029,.018,.113,steel)
 post(p,.058,2,.183,.017,.181,steel)
 sign(p,0,3.186,.036,1.769,.471,'#24241d',(g,t)=>{
  t('ADULT EDUCATION',.884,.137,.167,1.721,'#e4e1d7','bold')
  t('305 KENT',.884,.357,.102,.64,'#eeeae0')
 })
 decal(p,-1.308,2.521,.019,.55,.295,'IELTS','#eeece8','#a91e37')
 decal(p,-.456,2.371,.019,.277,.094,'PUSH','#262321','#e4e1da')
 sign(p,.468,2.407,.022,.579,.379,'rgba(0,0,0,0)',(g,t)=>{
  for(let [i,str] of ['Adult and','Continuing','Education'].entries())t(str,.289,.077+i*.107,.094,.516,'#e6e3da')
 })
 box(p,0,.398,.389,4.924,.591,.934,step,'cement')
 for(let i=0;i<2;i++){
  const y=.562-i*.136,z=1.028+.336*i
  box(p,.162,y-.095,z,3.396,.185,.338,step,'cement')
  box(p,.162,y-.017,z+.174,3.413,.043,.027,0x958977)
 }
 for(let x of [-1.481,1.806]){
  for(let z of [.342,1.528]){
   const h=z<1?.692:.289
   post(p,x,h+(z<1?.428:.487),z,.023,.899,steel)
   box(p,x,h+.019,z,.109,.031,.102,steel)
  }
  for(let h of [1.556,.937]){
   beam(p,[x,h,.221],[x,h,.811],.023,steel)
   beam(p,[x,h,.811],[x,h-.301,1.563],.023,steel)
  }
  recordParcel(p,x,.907,.05,1.293,false,2)
 }
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:-1.512,x2:1.847,z1:0,z2:1.542,
  sample:(x,z)=>[z<.854?.4795:z<1.189?.3455:.2095]})
}
