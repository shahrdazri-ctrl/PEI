// Street View source: The balcony above the garage (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=3&pitch=5&fov=43.35
// The balcony has an open light lattice in three unequal bays, a
// short return and a taller privacy screen on the lane side.
{
 const black=0x363639,paint=0xe3e3df
 const foot=3.687,left=-2.586,right=1.177,edge=.945
 const rails=(p,marks,z,bottom,height,mat=paint,step=.166)=>{
  const a=marks[0],b=marks.at(-1),y=bottom+height
  for(let x of marks){
   box(p,x,(y+bottom)*.5,z,.067,height+.021,.085,black)
   box(p,x,y+.009,z,.088,.021,.106,iron)
  }
  box(p,(a+b)*.5,y,z,b-a+.114,.065,.117,black)
  box(p,(a+b)*.5,bottom+.017,z,b-a+.109,.098,.101,black)
  box(p,(a+b)*.5,y+.034,z,b-a+.137,.02,.126,0x55534e)
  for(let i=1;i<marks.length;i++){
   shopLattice(p,marks[i-1]+.021,marks[i]-.021,bottom+.057,height-.082,z,mat,step)
  }
 }
 const width=right-left
 box(terrace,(left+right)/2,foot-.077,-.303,width+.124,.157,2.552,0x696057,'wood')
 box(terrace,(left+right)/2,foot-.063,edge+.01,width+.166,.148,.114,0x353538,'wood')
 for(let i=0;i<26;i++){
  box(terrace,left+(i+.5)*width/26,foot,-.288,width/26-.006,.03,2.411,0x807b70,'wood')
 }
 rails(terrace,[left,-1.232,-.147,right],edge,foot,.981)
 const end=group(right,0,edge,pi*.5,terrace)
 rails(end,[0,.941],0,foot,.971)
 const side=group(left,0,edge,pi*.5,terrace)
 rails(side,[0,.61,1.359,2.444],0,foot,1)
 rails(side,[.579,1.269,1.793,2.451],0,foot+1.016,.979,0xd1d2c9,.119)
 box(side,1.017,5.188,-.033,.757,.942,.014,0xc1bfb7,'wood')
 for(let i=0;i<14;i++){
  box(side,.614+.052*i,5.208,-.046,.014,.917,.021,0xb2b1ab)
 }
}
