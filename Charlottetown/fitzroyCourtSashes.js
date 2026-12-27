// Street View source: Side view of the two window bays (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=119&pitch=4&fov=32.23
// The three ground lights on each side share one broad white frame.
// Each blind stops at its own height within the reveal.
{
 function frame232(parent,x,y,w,h,levels,attic=false){
  const b=group(x,y,.043,0,parent)
  const interior=w-.149,glassHeight=h-.172,panes=levels.length
  const step=interior/panes
  box(b,0,h*.5,-.007,w+.078,h+.052,.11,alum)
  box(b,0,h*.5,.061,w,h,.094,trim)
  box(b,0,h*.5,.119,interior+.037,glassHeight+.037,.051,0x8f958e)
  box(b,0,.022,.133,w+.176,.074,.209,white)
  box(b,0,h-.014,.123,w+.085,.057,.146,white)
  for(let i=0;i<panes;i++){
   const u=(i-(panes-1)*.5)*step
   const pane=group(u,h*.5,.143,0,b)
   box(pane,0,0,0,step-.051,glassHeight,.034,attic?0x666c70:pick([0x5c645e,0x454c4b,0x60686a]),'glass')
   const drop=levels[i]*glassHeight
   if(drop>.034){
    box(pane,0,(glassHeight-drop)*.5,.021,step-.049,drop,.021,attic?0xe4e0d1:pick([0xd6d3c7,0xc7c6bb,0xd7d8d5]))
    box(pane,0,glassHeight*.5-drop,.043,step-.041,.036,.033,alum)
    for(let k=.036;k<drop-.014;k+=.057)box(pane,0,glassHeight*.5-k,.036,step-.06,.011,.016,0xb1b4ac)
   }
   for(let s of [-1,1])box(pane,s*(step-.023)*.5,0,.043,.029,glassHeight+.023,.041,white)
   if(!attic){
    box(pane,0,-.059,.057,step-.032,.057,.061,trim)
    box(pane,0,-.077,.084,step-.042,.016,.036,alum)
   }
  }
 }
 frame232(projecting,.635,2.598,2.471,1.517,[.27,.63,.54])
 frame232(q,3.466,2.607,2.632,1.504,[.45,.39,.71])
 frame232(q,.009,5.582,1.503,.928,[.55,.313],true)
}
