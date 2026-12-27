 for(let s of [-1,1]){
  const side=s>0?'L':'R',hipX=s*.091*wide
  const thigh=joint('thigh.'+side,[hipX,.929,0],hips)
  const calf=joint('shin.'+side,[hipX,.499,.006],thigh)
  const shoe=joint('ankle.'+side,[hipX,.077,0],calf)
  const upper=joint('upper_arm.'+side,[.209*wide*s,1.377,.009],chest)
  const fore=joint('forearm.'+side,[.235*wide*s,1.075,.004],upper)
  const hand=joint('wrist.'+side,[.239*wide*s,.827,.022],fore)
  const slimming=parka?.883:1
  // A single surface spans thigh and calf. Pinch and crease the fabric around the knee.
  let pantProfile=[
   [.094,.052,.062,.004,calf,.638],[.113,.061,.071,.008,calf,.928],
   [.124,.062,.072,.009,calf,.947],[.142,.058,.067,.008,calf,.726],
   [.155,.063,.07,-.003,calf,1.077],[.178,.056,.064,-.002,calf,.89],
   [.233,.055,.064,-.007,calf],[.321,.068,.079,-.012,calf,1.036],
   [.38,.072,.08,-.007,calf],[.441,.067,.072,.002,[calf,thigh,.12],.921],
   [.46,.065,.073,.002,[calf,thigh,.19],.793],[.471,.068,.081,.01,[calf,thigh,.316],.957],
   [.502,.074,.078,.013,[calf,thigh,.47]],[.528,.072,.079,.01,[calf,thigh,.67],.968],
   [.554,.075,.086,.009,[calf,thigh,.851],1.024],[.581,.071,.081,.007,thigh,.812],
   [.609,.074,.082,.004,thigh],[.706,.087,.099,.002,thigh,1.036],
   [.79,.089,.098,-.003,thigh],[.845,.082,.099,-.011,[thigh,hips,.217],.906],
   [.88,.079,.11,-.014,[thigh,hips,.428],.771],[.93,.077,.106,-.011,[thigh,hips,.845],.583]
  ]
  loft(thigh,trousers,pantProfile.map(([y,w,d,z,b,k])=>[y,w*slimming,d*slimming,hipX,z,b,k]),14,0,
    (x,z,y,u,f,k,a)=>{
     let m=Math.sin(y*134+u*2.812+f*1.61+s)*Math.sin(a*3.7+17*y)
     return [x+.003*m,z+.004*m,k*(.939+.067*m+.068*f)]
    })
  cord(calf,colour(trousers,.64),pantProfile.map(([y,w,d,z,b])=>[hipX+s*w*slimming,y,z,.0023,b]),.002,2,4)
  // Heel cup, sculpted toe, raised outsole and lacing. Foot pivots above the sole.
  const sole=style===2?0x403d39:0xd2cec3
  const outShape=(x,z,y,u,f,k)=>[x+f*s*.006,z,k*(1+.064*f)]
  loft(shoe,sole,[[.002,.053,.112,hipX,.034],[.008,.061,.14,hipX,.048],[.024,.064,.151,hipX,.055],
   [.032,.064,.153,hipX,.055],[.039,.057,.145,hipX,.053,shoe,.715]],16,0,outShape)
  loft(shoe,sneakers,[[.028,.061,.15,hipX,.056],[.053,.06,.151,hipX,.056],
   [.067,.058,.14,hipX,.048],[.078,.058,.121,hipX,.033],[.11,.056,.091,hipX,.007],
   [.136,.058,.067,hipX,-.011],[.151,.052,.061,hipX,-.016],[.152,.035,.04,hipX,-.01,shoe,.381]],16,0,outShape)
  for(let k=0;k<4;k++){
    let y=.08+.01*k,z=.149-.014*k
    cord(shoe,sole,[[hipX-.026,y,z-.012],[hipX,y+.004,z+.003],[hipX+.024,y+.008,z-.02]],.0024,2)
  }
  cord(shoe,colour(sole,.903),[[hipX+.051*s,.059,.129],[hipX+.061*s,.054,.051],[hipX+.054*s,.094,-.027]],.006,1)
  const shift=.231*wide*s
  const sleeve=[
   [.811,.043,.047,shift,.016,fore,.715],[.825,.047,.054,shift,.017,fore,1.04],
   [.867,.047,.053,shift,.015,fore,.967],[.876,.053,.06,shift,.014,fore,.807],
   [.927,.058,.067,shift,.012,fore],[1.015,.067,.077,shift,.005,fore],
   [1.046,.065,.07,shift,.003,[fore,upper,.154],.875],
   [1.069,.068,.077,shift,.001,[fore,upper,.376]],[1.09,.067,.072,shift,.004,[fore,upper,.771],.922],
   [1.118,.07,.075,shift,.008,upper],[1.161,.071,.078,shift,.007,upper],
   [1.228,.076,.082,shift,.008,upper],[1.307,.077,.088,.221*s*wide,.008,upper],
   [1.369,.079,.09,.213*s*wide,.004,[upper,chest,.112]],
   [1.409,.067,.081,.206*s*wide,.008,[upper,chest,.27]],
   [1.438,.041,.052,.193*s*wide,.011,[upper,chest,.421]],[1.449,.011,.019,.176*s*wide,.01,chest]
  ]
  loft(upper,coat,puffer?padded(sleeve,.947,1.344,.081):sleeve,12,0,(x,z,y,u,q,k,a)=>{
   const w=.00376*Math.sin(y*59+u*2.98+q*2+s)
   return [shift+(x-shift)*slimming+w*u,z+w*q,k*(.962+w*14)]
  })
  loft(fore,colour(coat,.513),[[.808,.043,.048,shift,.018],[.821,.048,.054,shift,.017],[.846,.046,.054,shift,.017]],12,1)
  // Softly closed hand with separately tapered fingers and thumb.
  const palm=.232*s*wide
  loft(hand,complexion,[[.718,.014,.026,palm,.029],[.733,.023,.038,palm,.024],
   [.757,.026,.042,palm,.023],[.801,.024,.032,palm,.016],[.83,.031,.034,palm,.017]],10,0)
  for(let k=0;k<4;k++){
   let z=.057-k*.021
   const tip=.673+.012*Math.abs(k-1.199)
   cord(hand,complexion,[[palm,.744,z,.011],[palm-.002*s,.711,z+.001,.0104],
    [palm-.016*s,tip+.013,z+.008,.0097],[palm-.032*s,tip,z+.013,.0076]],.01,1,7)
  }
  cord(hand,complexion,[[palm,.781,.046,.019],[palm-.017*s,.751,.074,.015],[palm-.023*s,.722,.074,.011]],.012,1,7)
  limbs.push({s,hip:joints[thigh],knee:joints[calf],ankle:joints[shoe],arm:joints[upper],elbow:joints[fore],hand:joints[hand]})
 }
