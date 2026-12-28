// Street View source: Adult Education west arcade (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=sJF83Z_9uYOV7juVWIPkMg&heading=3&pitch=6&fov=49.28
// Adult Education wing of Montgomery Hall. Survey heights refer to
// the hall floor. Offset into the Kent datum to keep the low sills level.
{
 const p=group(0,1.2,0,0,euston),save=seed
 seed=305824
 const red=0x9a5442,whiteMetal=0xd5d4ca,sill=0xa3a49c
 const W=376.594,E=392.037,N=198.716,S=232.856,X=(W+E)/2,D=S-N
 const brick=(q,x,y,z,w,h,d)=>box(q,x,y,z,w,h,d,red,'faceBrick')
 // The projecting upper floor crosses seven deep bays. Leave the pier
 // reveals open on both sides, including the slot under the spandrel.
 brick(p,X,6.22,(N+S)/2,E-W,4.796,D)
 brick(p,X,1.87,(N+S)/2,E-W-1.534,4.013,D-.022)
 brick(p,X,1.91,(N+213.72)/2,E-W,4.036,213.72-N)
 box(p,X,8.811,(N+S)/2,E-W+.225,.424,D+.202,whiteMetal,'sheet')
 box(p,X,8.616,(N+S)/2,E-W+.278,.092,D+.257,sill)
 box(p,X,9.033,(N+S)/2,E-W+.258,.075,D+.272,whiteMetal)
 for(let direction of [-1,1]){
  const west=direction<0
  const q=group(west?W:E,0,west?213.72:S,direction*pi/2,p)
  const pitch=(S-213.72)/7
  function glass(x,a,b,z,width,shade,c){
   const y=(a+b)/2,h=b-a
   box(q,x,y,z,width,h,.073,0x222626)
   if(shade){
    const l=h*shade
    box(q,x,b-l/2,z+.046,width-.039,l,.016,c)
    box(q,x,b-l,z+.059,width,.022,.019,0x969383)
   }
   part(q,plane,x,y,z+.074,width-.024,h-.015,1,shade?0x81909e:0x586677,'displayGlass')
  }
  for(let i=0;i<=7;i++){
   const x=i*pitch,base=.32-.24*(west?i:7-i)/7
   const u=x+(i===0?.245:i===7?-.245:0),w=i===0||i===7?.49:.568
   box(q,u,(3.839+base)/2,-.401,w,3.839-base,.856,0x774131,'faceBrick')
   box(q,u,base-.252,-.402,w+.012,.509,.87,0x9f907b,'cement')
   recordParcel(q,u,-.386,w,.862,false,2)
   if(west&&i>=4&&i<=6){
    sign(q,u,1.569,.034,.214,.231,'#954e40',(g,t)=>{
     g.strokeStyle='#fff2e8';g.lineWidth=.012
     g.beginPath();g.arc(.107,.095,.069,0,tau);g.stroke()
     t('P',.107,.098,.103,.106)
     g.beginPath();g.moveTo(.055,.046);g.lineTo(.159,.145);g.stroke()
     t('NO PARKING',.107,.194,.023,.19)
    })
   }
   if(i===7)continue
   const a=x+(i===0?.481:.279),b=x+pitch-(i===6?.481:.279),mid=(a+b)/2,bias=west?0:.182
   box(q,mid,2.062,-.747+bias,b-a,3.597,.129,sill)
   for(let j of [-1,1]){
    const xx=mid+j*(b-a)*.25
    const pane=(b-a)*.5-.056
    glass(xx,.478,2.641,-.651+bias,pane,i===3||i===5?.49:.99,pick([0x858883,0x838581,0x80858b]))
    glass(xx,2.668,3.747,-.651+bias,pane,0)
    for(let h of [1.582,2.654])box(q,xx,h,-.545+bias,(b-a)*.5,.061,.114,sill)
   }
   for(let t of [a,mid,b])box(q,t,2.119,-.573+bias,.069,3.406,.119,whiteMetal)
   box(q,mid,.447,-.569+bias,b-a+.036,.104,.302,sill,'cement')
   box(q,mid,3.803,-.282,b-a,.059,.626,0x72604d)
  }
  // Tall glazed stair and three paired lights over the low connector.
  if(west){
   box(q,-3.192,5.926,.043,5.323,3.181,.156,sill)
   for(let i=0;i<7;i++){
    const u=-5.779+i*.74
    glass(u+.37,4.398,7.421,.082,.669,i%3?.47:.68,0xb4bcba)
    box(q,u,5.918,.172,.1,3.263,.241,whiteMetal)
    for(let y of [5.604,6.386])box(q,u+.369,y,.158,.69,.042,.078,sill)
   }
   box(q,-.599,5.914,.167,.101,3.245,.237,whiteMetal)
  }
  function lights(a,b,count,pattern){
   const w=(b-a)/count
   box(q,(a+b)/2,6.428,.031,b-a+.152,2.014,.109,whiteMetal)
   for(let j=0;j<count;j++){
    const u=a+w*(j+.5),n=pattern[j%pattern.length]
    glass(u,5.506,7.352,.072,w-.063,n,0xa6aba7)
    if(j%2===0)box(q,u,6.151,.167,w-.038,.054,.089,sill)
    box(q,u-w/2,6.42,.152,j%2?.057:.096,1.951,.097,whiteMetal)
   }
   box(q,(a+b)*.5,5.466,.137,b-a+.211,.094,.264,sill)
  }
  if(west)lights(-14.014,-6.38,6,[.61,1,.58,1,.72,.94])
  lights(west?.057:.536,18.667,15,west?[0,.28,.71,.05,.14,.92,.07]:[0,.46,1,.03,.52,.98])
  if(!west){
   box(q,6.421,8.045,.126,.279,.244,.228,iron)
   box(q,6.421,8.046,.243,.171,.138,.046,whiteMetal,'lamp')
  }
 }
 // Behind the east platform the stair has two strips of horizontal
 // panes. The return depth is hidden by the house at 317 Kent.
 const stair=group(E,0,213.85,0,p)
 brick(stair,1.146,4.261,-2.217,2.297,8.573,4.425)
 recordParcel(stair,1.146,-2.217,2.297,4.425,false,2)
 box(stair,1.175,8.406,-2.136,2.532,.692,4.554,whiteMetal,'sheet')
 box(stair,1.007,.655,.041,2.028,1.698,.108,0xc0b5a2,'cement')
 for(let x of [.519,1.529]){
  box(stair,x,4.797,.033,.973,6.543,.058,0x26262b)
  part(stair,plane,x,4.797,.081,.916,6.517,1,0x586b7b,'displayGlass')
  for(let j=0;j<12;j++)box(stair,x,1.533+.547*j,.11,.935,.065,.109,whiteMetal)
 }
 for(let x of [.036,1.021,2.005])box(stair,x,4.779,.093,x===1.021?.224:.104,6.57,.151,whiteMetal)
 box(stair,1.021,2.462,.198,2.162,.199,.498,sill)
 seed=save
}
