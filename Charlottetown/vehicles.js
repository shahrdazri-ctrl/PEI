// Each section is height, half-width, tail Z and hood Z.
const tireGeo=new T.CylinderGeometry(1,1,1,24)
function coach(p,sections,c,m='plain'){
 let g=new T.BufferGeometry(),pts=[],indices=[]
 sections.forEach(([y,w,a,b],i)=>{
 for(let j=0;j<32;j++){
 const u=j*pi/16,k=Math.cos(u),l=Math.sin(u)
 pts.push(w*Math.sign(k)*Math.pow(Math.abs(k),.34),y,(a+b)/2+(b-a)*.5*Math.sign(l)*Math.pow(Math.abs(l),.34))
 if(i){let x=i*32+j,z=i*32+(j+1)%32;indices.push(x-32,x,z,z,z-32,x-32)}
 if(i===sections.length-1&&j>1)indices.push(i*32,i*32+j,i*32+j-1)
 }
 })
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(indices);g.computeVertexNormals()
 part(p,g,0,0,0,1,1,1,c,m)
}
function car(x,s,a,c,suv=0,owner=root){
 let p=group(x,.025,-s,a,owner),height=1.42+suv*.24
 shade(p,0,0,3.65,7.7);shade(p,0,0,2.95,6.37)
 coach(p,[[.18,.8,-2.03,1.99],[.26,.905,-2.2,2.19],[.41,.93,-2.23,2.23]],0x282729)
 coach(p,[[.32,.9,-2.2,2.19],[.47,.94,-2.255,2.24],[.71,.95,-2.23,2.2],[.83,.93,-2.16,2.12],[.92,.91,-2.13,1.44],[.99,.88,-1.88,1.05]],c,'paint')
 const back=suv?-1.63:-1.09
 coach(p,[[.96,.898,-1.91,1.15],[1.06,.871,-1.79,1.04],[height-.06,.717,back,.44]],0x253440,'glass')
 coach(p,[[height-.071,.724,back-.04,.461],[height-.02,.674,back,.368],[height,.59,back+.12,.27]],c,'paint')
 for(let side of [-1,1]){
 for(let [start,end,col,width] of [[1.12,.42,c,.044],[-.21,-.27,iron,.063],[-1.8,back,c,.079]]){
 beam(p,[.865*side,.957,start],[.685*side,height-.04,end],width,col)}
 beam(p,[.889*side,.948,-1.48],[.89*side,.948,.87],.017,0xacb5bd)
 for(let d of [-1.14,-.054])box(p,.953*side,.751,d,.03,.049,.2,0xb5b2ab)
 beam(p,[.82*side,1,.74],[side,1.054,.75],.028,iron)
 box(p,1.01*side,1.059,.76,.179,.123,.235,c)
 for(let j of [-1,1]){
 let z=j*1.4
 for(let [xx,rad,len,co] of [[.88,.36,.214,0x17181a],[.99,.249,.021,0xadaeaf],[1.005,.206,.017,0x3e4147],[1.018,.07,.027,0xa6a9a9]]){
 part(p,tireGeo,side*xx,.36,z,rad,len,rad,co).rotation.z=pi/2}
 for(let k=0;k<5;k++)box(p,side*1.018,.36,z,.02,.437,.029,0xbbbdc2).rotation.x=pi*k/5
 let color=j===1?0xe3edf1:0xa11618
 box(p,side*.555,.708,j*2.179,.398,.13,.087,color).rotation.y=side*j*.21
 box(p,side*.539,.755,j*2.208,.333,.029,.07,j===1?white:0xeb4231).rotation.y=side*j*.21
 }
 box(p,0,.512,side*2.258,.41,.161,.032,0xd9d9ce)
 }
 box(p,0,.682,2.231,.704,.187,.034,0x18191b)
 for(let y of [.628,.692,.746])box(p,0,y,2.255,.68,.009,.01,0x92969b)
 if(suv)for(let x of [-.49,.49])box(p,x,height+.015,-.59,.042,.046,1.62,iron)
 return p
}
