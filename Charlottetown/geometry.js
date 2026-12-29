const luminaires=[]
function luminaire(p,x,y,z,warm=true){
 // Sample the same height as the light housing while its location
 // file is still known. Some fixtures share a building datum.
 const q=p.localToWorld(v(x,y,z))
 q.y+=terrain.offset(q.x,q.y,q.z,terrain.floor(modelFile))
 luminaires.push([q,warm])
}
// Station distances and lateral displacement in metres from the Queen Street panorama.
const track=[[0,0,5.5],[9.5,-.22,4.9],[19.1,0,4.4],[28.6,.43,4],[38.4,1.26,4.2],[48.2,3.04,4.7],[58.4,4.61,4.7],[68.7,5.06,4.8],[79,4.96,5],[89.2,5.12,5],[99.6,4.04,5.2],[110,4.08,5.8],[120.9,4.18,5.9],[127,4.12,5.78],[130,3.77,5.75],[135,3.45,5.9],[139.7,3.05,5.85],[146,2.21,5.5],[150.1,1.54,5.3],[159.7,.04,5.37],[169,-1.27,5.41],[180,-3.44,4.418]]
function path(s,k=1){let i=1;while(i<track.length-1&&s>track[i][0])i++;let a=track[i-1],b=track[i];return a[k]+(b[k]-a[k])*(s-a[0])/(b[0]-a[0])}
const white=0xf7f5e9,glass=0x405361,wood=0x93765d,iron=0x353839,roof=0x8d9096,stone=0xbab3a7
const root=new T.Group(),cube=new T.BoxGeometry(),plane=new T.PlaneGeometry(),cyl=new T.CylinderGeometry(1,1,1,9),densities=new Map()
function group(x,y,z,rot=0,parent=root){let o=new T.Group();o.position.set(x,y,z);o.rotation.y=rot;parent.add(o);return o}
// INCLUDE districtParts
function part(parent,geo,x,y,z,w,h,d,c,m='plain'){
 return new DistrictPart(parent,geo,x,y,z,w,h,d,c,m)
}
function box(p,x,y,z,w,h,d,c,m){
 if(c===undefined||!Number.isFinite(w+h+d))throw new RangeError('Invalid box in '+modelFile+' near '+[x,y,z])
 let geo=cube
 if((m==='cedar'||m==='tin'||m==='side'||m==='brick'||m==='block'||m==='paintedBlock'||m==='paintedBrick'||m==='faceBrick'||m==='redBlock'||m==='roof'||m==='wood'||(h>=2&&m===undefined))&&Math.max(w*h,h*d,w*d)>4){
 const nx=Math.max(1,Math.ceil(w/1.1)),ny=Math.max(1,Math.ceil(h/.87)),nz=Math.max(1,Math.ceil(d/1.1))
 if(nx*ny+ny*nz+nx*nz>250000)throw new RangeError('Invalid mesh dimensions '+[w,h,d]+' near '+[x,y,z])
 const key=nx+','+ny+','+nz
 if(!densities.has(key))densities.set(key,new T.BoxGeometry(1,1,1,nx,ny,nz))
 geo=densities.get(key)
 }
 return part(p,geo,x,y,z,w,h,d,c,m)
}
function post(p,x,y,z,rad,h,c,m){return part(p,cyl,x,y,z,rad,h,rad,c,m)}
function beam(p,a,b,rad,c){let u=v(...a),w=v(...b),l=w.distanceTo(u);let o=post(p,...u.clone().lerp(w,.5).toArray(),rad,l,c);o.quaternion.setFromUnitVectors(v(0,1,0),w.sub(u).normalize());return o}
function patch(p,x,z,w,d,c,m='road',y=.017){
 let step=m==='grass'?32:10
 let o=part(p,(w>20||d>20)?new T.PlaneGeometry(w,d,Math.ceil(w/step),Math.ceil(d/step)):plane,x,y,z,w>20||d>20?1:w,w>20||d>20?1:d,1,c,m);o.rotation.x=-pi/2;return o
}
function shade(p,x,z,w,d){patch(p,x,z,w,d,0xffffff,'shade',.047)}
function face(p,points,c,m='plain'){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));let ix=[]
 for(let i=2;i<points.length;i++)ix.push(0,i-1,i)
 g.setIndex(ix);g.computeVertexNormals();return part(p,g,0,0,0,1,1,1,c,m)
}
