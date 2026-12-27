// Street View source: Young Street apartments (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=vZqBSnaDggqavGzpxAKIqA&heading=77&pitch=1&fov=100
// Individual bays of the long building. Survey centres x98.44, x108.76
// and x117.04 fix the wall breaks. Balconies are recessed on both floors.
{
 const base=group(106.819,0,8.013,pi,p)
 const dim=.16,front=0xebeae5,flat=0x303238,lime=0x96bd4c,night=0x191c20
 const toLocal=x=>106.819-x
 const depth=14.267
 let a=93.106,b=120.538,w=b-a
 const mid=6.167
 box(base,0,.201,-depth*.5,w,.374,depth,0x988a80,'cement')
 box(base,0,3.247,-depth*.5-.629,w,6.071,depth-1.258,front,'side')
 box(base,0,6.533,-depth*.5,w+1.37,1.222,depth+1.418,flat,'side')
 box(base,0,7.189,-depth*.5,w+1.442,.107,depth+1.472,night)
 box(base,0,5.908,-depth*.5,w+1.231,.135,depth+1.41,0xb28a61,'wood')
 for(let j=0;j<6;j++)box(base,0,5.827,.556-.152*j,w+1.166,.015,.022,0x7a5b3f)
 // Balcony rails have narrow dark caps and glass panels.
 function screen(q,x,y,z,w,theta=0,mid=true){
  let f=group(x,y,z,theta,q)
  for(let u of mid?[-w/2,0,w/2]:[-w/2,w/2])box(f,u,.509,0,.045,1.026,.053,night)
  for(let v of [.074,.989])box(f,0,v,0,w+.055,.045,.056,night)
  box(f,0,.511,0,w-.058,.917,.016,0xa0c2da,'balcony')
 }
 function balcony(q,width=1.988,openLeft=false,openRight=false){
  box(q,0,3.113,-1.206,width,5.722,.154,0xd9d5cb,'side')
  for(let [y,th] of [[.249,.12],[2.999,.296]]){
   box(q,0,y,-.414,width+.04,th,1.714,front)
   let start=y+th*.5
   screen(q,0,start,.403,width-.096)
   for(let s of [-1,1]){
    if(s<0?!openLeft:!openRight)continue
    screen(q,s*(width*.5-.027),start,-.382,1.567,s*pi*.5,false)
    box(q,s*(width*.5-.063),1.644,.304,.103,2.798,.102,front)
   }
   box(q,0,start+1.14,-1.104,.861,2.243,.083,night)
   box(q,0,start+1.136,-1.032,.739,2.031,.073,0x41515e,'glass')
   box(q,-.314,start+1.198,-.961,.039,.351,.061,0xb7ac94)
   box(q,0,start+.479,-.983,.715,.038,.051,night)
   box(q,.74*width*.5,start+.22,-.751,.194,.379,.227,0x687460)
  }
 }
 let areas=[
 [93.106,95,0],[95,96.181,front],[96.181,100.833,flat],[100.833,102.929,front],
 [102.929,105.126,0],[105.126,112.266,0xded8c8],[112.266,115.477,front],
 [115.477,118.639,lime],[118.639,120.538,front],[120.538,122.098,0]]
 for(let [x1,x2,c] of areas){
  let width=x2-x1,center=toLocal((x1+x2)*.5)
  if(!c)balcony(group(center,0,0,0,base),width,x2>=122,x1<94)
  else{
   let material=c===0xded8c8?'block':'side',shift=c===lime?.11:c===flat?.061:c===0xded8c8?-.124:.003
   box(base,center,3.017,-.727+shift,width,5.732,1.464,material==='block'?0xfff8ec:c,material)
   if(c===lime)box(base,center,6.112,.207,width,.489,.102,lime,'side')
  }
 }
 // The charcoal fascia continues across the projecting east balcony.
 box(base,toLocal(121.05),6.497,-depth*.5,2.696,1.331,depth+1.401,flat,'side')
 for(let [x,z,u,h,split] of [[95.622,.021,.852,2.069,1],[98.463,.107,1.786,1.449,2],[101.35,.031,.943,1.098,1],[106.722,-.109,1.687,1.413,2],[110.792,-.113,.887,1.029,1],[113.986,.03,.952,1.07,1],[117.037,.169,1.776,1.494,2],[119.571,.062,.941,2.072,1]]){
  for(let level of [1.592,4.482]){
   const y=level-(h>2?.177:0)
   const q=group(toLocal(x),y,z,0,base)
   box(q,0,0,.04,u+.099,h+.116,.092,night)
   for(let k=0;k<split;k++){
    const v=(k+.5)*u/split-u*.5
    box(q,v,0,.102,u/split-.071,h-.064,.044,pick([0x46515f,0x424450,0x373844]),'glass')
    if(h>1.25){
     box(q,v,-h*.209,.142,u/split-.047,.078,.083,night)
     box(q,v,-h*.362,.139,u/split-.097,h*.219,.023,0x5b7181,'glass')
    }
   }
  }
 }
 // Seen from the gravel drive on Eden through the gap by the garage.
 const south=group(0,0,-depth-.048,pi,base)
 for(let [x,s,c] of [[97.73,3.455,flat],[103.042,3.177,0xeeeae2],[110.221,2.723,lime],[117.719,4.214,flat]]){
  box(south,x-106.819,3.084,.019,s,5.576,.098,c,'side')
 }
 for(let [u,w] of [[94.435,.891],[97.652,1.696],[101.729,1.032],[104.119,.852],[107.263,1.457],[110.266,1.289],[113.771,1.792],[117.32,.848],[119.607,.831]]){
  for(let v of [1.59,4.394])pane(south,u-106.819,v,.142,w,w>1.54?1.359:1.098,w>1.5?2:1,night)
 }
 for(let u of [-7.712,-2.123,6.732])hvac(south,u,.788,.113)
 for(let s of [-1,1]){
  let q=group(s===1?13.741:-13.744,0,-depth*.5,s*pi*.5,base)
  box(q,0,3.217,.147,3.107,6.093,.317,lime,'side')
  for(let u of [-4.108,-.012,4.091]){
   if(!u||Math.abs(u)<.5)door(q,u,.349,.317,night,true)
   else pane(q,u,1.448,.065,1.136,1.388,1,night)
   pane(q,u,4.456,.346,1.129,1.482,1,night)
  }
  for(let u of [-3.089,-1.829,2.022])hvac(q,u,.795,.346)
  for(let y of [.244,3.012]){
   box(q,-6.24,y,.235,1.981,.19,1.672,front)
   screen(q,-6.24,y+.089,1.063,1.951)
   screen(q,-7.193,y+.089,.416,1.314,pi*.5,false)
  }
 }
 for(let x of [108.354,109.489]){
  let k=toLocal(x)
  hvac(base,k,.843,-.088)
  post(base,k,2.959,.013,.043,5.448,0xe5e2d9)
 }
 for(let x of [96.673,100.311,116.943])gooseneck(base,toLocal(x),2.86,.167)
 for(let j=0;j<9;j++)plant(p,105.842+j*.752,7.473+range(-.296,.297),range(.34,.536),range(.522,.943),pick([0x4e6027,0x4c4d24,0x525939]))
 floweringBorder(p,[[105.271,7.122],[108.354,7.49],[110.479,7.257]],.057,.583,0x34502d,[0xd0cde4,0x894754,0xce6681])
 apronLot(p,94.182,126.562,23.87,29.865,0xb6aeab,'lot',.024)
 park(p,96.112,26.514,pi,0x3e414c,0)
 park(p,115.381,26.134,0,0x90806c,1)
 park(p,118.17,26.085,0,0x2c2d30,1)
 apronLot(p,122.676,123.717,10.5,24.017,0xbeb5a7,'cement',.033)
 for(let k of [92.601,122.616]){
  box(p,k,.137,8.382,.084,.279,1.44,0xeeeeee)
  box(p,k,1.684,8.294,.096,2.93,.104,0xf0f0ed)
 }
 for(let j=0;j<2;j++)box(p,121.25+j*.3,3.665,8.289,.281,.455,.513,j?0x4a668c:0xcaa175)
 for(let k=0;k<4;k++)box(p,93.559,.951,13.151+k*.27,.108,1.867,.195,0x9baeab)
 for(let j of [96.658,98.491,116.947,119.433])box(p,j,.261,7.958,.122,.243,.14,0x9d988d)
}
