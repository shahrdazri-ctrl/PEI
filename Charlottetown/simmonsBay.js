// Street View source: Angled window bay facing Weymouth (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lQ7CRjtYJs4on9Fjsnx2jQ&heading=49&pitch=8.5&fov=36.41
{
 // Broad centre with two narrow angled lights. The canted reveals are
 // visible from both sides of the trunk which masks the first floor.
 const p=group(183.283,1.2,0,-pi/2,euston)
 function panel(a,b,d,e,x,w,blind){
  const q=group(a,0,d,-Math.atan2(e-d,b-a),p)
  const width=Math.hypot(e-d,b-a)
  const uv=(x-a)*width/(b-a),panes=w>1.1?[1,1]:[1]
  simmonsWall(q,0,width,4.553,14.304,[[5.759,2.654,[[uv,w,panes,blind]]],
   [9.911,2.662,[[uv,w,panes,blind.map(t=>t-.143)]],true]])
  simmonsBand(q,0,width,9.042)
  simmonsBand(q,-.041,width+.041,14.36,.192,.243)
  box(q,width/2,2.065,-.228,width,4.99,.462,0x9a8572,'cement')
  box(q,width/2,14.215,-.421,width,.133,.821,0x736961)
  recordParcel(q,width/2,-.226,width,.457)
 }
 panel(335.367,338.287,0,0,337.007,1.364,[1.619,1.627])
 panel(338.287,339.854,0,.712,339.124,.997,[1.632])
 panel(339.854,341.58,.712,.712,340.685,1.411,[1.62,1.617])
 panel(341.58,343.127,.712,0,342.232,1.008,[1.626])
 panel(343.127,346.287,0,0,344.379,1.411,[1.593,1.614])
 for(let x of [338.243,343.157])simmonsPier(p,x,.564,4.79,14.326)
 // Return to the long side on Weymouth. A narrow drain and the crest
 // over a blind arch lie between the bay and a single pair of sashes.
 const q=group(193.969,1.2,335.37,pi,euston)
 const w=10.686
 simmonsWall(q,0,w,4.481,14.313,[[5.851,2.617,[[1.074,1.369,[1,1],[1.61,1.61]]]],
  [9.965,2.667,[[1.074,1.369,[1,1],[1.644,1.613]]],true]])
 box(q,w/2,1.869,-.225,w,5.236,.45,0x93806d,'cement')
 simmonsBand(q,0,w,9.027,.281)
 simmonsBand(q,0,w+.051,14.351,.192,.241)
 for(let x of [3.092,8.017])simmonsPier(q,x,.719,4.773,14.307)
 simmonsArch(q,5.536,1.62,9.195)
 // The bottom of the elbow just clears the toe of the return.
 // This wing has a separate datum 359 mm below the main hall.
 post(q,9.431,4.603,.132,.119,.873,iron)
 for(let h of [4.475,4.954])post(q,9.431,h,.132,.129,.041,0x29262a)
 beam(q,[9.431,4.972,.132],[9.431,5.046,.077],.113,iron)
 beam(q,[9.431,5.046,.077],[9.431,5.046,-.006],.108,iron)
 recordParcel(q,9.431,.132,.253,.253,false,2)
 const c=group(10.592,12.166,.043,.724,q)
 box(c,0,0,.139,.174,.271,.139,0xeee9de)
 box(c,0,-.107,.167,.246,.074,.277,0xb3b1a9)
 recordParcel(q,w/2,-.177,w,.354)
}
