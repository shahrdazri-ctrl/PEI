// Street View source: Nine panes round the dairy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9oR8POMUqjdVvnjG2jcdRg&heading=341&pitch=12.5&fov=80.22
// The two bands of glass turn the corner in nine chords. The returns at
// both ends are nearly straight. Measured joints in the Euston frame
// run from the vent on Fitzroy towards the striped wall on Weymouth.
{
 const p=euston
 const rail=0xc7cdd1,shadeRail=0x848d99,trim=0xe4e5e5
 const edge=[[174.194,111.475],[173.145,111.45],[172.04,111.413],
  [170.995,111.22],[170.042,110.75],[169.248,110.063],
  [168.669,109.178],[168.33,108.154],[168.207,107.111],[168.218,106.068]]
 const origin=[174.105,106.001]
 for(let j=0;j<9;j++){
  const [x,z]=edge[j+1],[u,v]=edge[j]
  const w=Math.hypot(u-x,v-z),angle=Math.atan2(z-v,u-x)
  const s=group((x+u)*.5,0,(z+v)*.5,angle,p)
  recordParcel(s,0,-.499,w+.074,1.026,j===4)
  const point=(x,y,z)=>[x,y,z]
  const q=(t,y)=>point(t[0],y,t[1])
  for(let [y,c] of [[.935,0x969082],[4.733,0x8d9197],[6.262,0x8b8e94],[10.163,0x84888c]]){
   face(p,[q(origin,y),q(edge[j+1],y),q(edge[j],y)],c)
  }
  // The concrete upstand shows through below the silver sill.
  box(s,0,.434,-.128,w+.045,1,.249,0x555867,'cement')
  box(s,0,.935,-.03,w+.031,.096,.162,shadeRail)
  box(s,0,.983,.019,w+.012,.036,.083,trim)
  box(s,0,10.174,-.06,w+.026,.165,.217,rail)
  box(s,0,10.253,.018,w+.018,.052,.139,shadeRail)
  box(s,0,10.276,.021,w+.026,.03,.155,trim)
  // The two sections of coloured backing are separate folded sheets.
  const red=[0xd13d49,0xd0424b,0xd4404b,0xd53742,0xd43844,0xd73641,0xce323c,0xce303b,0xc6313c][j]
  for(const [a,b] of [[.994,1.972],[4.668,6.396]]){
   const y=(a+b)/2
   box(s,0,y,-.086,w-.012,b-a,.155,0x642333)
   box(s,0,y,-.005,w-.064,b-a-.056,.034,red,'sheet')
   box(s,0,a+.032,.011,w-.077,.012,.015,0xf17773)
   box(s,0,b-.039,.011,w-.075,.02,.017,0x9c2733)
  }
  // Visible through the clear panes are the horizontal blinds, the
  // ceiling grid and a small section of the central partition.
  for(const [bottom,top,lo,hi] of [[1.97,4.668,2.613,4.053],[6.398,10.117,7.357,9.322]]){
   const upper=bottom>6
   const back=upper?.665:.492
   const mid=(bottom+top)/2
   const panes=[bottom,lo,hi,top]
   box(s,0,mid,-back,w+.009,top-bottom+.02,.04,upper?0x213347:0x202f39)
   box(s,0,top-.065,-.338,w,.074,.563,0x869daa)
   box(s,0,bottom+.008,-.237,w,.055,.518,0xa7b4bd)
   if(upper){
    for(const k of [-.362,0,.362])box(s,k,top-.119,-.323,.014,.02,.544,0xbfced4)
    box(s,0,top-.11,-.349,w,.016,.022,0xa7bdcc)
    if(j>=4)box(s,.274,mid,-.502,.092,top-bottom,.105,0x859ca8)
   }
   if(j<4||j===6||(!upper&&j===4)){
    const drop=upper?[2.9,2.865,2.84,1.104,0,0,.357][j]:[2.572,2.57,2.568,2.548,1.357,0,.54][j]
    box(s,0,top-drop*.5,-.181,w-.068,drop,.015,upper?0x697f90:0x436478)
    for(let f=.037;f<drop;f+=.058){
     box(s,0,top-f,-.159,w-.092,.011,.031,upper?0x8a9ca7:0x69879b).rotation.x=-.422
    }
    box(s,0,top-drop,-.161,w-.08,.033,.037,0x82959d)
   }
   for(let k=0;k<3;k++){
    const h=panes[k+1]-panes[k],y=panes[k]+h/2
    part(s,plane,0,y,.001,w-.039,h-.012,1,upper?0x24618d:0x2d5f78,'displayGlass')
   }
   for(let y of [lo,hi]){
    box(s,0,y,-.018,w-.026,.057,.127,shadeRail)
    box(s,0,y,.045,w-.027,.043,.031,rail)
   }
   for(let y of [bottom,top]){
    box(s,0,y,-.026,w+.007,.065,.13,shadeRail)
    box(s,0,y,.038,w,.041,.042,trim)
   }
  }
  box(s,0,6.397,.017,w+.004,.136,.084,rail)
  box(s,0,6.34,.052,w,.018,.023,shadeRail)
  for(const side of (j===0?[-1,1]:[-1])){
   const x=side*w/2
   box(s,x,5.566,-.033,.106,9.218,.211,shadeRail)
   box(s,x,5.568,.052,.069,9.226,.092,rail)
   box(s,x+.013,5.574,.098,.033,9.215,.008,trim)
   for(let y of [1.947,4.695,6.376,10.109])box(s,x,y,.101,.063,.013,.011,0x898d95)
  }
 }
 // Powder-coated louvre, fitted below and across the first two panes.
 const vent=group(173.428,.702,111.479,-.024,p)
 box(vent,0,0,0,.885,.452,.084,0xb3bcc6)
 box(vent,0,0,.042,.78,.381,.022,0x3f454f)
 for(let j=-1;j<=1;j++)box(vent,0,j*.127,.066,.798,.059,.104,0xc7ccd0).rotation.x=.471
 for(let i=0;i<26;i++){
  const x=-2.342+.026*i+.082*Math.sin(2.81*i)
  const s=group(174.138+x,.84+.051*Math.cos(i*.81),111.468+x*.036,-.035,p)
  box(s,0,0,0,.015+i%4*.013,.013+(i*i%9)*.009,.018,0x9a9a9c)
 }
}
