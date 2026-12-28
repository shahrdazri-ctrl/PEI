// Street View source: Silver tanks across the lot (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=259&pitch=2&fov=83.37
// Two high vessels and the shorter rear cylinder. Centre rays through the visible crowns
// and footings agree better than the outlines on the overlapping side.
{
 const annex=group(227.709,0,95.862,-.132,p)
 box(annex,2.507,4.264,-2.556,5.024,6.995,5.077,0xd6dde4)
 rib(annex,0,5.026,1.073,7.815,0xe4e6e9,.089)
 const flank=group(5.023,0,0,pi/2,annex)
 rib(flank,0,5.521,1.068,7.773,0xcbd4e0,.087)
 flashing(annex,0,5.029,7.958)
 flashing(flank,0,5.536,7.948)
 box(annex,2.509,.526,-2.699,5.037,1.097,5.442,0x928170,'cement')
 box(flank,2.169,1.98,.061,1.003,1.893,.104,0x848995)
 box(flank,2.171,1.977,.127,.908,1.784,.032,zinc)
 for(let i=0;i<3;i++)box(flank,1.863,.784-i*.143,.334+i*.274,1.607,.249,.363,0x7f7872,'cement')
 for(let x of [1.113,2.599]){
  for(let z of [.19,.982])post(flank,x,1.209,z,.023,1.379,zinc)
  for(let h of [1.307,1.863])beam(flank,[x,h,.124],[x,h,.998],.021,zinc)
 }
 const upper=group(219.527,0,91.57,-.011,p)
 box(upper,4.271,7.293,-4.033,8.609,13.669,7.995,0x963638)
 rib(upper,0,8.633,7.685,14.014,0xa03537)
 flashing(upper,0,8.644,14.227)
 const vent=group(8.634,0,0,pi/2,upper)
 rib(vent,0,7.993,7.162,14.053,0x872f32)
 flashing(vent,0,7.997,14.231)
 box(vent,1.464,13.104,.014,2.076,1.136,.043,0x352a32)
 for(let j=0;j<9;j++)box(vent,1.464,12.608+j*.124,.048,2.035,.056,.059,0x4e4044)
 box(p,221.767,6.999,94.15,12.613,4.597,5.048,0x953a3e)
 const shoulder=group(215.503,0,96.722,0,p)
 rib(shoulder,0,12.584,5.652,9.198,0xa33f43,.174)
 flashing(shoulder,0,12.611,9.422)
 pipe(shoulder,[[7.626,6.469,.098],[12.277,6.469,.098],[12.277,8.902,.098],[12.642,8.902,.098]],.057,rubber)
 for(let [x,z,r,h] of [[230.342,88.591,1.944,14.839],[230.879,84.317,1.936,14.633],[226.725,76.755,1.834,12.239]]){
  const tank=group(x,0,z,0,p)
  recordParcel(tank,0,0,r*1.809,r*1.809)
  const drum=(y1,y2,b,t,c)=>part(tank,new T.CylinderGeometry(t,b,y2-y1,64,6),0,(y1+y2)/2,0,1,1,1,c,'sheet')
  drum(.628,.951,r+.086,r+.086,0x797573)
  drum(.938,1.46,r-.01,r,0x8e949e)
  drum(1.453,h-.208,r,r,0xd7dee5)
  drum(h-.208,h,r,.266,0xd9dfe3)
  drum(h,h+.061,.28,.28,zinc)
  pipe(tank,[[r*.639,3.124,r*.764],[r*.941,3.011,r*.401],[r+.079,2.999,.018],[r+.051,2.98,-.557]],.044,0x838a92)
  for(let y of [1.506,2.917,5.812,8.766,11.665,h-.215])
   drum(y,y+.024,r+.012,r+.012,y<4?0x919ca7:0xc2ccd3)
  for(let i=0;i<12;i++){
   const a=i*pi/6
   box(tank,Math.sin(a)*r,1.224,Math.cos(a)*r,.106,.585,.095,0xb1bdc6).rotation.y=a
  }
  pipe(tank,[[r,3.054,-.626],[r+.089,3.052,-.616],[r+.117,2.946,.232],[r+.136,1.642,.244],[r+.507,1.616,.269]],.041,0x65707b)
  post(tank,r+.446,1.688,.27,.114,.029,0x434950)
 }
}
