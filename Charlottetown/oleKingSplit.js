// Street View source: Split-level and brick chimney (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gqb5CCB7CtW_t4TIhxYyyw&heading=317&pitch=4&fov=93.01
// The low eave nearly touches the chimney. The overhanging upper room
// ends in a single post ahead of the recessed red-brick entrance. Seven
// multi-view measurements are in survey/oleKing.json, in metres.
{
 const p=euston,save=seed
 seed=375719
 const y0=3.557,front=183.226,back=172.108,corner=74.193,right=79.015
 const q=group(0,0,front,0,p),cream=0xeee9d2,chalk=0xf5f3ee,red=0x984e35
 const siding=(a,b,base,h,offset,c=cream,mat='side')=>{
  const length=front-offset-back
  box(q,(a+b)*.5,(base+h)*.5,-length*.5-offset,b-a,h-base,length,c,mat)
 }
 siding(68.971,corner,.012,1.411,0,0x999286,'cement')
 siding(68.971,corner,1.4,4.344,0)
 siding(corner,78.183,.008,.93,2.057,0x928a78,'cement')
 siding(corner,78.183,.923,y0,2.057,red,'redBlock')
 siding(corner,right,y0,4.346,0)
 box(q,76.616,y0-.026,-1.026,4.852,.091,2.164,0xe4dac8)
 for(let j=0;j<23;j++)box(q,76.618,3.476,-2.017+j*.09,4.751,.023,.014,0xd3cdbb)
 box(q,78.191,1.993,.037,.193,3.176,.219,chalk)
 box(q,78.197,3.436,.027,.236,.111,.257,chalk)
 const run=front-back
 // Raking fascia and a small screened vent below the peak.
 const section=[[68.961,4.334],[76.512,7.301],[79.013,6.317]]
 for(let z of [0,-run]){
  face(q,[[68.972,4.345,z],[76.512,7.301,z],[right,6.317,z],[right,4.346,z]],cream,'side')
  box(q,68.951,2.874,z,.125,2.96,.099,chalk)
  box(q,right,4.978,z,.117,2.884,.092,chalk)
 }
 box(q,74.185,2.227,-.018,.102,2.621,.097,chalk)
 box(q,right,5.251,-run*.5,.037,2.118,run,cream,'side')
 for(let i of [0,1]){
  const [x,y]=section[i],[u,v]=section[i+1]
  const length=Math.hypot(u-x,v-y),inclination=Math.atan2(v-y,u-x)
  const rc=group((x+u)*.5,(y+v)*.5,-run*.5,0,q)
  rc.rotation.z=inclination
  const shift=(i?.327:-.327)
  box(rc,shift,.087,0,length+.736,.18,run+1.019,0x666363,'roof')
  for(let k of [-1,1]){
   box(rc,shift,.021,k*(run*.5+.519),length+.676,.177,.108,chalk)
   box(rc,shift,-.113,k*(run*.5+.261),length+.621,.077,.483,0xe4dec9,'side')
   box(rc,shift,-.054,k*(run*.5+.572),length+.739,.062,.039,0xc7c3b1)
  }
  const edge=(i?1:-1)*(length*.5+.644)
  box(rc,edge,.046,0,.132,.194,run+.963,chalk)
 }
 box(q,76.552,6.904,.052,.239,.292,.102,0x403930)
 for(let j=0;j<5;j++)box(q,76.551,6.775+j*.057,.112,.259,.018,.043,0x756958)
 // Large stack with a narrow difference between the cap and the masonry.
 box(q,70.174,3.846,.309,1.713,7.672,.774,0xae5c42,'redBlock')
 box(q,70.173,7.723,.321,1.953,.187,.99,0xba9e82,'cement')
 for(let u of [70.042,70.529])box(q,u,7.844,.392,.211,.105,.254,0x9d5f4d)
 // Four large lights above the three low basement windows.
 box(q,72.543,3.617,.051,2.727,2.343,.119,chalk)
 for(let k of [-1,1])for(let j of [-1,1]){
  const u=72.539+k*.689
  const y=j>0?4.132:2.862
  box(q,u,y,.134,1.178,j>0?1.311:.759,.073,j<0?0x474c50:0x5c696f,'glass')
  if(j>0){
   const n=k<0?1.149:.694
   box(q,u,4.788-.5*n,.176,1.141,n,.023,k<0?0xd3cdb8:0xe8e8d3)
   box(q,u,4.788-n,.189,1.165,.042,.027,0x9b9b86)
  }
 }
 box(q,72.553,3.263,.173,2.497,.103,.083,chalk)
 for(let j=-1;j<=1;j++){
  const u=72.474+j*.948
  box(q,u,1.198,.045,.979,.626,.082,chalk)
  box(q,u,1.175,.124,.875,.479,.081,0x2d3439,'glass')
 }
 const shutter=0xa85d4b
 function pair(a,u,w,h,z){
  const y=5.457
  box(a,u,y,z,w+.167,h+.157,.096,chalk)
  for(let s of [-1,1]){
   const x=u+s*w*.254
   box(a,x,y,z+.083,w*.436,h,.064,0x43535a,'glass')
   box(a,x,y+.34*h,z+.122,w*.436,h*.302,.035,0x74838a,'glass')
   box(a,x,y+.263*h,z+.149,w*.465,.072,.065,chalk)
   const v=u+s*(w*.5+.295)
   box(a,v,y,z+.046,.303,h+.169,.086,shutter)
   for(let j=-7;j<=7;j++)box(a,v,y+j*h*.066,z+.092,.237,.031,.029,0xbb7660).rotation.x=-.268
  }
 }
 pair(q,76.544,2.019,.929,.082)
 const far=group(right,0,0,pi*.5,q)
 for(let x of [1.519,3.905,6.504,9.016])pair(far,x,1.194,.918,.081)
 drain(far,2.843,6.334)
 const near=group(68.962,0,0,-pi*.5,q)
 powerMeter(near,-.275,1.994,4.291)
 box(near,-5.604,4.013,.357,11.989,.14,.613,0xe2dbc8)
 box(near,-5.627,4.089,.679,12.284,.181,.129,0xece6d9)
 beam(near,[-.732,4.067,.609],[-.446,3.706,.137],.064,white)
 beam(near,[-.446,3.706,.137],[-.446,.324,.137],.062,white)
 beam(near,[-.446,.327,.137],[2.537,.101,.117],.061,white)
 shade(p,73.964,178.051,13.816,14.673)
 seed=save
}
