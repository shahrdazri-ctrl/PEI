// Street View source: Camper at the yellow arch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=AmgRchtqZ5VCTk6T0TWsxA&heading=226&pitch=-19&fov=87.76
// The parked camper has a very short bonnet and a white lifting roof.
// The near panorama duplicates the front hub at a seam. The oblique
// photos show one front axle and one rear axle, with different rims.
{
 const p=weymouth,save=seed
 seed=392314
 const q=group(-175.283,.035,-3.557,-pi*.5-.012,p)
 q.scale.set(.949,.97,.906)
 const paint=0x653f32,bright=0x795243,dark=0x242324,steel=0x969a9f,window=0x394e56,cap=0xd5d8da
 parkCustom(q,'Pop-top camper',1.813,4.527,2.162,paint)
 shade(q,0,0,3.073,5.948);shade(q,0,0,2.811,5.117)
 box(q,0,.407,.029,1.609,.243,4.236,0x332c29)
 box(q,0,.97,0,1.796,.724,4.521,paint)
 box(q,0,1.499,-.216,1.663,.68,3.947,paint)
 // Recesses in the skirt over the tires and a rounded leading corner.
 for(let [a,b] of [[-2.245,-1.625],[-.826,.808],[1.641,2.193]])box(q,0,.489,(a+b)*.5,1.777,.346,b-a,paint)
 const outline=[[-2.248,1.067],[-2.24,1.323],[-2.089,1.796],[-2.031,1.876],[1.74,1.874],[1.841,1.826],[2.254,1.271],[2.241,1.073]]
 for(let s of [-1,1]){
  const x=.897*s
  face(q,outline.map(([z,y])=>[x,y,z]),paint)
  for(let i=1;i<outline.length;i++){
   let [z,y]=outline[i-1],[w,h]=outline[i]
   face(q,[[x,y,z],[x,h,w],[.813*s,h,w],[.813*s,y,z]],bright)
  }
  for(let [z,len,y] of [[.003,4.524,1.061],[.004,4.478,1.124],[-.015,1.594,.536]]){
   box(q,x,y,z,.023,.026,len,y>1.09?bright:0x422b25)
  }
  const side=group(.904*s,0,0,s*pi*.5,q)
  for(let [u,w,curtain] of [[-1.311,1.061,1],[-.127,1.077,2],[.948,.728,0]]){
   const a=-s*u,b=1.497
   box(side,a,b,.001,w,.551,.036,dark)
   box(side,a,b,.026,w-.049,.509,.026,window,'glass')
   if(curtain)for(let k=0;k<13;k++){
    if(curtain===2&&k>3&&k<9)continue
    let v=w*(k-6)/14
    box(side,a+v,1.502,.046,w*.074,.441,.012,pick([0x6d7b79,0x82928f,0x637572,0x485e5b])).rotation.z=-v*.096
   }
   for(let d of [-1,1]){
    box(side,a,b+d*.245,.071,w-.044,.019,.021,steel)
    box(side,a+d*(w*.5-.022),b,.073,.018,.491,.022,steel)
   }
   if(curtain===2)box(side,a,b,.08,.017,.482,.015,steel)
  }
  face(side,[[-1.339*s,1.227,0],[-1.339*s,1.765,0],[-1.735*s,1.765,0],[-2.064*s,1.227,0]],window,'glass')
  beam(side,[-1.735*s,1.776,.009],[-2.088*s,1.227,.009],.018,steel)
  box(side,-1.324*s,1.497,.017,.018,.521,.021,dark)
  box(side,-.478*s,.873,.015,.012,.586,.017,0x3f2924)
  box(side,-.679*s,1.082,.036,.198,.036,.042,dark)
  box(side,-.667*s,1.092,.062,.143,.012,.019,steel)
  box(side,1.949*s,1.544,.021,.177,.448,.031,dark).rotation.z=-s*.156
  for(let j=-5;j<=5;j++)box(side,(1.948+.006*j)*s,1.544+.036*j,.045,.161,.009,.014,0x474244)
  box(side,1.992*s,.618,.031,.131,.053,.028,0xc23c25)
  beam(side,[-1.776*s,1.266,0],[-1.843*s,1.396,.201],.022,dark)
  box(side,-1.83*s,1.441,.197,.087,.153,.192,dark)
  box(side,-1.785*s,1.441,.199,.017,.114,.151,0x75828a,'glass')
  for(let t of [-1,1]){
   const z=t*1.222,o=group(x*.881,.326,z,0,q)
   part(o,new T.TorusGeometry(.241,.093,9,26),0,0,0,1,1,1.294,0x201f20).rotation.y=pi*.5
   post(o,0,0,0,.222,.196,0x282629).rotation.z=pi*.5
   post(o,.106*s,0,0,.168,.033,t>0?steel:0x363434).rotation.z=pi*.5
   post(o,.13*s,0,0,t>0?.141:.067,.031,t>0?0x969d9d:0x292828).rotation.z=pi*.5
   for(let i=0;i<15;i++){
    const a=i*tau/15
    post(o,.122*s,.186*Math.cos(a),.186*Math.sin(a),.014,.029,0x141415).rotation.z=pi*.5
   }
   for(let j=1;j<=16;j++){
    const at=n=>[s*.121,.394*Math.sin(n*pi/16),.421*Math.cos(n*pi/16)]
    beam(o,at(j-1),at(j),.023,0x453833)
   }
  }
 }
 post(q,.951,1.192,-.193,.066,.045,0xa3aba6).rotation.z=pi*.5
 for(let z of [-.226,-.488])box(q,.911,.908,z,.046,.106,.124,0x1a1a1c)
 const nose=group(0,1.509,2.052,0,q)
 nose.rotation.x=-.574
 box(nose,0,0,0,1.748,.769,.081,0x312a27)
 box(nose,0,0,.047,1.658,.693,.039,window,'glass')
 for(let u of [-.449,.36])beam(nose,[u-.291,-.316,.079],[u+.119,-.212,.079],.016,dark)
 box(q,0,.946,2.27,1.712,.272,.087,dark)
 for(let j=0;j<7;j++)box(q,0,.834+.034*j,2.317,1.228,.015,.013,0x393535)
 for(let s of [-1,1]){
  post(q,.707*s,.957,2.333,.104,.038,steel).rotation.x=pi*.5
  post(q,.707*s,.957,2.361,.083,.023,0xcccab3,'lamp').rotation.x=pi*.5
  box(q,.776*s,.715,2.264,.133,.077,.031,0xd27f36)
  box(q,.742*s,.709,-2.284,.24,.139,.05,0x8d281d)
  box(q,.742*s,.758,-2.307,.24,.031,.014,0xbd622a)
  box(q,0,.467,2.263*s,1.861,.108,.147,0x413939)
  box(q,0,.463,2.329*s,1.837,.038,.048,steel)
 }
 box(q,0,.69,2.267,.62,.104,.036,0x2d2b2a)
 const tail=group(0,1.526,-2.202,0,q)
 tail.rotation.x=.179
 box(tail,0,0,0,1.694,.616,.067,paint)
 box(tail,0,0,-.042,1.596,.559,.037,dark)
 box(tail,0,0,-.068,1.503,.497,.022,window,'glass')
 beam(tail,[.113,-.198,-.102],[-.394,-.069,-.111],.015,0x242427)
 box(q,0,1.874,-.139,1.83,.067,3.902,0x382928)
 box(q,0,1.96,-.157,1.773,.139,3.777,cap)
 box(q,0,2.044,-.156,1.673,.063,3.682,0xe8e6de)
 box(q,0,2.073,.733,1.762,.101,.029,0x252526)
 box(q,0,2.105,.172,.483,.077,.409,0x3c4245)
 box(q,0,2.149,.172,.521,.035,.444,steel)
 const spot=new T.CircleGeometry(1,9)
 for(let j=0;j<23;j++){
  const x=range(.974,1.273),z=range(-1.98,1.741),w=range(.023,.09)
  const s=part(q,spot,x,.005,z,w,w*range(.513,1.15),1,pick([0x786f69,0x796a63,0x5e5653]),'road')
  s.rotation.x=-pi*.5
 }
 park(p,-170.278,-3.581,-pi*.5+.018,0x889297,3)
 seed=save
}
