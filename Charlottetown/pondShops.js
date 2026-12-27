// Street View source: Buen Amigo (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=69Yo7MdHymxPmAVvNPgXvw&heading=335&pitch=1&fov=44.87
// The corner is a projecting canopy in a grid of charcoal panels.
// The two heavy pilasters frame separate entrances with a wrap-around
// band of glazing set back underneath.
{
 const p=summerW,save=seed
 seed=430271
 const carbon=0x36373b,smoke=0x4c4c4c,aluminum=0xbabbb3,timber=0xd9a778
 const x1=-115.849,x2=-78.136,hi=53.006
 box(p,(x1+x2)*.5-.823,2.891,33.208,x2-x1-1.996,5.767,36.756,smoke,'tin')
 box(p,-98.234,5.764,33.614,35.854,.123,36.913,0x726f65,'roof')
 // West wing recedes on the Pond side.
 box(p,-119.638,2.486,24.539,7.725,4.936,19.277,0x96958f,'tin')
 box(p,-119.621,4.978,24.531,7.773,.129,19.384,0x7a7772)
 box(p,-115.863,2.962,42.028,.261,5.896,21.137,0x494a4b,'tin')
 const q=group(-81.68,0,hi,0,p)
 panels(q,0,5.084,.064,7.313,3.543,carbon,5,4,'plain',0x1e1f20)
 box(q,0,5.109,-.761,7.343,3.507,1.518,carbon)
 box(q,0,6.892,-.829,7.452,.107,1.751,0x292a2d)
 panels(q,-2.671,1.692,.054,1.969,3.381,carbon,2,4,'plain',0x272928)
 box(q,-2.677,1.692,-.693,1.966,3.344,1.423,carbon)
 box(q,2.259,1.726,-.253,.206,3.479,.193,carbon)
 box(q,.977,3.212,-.647,5.328,.191,1.338,0x514e45)
 for(let z of [-.459,-1.121])for(let x of [-1.056,1.238])post(q,x,3.101,z,.082,.044,0xe1b77e,'lamp')
 arcade(q,1.01,-1.435,5.295,5,[2,3],{base:.211,high:3.023,head:2.368,trim:0xd4d4c7,transom:0x46484b,push:true})
 for(let x of [-.847,1.616,2.801])wallLantern(q,x,3.566,.065)
 for(let x of [.411,-1.509,2.534])gooseneck(q,x,5.836,.117)
 channelLetters(q,.534,5.23,.16,3.876,.536,'PEI LIQUOR','#faf5ed','bold italic',6)
 channelLetters(q,.514,4.071,.169,4.951,.513,'ALCOOL Î.-P.-É.','#fbf5ea','bold italic',5)
 for(let s of [-1,1])box(q,.543+s*.831,4.623,.168,1.086,.024,.04,0xdddcd8)
 post(q,.521,4.638,.18,.154,.031,0xede2de).rotation.x=pi*.5
 // Timber panel courses sit above the black beer, wine and spirits awning.
 const wing=group(-92.014,0,hi,0,p)
 box(wing,0,3.206,-.673,13.435,6.263,1.362,0x93644c)
 for(let j=0;j<36;j++){
  let tone=pick([0xd9aa7c,0xd2a473,0xd4a275,0xdaa87d,0xdeaf84])
  box(wing,0,.207+j*.171,.021,13.431,.163,.046,tone,'wood')
 }
 box(wing,0,6.342,-.119,13.522,.091,.351,carbon)
 box(wing,2.328,1.563,.111,8.639,2.847,.316,0x7e807c,'tin')
 for(let x of [1.369,5.019])arcade(wing,x,.228,2.565,2,[],{base:.837,high:2.961,head:1.071,trim:aluminum,transom:0x48606f})
 slopeAwning(wing,2.367,4.096,.167,8.675,.531,.561,carbon,.317,false)
 for(let [x,t] of [[-.048,'BEER'],[2.251,'WINE'],[4.761,'SPIRITS']])channelLetters(wing,x,3.394,.813,1.044,.194,t,'#eeeade','900',7)
 wallLantern(wing,-4.652,3.786,.061)
 let rear=group(-107.277,0,53.024,0,p)
 box(rear,0,3.067,-.811,17.174,5.894,1.634,0x4d4e4e,'tin')
 box(rear,0,6.063,-.206,17.271,.169,.588,0x464443)
 box(rear,0,.284,.028,17.199,.493,.128,0x838078,'cement')
 for(let x of [-3.926,3.891]){
  wallLantern(rear,x,3.052,.071)
  decal(rear,x,1.889,.083,.329,.412,'P','#eeede6','#af2b33')
 }
 for(let j=0;j<4;j++){
  box(rear,-6.481+j*.361,4.656,.113,.197,.728,.417,0x353738)
  beam(rear,[-6.453+j*.361,1.117,.119],[-6.453+j*.361,5.182,.213],.027,0x282729)
  serviceLine(rear,[-6.481+j*.363,4.842,.322],[-3.863,5.503,.311],.487+.236*j,.025)
 }
 roofPack(rear,1.771,5.897,-4.957,2.237,.947,2.273)
 roofPack(rear,7.922,5.865,-11.635,3.284,1.051,2.794)
 roofPack(rear,17.625,5.896,-6.936,1.581,1.001,1.933)
 // INCLUDE fortyThree
 seed=save
}
