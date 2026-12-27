// Street View source: 43 Pond Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=KT8NR2aRgg2o-wFNNwjdBQ&heading=335&pitch=5&fov=87.27
// The long axis of the premises is skewed by 2.4 degrees relative
// to Summer. Use a separate transform so the paint follows the doors.
{
 const q=group(-78.105,0,53.019,pi*.5+.0436,p)
 box(q,26.073,2.449,-1.284,30.164,4.891,2.331,0x767373,'tin')
 box(q,21.678,4.898,-1.233,39.262,.155,2.614,0x838484)
 panels(q,5.729,5.112,.063,11.471,3.498,carbon,7,4,'plain',0x27272c)
 box(q,5.783,5.076,-.541,11.581,3.518,1.09,carbon)
 box(q,5.739,6.887,-.457,11.577,.112,1.282,carbon)
 arcade(q,5.751,-1.251,8.689,8,[1,2],{high:3.194,head:2.309,trim:0xc3c2ba})
 for(let x of [3.435,7.32,11.061])box(q,x,1.644,.049,.167,3.324,.222,0x252528)
 channelLetters(q,5.612,4.647,.12,10.664,.736,'PEI LIQUOR    •    ALCOOL Î.-P.-É.','#e6dfd6','bold italic',4)
 for(let u of [2.279,5.45,9.347])gooseneck(q,u,5.513,.167)
 box(q,22.452,3.297,-.079,21.863,6.183,.206,0x925f42,'wood')
 for(let i=0;i<36;i++)box(q,22.421,.229+i*.171,.039,21.891,.167,.065,pick([0xce9566,0xc58960,0xc38864,0xd49b70]),'wood')
 box(q,22.455,6.368,-.213,22.023,.13,.642,carbon)
 box(q,20.112,1.766,.092,17.351,3.442,.192,0x777878,'tin')
 for(let x of [13.756,20.203,26.173])arcade(q,x,.216,4.263,3,[],{base:.837,high:3.266,head:1.112,trim:aluminum})
 slopeAwning(q,20.141,4.242,.163,17.278,.584,.683,carbon,.362,false)
 for(let [x,t] of [[14.746,'BEER'],[20.266,'WINE'],[25.318,'SPIRITS']])channelLetters(q,x,3.467,.917,1.291,.232,t,'#e9e8e5','900',6)
 wallLantern(q,31.056,3.946,.157)
 panels(q,37.387,2.552,.121,7.961,4.979,carbon,5,4,'plain',0x282830)
 arcade(q,37.129,.141,5.368,4,[],{base:.287,high:3.556,head:2.353,trim:aluminum,tint:0x869393,transom:0x525662})
 box(q,37.049,4.328,.213,2.528,.982,.174,0x202226)
 channelLetters(q,37.049,4.476,.312,1.074,.489,'43','#faf2de','900',5)
 channelLetters(q,37.037,4.087,.312,1.855,.303,'Pond Street','#e5ddd1','700')
 // The Summer wall and canopy lights continue around the corner
 const f=group(41.135,0,0,pi*.5,q)
 box(f,22.151,2.468,-1.859,44.315,4.816,3.722,0xaeada8,'tin')
 box(f,22.162,4.948,-1.891,44.412,.143,4.072,0xa7a7a4)
 box(f,.656,2.467,.033,1.365,4.819,.179,0x46484c,'tin')
 box(f,22.141,.158,.042,44.251,.291,.143,0x908370,'cement')
 for(let [x,w] of [[30.269,.893],[40.617,1.646]]){
  box(f,x,1.171,.023,w+.144,2.202,.104,0x555452)
  box(f,x,1.132,.112,w,2.109,.1,0xb4b2a9,'tin')
  box(f,x-.328,.974,.151,.101,.166,.194,0x62584b)
  if(w>1)box(f,x,1.189,.186,.031,2.014,.017,0x595752)
 }
 for(let x of [3.845,12.481,21.451,30.281,40.613]){
  box(f,x,3.413,.106,.355,.379,.19,0x343430)
  box(f,x,3.412,.221,.227,.241,.115,0xe7d4ae,'lamp')
 }
 for(let x of [2.046,8.881,14.765,19.934,25.153,30.27,36.124,40.639,43.123]){
  box(f,x,1.965,.191,.343,.523,.038,0xece6d9)
  decal(f,x,2.001,.214,.251,.189,'P','#efe4d1','#ad2c31')
  for(let j=0;j<3;j++)box(f,x,1.884-j*.042,.216,.24,.022,.018,0xa34e4e)
 }
 decal(f,21.473,2.834,.127,.916,.583,'NOTICE','#eee9de','#8b3831')
 // Stops are stepped to follow the slope. The space in front of
 // each of the service doors is hatched all the way to the aisle.
 let yellow=0xe6b651
 apronLot(f,-2.024,44.846,.019,7.881,0xe2d4c5,'lot',.025)
 stallRow(f,.052,2.982,15,2.809,5.773,0,yellow)
 for(let i=0;i<15;i++){
  const u=.052+2.809*(i+.5)
  if([10,14].includes(i)){
   for(let k=0;k<5;k++)patch(f,u,1.056+1.192*k,2.755,.11,yellow,'plain',.044)
  }else box(f,u,.157,.293,2.417,.24,.311,0x938573,'cement')
 }
 for(let [i,tone,k,a] of [[0,0x25272d,3,.053],[1,0x313439,1,-.1],[2,0x252831,0,.09],[3,0x333447,0,.052],[4,0x1e3539,3,.057],[9,0x254990,3,-.074]])park(f,1.441+i*2.809,3.014,i===9?a:pi+a,tone,k)
 apronLot(p,-125.043,-62.307,3.959,53.254,0xc8bdb2,'washed',.0188)
 apronLot(p,-125.044,-62.02,52.991,61.613,0xc3aea0,'washed',.0212)
 apronLot(q,-1.328,43.173,-.311,2.182,0xd2beac,'cement',.134)
 box(q,20.886,.086,2.171,44.629,.141,.151,0xb5aa96,'cement')
 box(q,42.886,.251,-.166,3.611,.463,.139,0xb9ae9a,'cement')
 box(q,43.608,.233,1.003,.237,.432,2.363,0xbdb2a3,'cement')
 stallRow(q,1.127,5.053,14,2.81,5.731,0,0xd4b16e)
 park(q,14.029,5.097,3.201,0x282932,0)
 apronLot(p,-115.873,-77.481,52.977,54.568,0xc9b59f,'cement',.136)
 stallRow(p,-115.733,57.761,12,2.884,6.142,0,0xd9b262)
 park(p,-89.968,57.491,3.004,0x2c3749,1)
 for(let [x,z] of [[-78.594,57.614],[-72.589,52.122]]){
  patch(p,x,z,1.468,1.682,0x4474aa,'plain',.045)
  for(let i=0;i<13;i++){
   let a=2.471+i*.372,b=a+.375
   ribbon(p,x+.336*Math.cos(a),z+.336*Math.sin(a),x+.336*Math.cos(b),z+.336*Math.sin(b),.081,0xf4eddd,'plain',.051)
  }
  post(p,x-.107,.052,z-.43,.114,.009,0xe6e6db)
  pavedPath(p,[[x-.109,z-.296],[x-.074,z+.056],[x+.326,z+.056],[x+.447,z+.334]],.082,0xf3edda,'plain',.052)
 }
 apronLot(p,-76.539,-70.126,54.728,61.293,0x8b964c,'grass',.118)
 box(p,-76.529,.085,58.021,.156,.154,6.713,0xc4b9a8,'cement')
 box(p,-73.269,.088,54.781,6.624,.147,.166,0xb7b0a7,'cement')
 plant(p,-73.621,57.194,.973,4.157,0x839535)
}
