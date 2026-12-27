// Street View source: No. 26 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=S6IwPFGIbs2PrCUTnpzXqw&heading=315&pitch=-1&fov=100
import * as T from 'three'
const $=id=>document.getElementById(id), pi=Math.PI, tau=pi*2, v=(...p)=>new T.Vector3(...p)
let seed=2612
const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296), range=(a,b)=>a+r()*(b-a),pick=a=>a[Math.floor(r()*a.length)]
const scene=new T.Scene(), camera=new T.PerspectiveCamera(62,1,.065,760),renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
document.body.prepend(renderer.domElement)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
scene.fog=new T.FogExp2(0xcddbe4,.0057)
scene.add(new T.HemisphereLight(0xe3efff,0xcbb797,1.95))
const sun=new T.DirectionalLight(0xffedd1,1.95)
sun.position.set(-57,95,-54);sun.target.position.z=-85;scene.add(sun,sun.target)
sun.castShadow=true;sun.shadow.mapSize.set(3072,3072)
Object.assign(sun.shadow.camera,{left:-108,right:108,top:95,bottom:-95,near:1,far:240})
sun.shadow.normalBias=.04;sun.shadow.bias=-.00015
function texture(size,draw){
 const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size)
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
}
function noise(g,n,rough=32){
 g.fillStyle='#ededed';g.fillRect(0,0,n,n)
 for(let k=1;k<=64;k*=2){
  for(let i=0;i<n;i+=k)for(let j=0;j<n;j+=k){
   g.fillStyle='rgba(14,12,10,'+r()*rough/(k===1?200:880)+')';g.fillRect(i,j,k,k)
  }
 }
}
const maps={grass:texture(512,(g,n)=>{noise(g,n,65)
for(let i=0;i<41000;i++){g.fillStyle=pick(['#33370c44','#fcee8a55','#60711d33','#ece6aa44']);g.fillRect(r()*n,r()*n,1,range(1,5))}}),
road:texture(512,(g,n)=>{noise(g,n,62)
for(let k=0;k<25;k++){let x=r()*n,y=r()*n;g.beginPath();g.moveTo(x,y)
for(let i=0;i<12;i++)g.lineTo(x+=range(-5,7),y+=range(-2,6));g.strokeStyle='#342a2224';g.lineWidth=r();g.stroke()}}),
side:texture(512,(g,n)=>{noise(g,n,10);for(let i=0;i<n;i+=32){const grad=g.createLinearGradient(0,i,0,i+32);grad.addColorStop(0,'#43382da0');grad.addColorStop(.13,'#534b412a');grad.addColorStop(1,'#ffffff40');g.fillStyle=grad;g.fillRect(0,i,n,32)}}),
roof:texture(512,(g,n)=>{noise(g,n,40);for(let y=0;y<n;y+=24)for(let x=-24*r();x<n;x+=48){g.fillStyle='rgba(25,22,20,'+r()*.23+')';g.fillRect(x,y,48,24);g.fillStyle='#15131655';g.fillRect(x,y,48,2)}}),
shade:texture(128,(g,n)=>{const a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'#191812b0');a.addColorStop(.55,'#19181260');a.addColorStop(1,'#19181200');g.fillStyle=a;g.fillRect(0,0,n,n)})}
const sky=new T.Mesh(new T.SphereGeometry(350,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 p;
float h(vec2 a){return fract(sin(dot(a,vec2(17.2,83.9)))*3452.32);}
float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 d=normalize(p);vec2 a=d.xz/max(.12,d.y+.04)*2.;float c=0.;float b=.55;
for(int i=0;i<7;i++){c+=b*n(a);a=a*2.06+9.;b*=.5;}
vec3 s=mix(vec3(.86,.9,.94),vec3(.245,.53,.78),pow(max(0.,d.y),.48));
gl_FragColor=vec4(mix(s,vec3(.99,.985,.985)-max(c-.63,0.)*.36,smoothstep(.33,.63,c)),1.);}`}))
scene.add(sky)
// Station distances and lateral displacement in metres from the Queen Street panorama.
const track=[[0,0,5.5],[9.5,-.22,4.9],[19.1,0,4.4],[28.6,.43,4],[38.4,1.26,4.2],[48.2,3.04,4.7],[58.4,4.61,4.7],[68.7,5.06,4.8],[79,4.96,5],[89.2,5.12,5],[99.6,4.04,5.2],[110,3.5,5.6],[120.9,1.61,5.7],[130,3.15,5.8],[139.7,2.72,5.6],[150.1,1.62,5.5],[159.7,-.24,5.5],[169,-1.3,5.4],[176,-2,5.4]]
function path(s,k=1){let i=1;while(i<track.length-1&&s>track[i][0])i++;let a=track[i-1],b=track[i];return a[k]+(b[k]-a[k])*(s-a[0])/(b[0]-a[0])}
const white=0xf7f5e9,glass=0x405361,wood=0x93765d,iron=0x353839,roof=0x53565c,stone=0xbab3a7
const root=new T.Group(),cube=new T.BoxGeometry(),plane=new T.PlaneGeometry(),cyl=new T.CylinderGeometry(1,1,1,9),batches={}
function group(x,y,z,rot=0,parent=root){let o=new T.Group();o.position.set(x,y,z);o.rotation.y=rot;parent.add(o);return o}
function part(parent,geo,x,y,z,w,h,d,c,m='plain'){
 let o=group(x,y,z,0,parent);o.scale.set(w,h,d);o.userData={geo,c,m};return o
}
function box(p,x,y,z,w,h,d,c,m){return part(p,cube,x,y,z,w,h,d,c,m)}
function post(p,x,y,z,rad,h,c){return part(p,cyl,x,y,z,rad,h,rad,c)}
function beam(p,a,b,rad,c){let u=v(...a),w=v(...b),l=w.distanceTo(u);let o=post(p,...u.clone().lerp(w,.5).toArray(),rad,l,c);o.quaternion.setFromUnitVectors(v(0,1,0),w.sub(u).normalize());return o}
function patch(p,x,z,w,d,c,m='road',y=.017){
 let o=part(p,plane,x,y,z,w,d,1,c,m);o.rotation.x=-pi/2;return o
}
function shade(p,x,z,w,d){patch(p,x,z,w,d,0xffffff,'shade',.047)}
function face(p,points,c,m='plain'){
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));let ix=[]
 for(let i=2;i<points.length;i++)ix.push(0,i-1,i)
 g.setIndex(ix);g.computeVertexNormals();part(p,g,0,0,0,1,1,1,c,m)
}
function label(p,x,y,z,w,h,str,bg,fg){
 const map=texture(256,(g,n)=>{g.fillStyle=bg;g.fillRect(0,0,n,n);g.fillStyle=fg;g.font='bold 150px Arial';g.textAlign='center';g.fillText(str,128,182,235)})
 const mesh=new T.Mesh(plane,new T.MeshBasicMaterial({map}));mesh.position.set(x,y,z);mesh.scale.set(w,h,1);p.add(mesh);labels.push(mesh);return mesh
}
const labels=[]
function finish(){
 root.updateMatrixWorld()
 const pos=v(),normal=v(),nm=new T.Matrix3(),col=new T.Color()
 root.traverse(o=>{
 const {geo:g,c,m}=o.userData;if(!g)return
 const b=batches[m]??={pos:[],norm:[],uv:[],color:[],ix:[]},start=b.pos.length/3
 nm.getNormalMatrix(o.matrixWorld);col.set(c)
 for(let i=0;i<g.attributes.position.count;i++){
 pos.fromBufferAttribute(g.attributes.position,i).applyMatrix4(o.matrixWorld)
 normal.fromBufferAttribute(g.attributes.normal,i).applyNormalMatrix(nm)
 b.pos.push(pos.x,pos.y,pos.z);b.norm.push(normal.x,normal.y,normal.z)
 let a=m==='grass'||m==='road'?1:.74+.26*Math.min(1,Math.max(0,pos.y)/1.4)
 b.color.push(col.r*a,col.g*a,col.b*a)
 if(m==='shade')b.uv.push(g.attributes.uv.getX(i),g.attributes.uv.getY(i))
 else if(m==='side')b.uv.push((pos.x+pos.z)/3,pos.y/2.05)
 else {let scale=m==='roof'?3.2:5;b.uv.push(pos.x/scale,pos.z/scale)}
 }
 if(g.index)for(let j of g.index.array)b.ix.push(j+start);else for(let j=0;j<g.attributes.position.count;j++)b.ix.push(j+start)
 })
 for(let [m,b] of Object.entries(batches)){
 const g=new T.BufferGeometry();for(let [key,arr,size] of [['position',b.pos,3],['normal',b.norm,3],['color',b.color,3],['uv',b.uv,2]])g.setAttribute(key,new T.Float32BufferAttribute(arr,size))
 g.setIndex(b.ix)
 let sh=m==='shade'
 const mat=sh?new T.MeshBasicMaterial({map:maps.shade,transparent:true,depthWrite:false}):new T.MeshLambertMaterial({vertexColors:true,map:maps[m]||null,side:T.DoubleSide})
 let mesh=new T.Mesh(g,mat);mesh.receiveShadow=!sh;mesh.castShadow=!sh&&m!=='grass'&&m!=='road';scene.add(mesh);delete batches[m]
 }
 labels.forEach(o=>scene.attach(o));root.clear()
}
patch(root,0,-73,900,920,0xa8b065,'grass',0)
for(let s=0;s<176;s++){
 let left=k=>path(k)-path(k,2)/2,right=k=>path(k)+path(k,2)/2
 let a=left(s),b=right(s),c=left(s+1),d=right(s+1)
 face(root,[[a,.032,-s],[c,.032,-s-1],[d,.032,-s-1],[b,.032,-s]],0xa29c99,'road')
 for(let side of [-1,1])for(let i=0;i<9;i++)patch(root,(side<0?a:b)+range(-.12,.12),-s-r(),range(.05,.34),range(.06,.45),pick([0x99948a,0xa39378,0xafa286]),'road',.024+r()*.006)
}
patch(root,0,6,210,12.2,0x938f8d)
for(let z of [-.68,12.7])patch(root,0,z,165,1.45,0xd5cdc1,'road',.021)
patch(root,0,-.6,5,1.9,0x98918d,'road',.026)
patch(root,-40,6,73,.13,0xffcc4a,'plain',.04)
for(let i=0;i<13;i++)patch(root,-2.45,.3+i*.93,2.5,.45,white,'plain',.041)
patch(root,0,32,180,34,0x908f91)
for(let i=-15;i<=15;i++)patch(root,i*2.8,19,.09,5,0xe5ce79,'plain',.032)

// Local facades face +Z. Right-hand houses have their +X axes toward Queen.
function home(s,x,side=1,angle=0){return group(x,0,-s,-side*pi/2+angle)}
function pane(p,x,y,z,w=1,h=1.38,split=1,trim=white,grid=false){
 box(p,x,y,z,w+.14,h+.14,.085,trim)
 box(p,x,y,z+.048,w,h,.04,0x292e32)
 for(let i=0;i<split;i++){
 let a=x-w/2+w*(i+.5)/split,d=w/split
 box(p,a,y,z+.079,d-.064,h-.065,.02,pick([glass,0x52626a,0x485762,0x394348]))
 box(p,a,y+h*.26,z+.091,d-.07,h*.42,.012,pick([0x64747a,0x849095,0x61717a]))
 if(i)box(p,a-d/2,y,z+.09,.066,h,.045,trim)
 if(grid)for(let j of [-1,1]){box(p,a+d*j/6,y,z+.11,.016,h,.015,white);box(p,a,y+h*j/4,z+.11,d,.017,.015,white)}
 }
 box(p,x,y,z+.106,w,.045,.038,trim);box(p,x,y-h/2-.065,z+.04,w+.21,.06,.2,trim)
}
function door(p,x,y,z,c=white,dark=false){
 box(p,x,y+1.04,z,1.1,2.16,.11,white);box(p,x,y+1,z+.06,.94,2.04,.06,c)
 box(p,x,y+1.32,z+.1,.68,1.04,.05,dark?iron:glass);box(p,x,y+1.32,z+.13,.68,.034,.015,c)
 box(p,x,y+.41,z+.1,.75,.58,.03,c);post(p,x+.38,y+.93,z+.17,.048,.1,0x8a6933)
 box(p,x,y,z+.08,1.04,.05,.35,stone)
}
function walls(p,w,d,h,c,base=.24){
 box(p,0,base/2,-d/2,w,base,d,stone);box(p,0,(h+base)/2,-d/2,w,h-base,d,c,'side')
 for(let x of [-w/2,w/2])for(let z of [-d,0])box(p,x,h/2,z,.11,h,.12,white)
 shade(p,0,-d/2,w*1.6,d*1.6)
 box(p,0,h-.04,.015,w+.15,.18,.13,white)
}
function gable(p,w,d,h,rise,c,col=roof,profile){
 let pts=profile||[[-w/2,0],[0,rise],[w/2,0]]
 for(let z of [0,-d])face(p,pts.map(([x,y])=>[x,h+y,z]),c,'side')
 for(let i=1;i<pts.length;i++){
 let [a,b]=pts[i-1],[u,l]=pts[i],angle=Math.atan2(l-b,u-a),len=Math.hypot(l-b,u-a)
 if(a===u){box(p,a,h+Math.max(b,l)/2,-d/2,.08,Math.max(b,l),d,c,"side");continue;}let o=group((a+u)/2,h+(l+b)/2,-d/2,0,p);o.rotation.z=angle
 box(o,0,.05,0,len+.23,.17,d+.58,col,'roof')
 for(let z of [-1,1])box(o,0,.005,z*(d/2+.29),len+.22,.19,.07,white)
 }
 for(let x of [-1,1])box(p,x*(w/2+.1),h,-d/2,.144,.18,d+.54,white)
}
function house(p,w,d,h,rise,c,cross=false,col=roof,base=.24){
 walls(p,w,d,h,c,base)
 if(cross)gable(group(-w/2,0,-d/2,-pi/2,p),d,w,h,rise,c,col)
 else gable(p,w,d,h,rise,c,col)
}
function deck(p,x,w,y,depth,c=wood,rail=true,n=3){
 box(p,x,y-.105,depth/2,w,.2,depth,c)
 for(let j=0;j<n;j++){let h=y*(1-j/n);box(p,x,h/2,depth+.15+.3*j,w-.14,h,.31,c)}
 for(let a of [-1,1]){
 let xx=x+a*(w/2-.06)
 box(p,xx,y/2,.95*depth,.11,y,.11,c)
 if(!rail)continue
 for(let j=0;j<=10;j++)box(p,xx,y+.4,j*depth/10,.055,.8,.05,c)
 for(let j of [.1,.82])box(p,xx,y+j,depth/2,.115,.09,depth+.13,c)
 }
 shade(p,x,depth,w*1.65,depth*2.6)
}
function chimney(p,x,y,z,h=1){
 box(p,x,y,z,.5,h,.48,0xa34f39);box(p,x,y+h/2,z,.56,.1,.54,0x814333)
 for(let i=.1;i<h;i+=.115)box(p,x,y+h/2-i,z,.508,.012,.49,0xce9680)
}
function drain(p,x,h){post(p,x,h/2,.13,.049,h,white);beam(p,[x,.25,.13],[x,.08,.48],.053,white)}
function fence(p,x,z,x2,z2,h=1,c=wood){
 let n=Math.ceil(Math.hypot(x2-x,z2-z)/.16)
 for(let i=0;i<=n;i++){let a=i/n;box(p,x*(1-a)+x2*a,h*.5,z*(1-a)+z2*a,.09,h+r()*.048,.09,c)}
 for(let y of [.25,.78])beam(p,[x,h*y,z],[x2,h*y,z2],.052,c)
}
// 26 — asymmetric roof, short rear slope and narrow side entry
const blue=0xadc6dc, porch=0x918373
let h=home(125.83,15.28,1,.12);h.scale.set(.89,.92,.89)
walls(h,8.05,8.7,3.26,blue,.29)
let side=group(-4.025,0,-4.35,-pi/2,h)
gable(side,8.7,8.05,3.26,2.34,blue,0x53565b,[[-4.35,0],[-4.35,2.56],[-1.78,2.32],[4.35,0]])
for(let x of [-2.41,2.21])pane(h,x,2.03,0,.83,1.57)
door(h,-.16,.58,0,0xf5eddc,true);deck(h,-.52,2.97,.51,1.37,porch,true,2)
box(h,-.15,.525,.56,1,.027,.58,0x393c42)
for(let x of [-1.94,.9])box(h,x,.77,1.37,.13,1.26,.13,porch)
box(h,-1.08,2.15,.09,.39,.185,.21,0x76909b);box(h,-1.08,2.27,.12,.44,.05,.23,iron)
box(h,-.99,2.74,.12,.11,.21,.18,0x75552b)
label(h,-.77,2.54,.077,.23,.15,'26','#b3cadd','#292b33')
for(let x of [-3.93,3.93])drain(h,x,3.25)
for(let x of [3.39,3.56])post(h,x,.66,.08,.035,.45,iron)
chimney(h,.92,4.87,-3.55,1.02)
let entry=group(4.025,0,-4.35,pi/2,h)
pane(entry,-.95,1.98,0,.86,1.42);pane(entry,2.19,1.98,0,.86,1.42)
door(entry,.28,.83,0,blue);deck(entry,.28,1.38,.82,.94,0x93b8d6,true,4)
box(entry,.1,4.54,.04,.54,.4,.06,white);box(entry,.1,4.54,.08,.47,.31,.045,iron)
post(entry,-2.4,2.12,.12,.035,4.25,iron);box(entry,-2.4,1.65,.12,.23,.35,.17,0x777673)
box(h,-3.33,.26,.49,.42,.39,.11,0xe39a2d)
for(let x of [-3.45,-3.21])beam(h,[x,.39,.49],[x+.12,1.34,.23],.022,iron)
beam(h,[-3.33,1.34,.23],[-3.09,1.34,.23],.025,iron)
for(let i=0;i<41;i++){let t=i/40;patch(h,-.52-t*t*2.55,1.85+t*10.62,.67,.34,0xc9b49a,'road',.019+i*.00004)}
for(let i=0;i<60;i++)patch(h,6.75+Math.sin(i*.113)*.46,-12+i*.433,2.78,.42,0xc7ad91,'road',.012+i*.00005)
// Queen Street corner and three rows of apartments
let corner=home(17.6,3.55)
house(corner,14.7,8.7,3.35,2.58,0xf0e4c9,true,0x665e58)
for(let x of [-4,2.1]){
 pane(corner,x,1.93,0,2.58,1.42,3)
 for(let a of [-1,1])box(corner,x+1.57*a,1.91,.07,.36,1.63,.08,0x92594e)
 let d=group(x,0,-1.48,0,corner);house(d,2.72,2.85,4.98,.8,0xf2e1c9);pane(d,0,4.34,0,1.2,.84)
}
for(let a of [-1,1]){
 let p=group(7.35*a,0,-4.35,a*pi/2,corner)
 pane(p,.35,4.39,0,.92,1.13);door(p,.98,.8,0);pane(p,-1.25,1.8,0,2,1.19,3)
 deck(p,.65,3.45,.78,1.34,stone);box(p,0,3.08,.68,7.3,.17,1.83,0x7d6c59)
 if(a===1)chimney(p,-2.7,3.36,0,6.6)
}
patch(root,8,-30,8,9,0x995648);fence(root,3.48,-24,3.58,-36,.91,0xa39885)
let shed=home(34.4,6.7);house(shed,4,4,2.4,.75,white,true);door(shed,0,.05,0)
function row(s,x,w,c,type){
 let p=home(s,x,type===3?1:-1,type===3?.128:0)
 house(p,w,9.3,type===3?7.55:6.04,2.5,c,true,roof,type===3?.97:.15)
 let units=type===3?6:4
 for(let i=0;i<units;i++){
 let a=(i+.5)*w/units-w/2,j=i%2?-1:1,b=type===3?1.04:.16
 let doorX=a+j*1.8
 door(p,doorX,b,0);pane(p,a-j*.9,b+1.24,0,type===2?1:1.82,1.36,type===2?1:2,white,type===1)
 pane(p,a-j*.9,b+4.27,0,type===2?1:1.82,1.36,type===2?1:2,white,type===1)
 if(type===3){
 deck(p,doorX,1.76,1.03,1.52,wood,true,5)
 let top=group(doorX,0,1.77,0,p);gable(top,2,1.76,3.53,.77,c)
 for(let a of [-.77,.77])box(p,doorX+a,2.25,1.43,.11,2.56,.11,wood)
 }else if(type===1)deck(p,doorX,1.52,.16,.69,wood,false,1)
 else for(let a=0;a<7;a++)patch(p,doorX,.45+a*.78,.64,.6,stone)
 if(i%2===0)drain(p,a-w/units/2+.16,5.93)
 }
 if(type===3){
 let proj=group(w/2+.83,0,-6.77,pi/2,p)
 house(proj,3.34,1.04,7.28,1.36,c,false,roof,.95)
 for(let y of [2.4,5.44])pane(proj,0,y,0,.86,1.38)
 }
 let end=group(type===3?w/2:-w/2,0,-4.65,type===3?pi/2:-pi/2,p)
 if(type===3){for(let x of [-2,1.6])for(let y of [2.37,5.4])pane(end,x,y,0,.93,1.52)}
 else if(type===1)pane(end,0,1.5,0,1,.85)
}
row(37.1,-2.87,28.1,0xdeb981,1)
row(80.8,-3.7,30.1,0xeaddca,2)
row(151.7,7.3,36,0xb5afb0,3)
patch(root,-9,-13,15.2,20,0x898888)
patch(root,-8,-62,22,4.1,0x878485);patch(root,-7,-99,23,4.4,0x898686)
let hall=home(115,-10.1,-1);house(hall,23,26,8.33,5.7,0xede5d5)
door(hall,-3.6,1.04,0);deck(hall,-3.6,3.12,1,1.27,wood);box(hall,-3.6,3.7,.9,4,.19,2,roof)
patch(root,-5.5,-111,15.3,12,0xa8988e)
patch(root,-2.37,-154,9.55,44,0x898888);patch(root,4,-131,10,4.4,0x8c8986)
let dark=home(48.7,20);house(dark,8.7,9,3,1.16,0x46484a);pane(dark,1,1.8,0,2.4,1.45,2)
patch(root,13,-45,16,11,0x817f80)
let barn=home(56.9,14.88)
walls(barn,6.6,12,3.02,0xd4e4ef)
gable(barn,6.6,12,3.02,2.65,0xd4e4ef,0x666b70,[[-3.3,0],[-2,2.11],[0,2.81],[2,2.11],[3.3,0]])
pane(barn,-.76,1.73,0,1.44,1.37,2);pane(barn,0,4.24,0,1.14,1.11)
door(barn,2.11,.5,0);deck(barn,2.11,1.46,.5,1.15,white,true,2)
fence(barn,3.55,-12,3.55,8.8,.82,0x99927c);chimney(barn,-.64,5.34,-6,1.47)
patch(root,17,-63,21,3.99,0xb8a797)
let cottage=home(70.7,15.61);house(cottage,8.55,13,3.45,2.63,white,false,0x565965)
chimney(cottage,-1,5.66,-5,1.8);pane(cottage,0,4.63,0,.53,.66)
let veranda=group(.65,0,2.33,0,cottage);house(veranda,6.51,2.31,3.24,.65,white,true)
for(let x of [-2.3,-.18,2.5])pane(veranda,x,2.04,0,.62,1.75,1,iron)
door(cottage,-3.31,.65,0);deck(cottage,-3.31,1.62,.64,2.65,wood)
patch(root,17,-78,21,3.5,0x898684)
let garden=home(87,15.8)
house(garden,9,13,3.25,1.99,white,true,0x959797)
for(let x of [-2.55,2.55])pane(garden,x,1.82,0,1.67,1.42,2)
deck(garden,0,8,.64,3,wood,false)
box(garden,0,2.95,1.72,8.1,.26,3.65,0xdfbfae)
for(let x of [-3.74,-1.23,1.23,3.74]){post(garden,x,1.79,3,.048,2.29,wood);box(garden,x,1.8,3,.43,2.21,.18,0xf1dfcf)}
fence(garden,-3.92,3.12,3.92,3.12,1.41)
patch(root,20,-96.8,28,4,0x807d7e);patch(root,21,-101,30,4,0xb49f8c)
let garage=home(100,33);house(garage,7,8,3.47,1.29,0x86a899);box(garage,0,1.47,0,3.2,2.87,.16,white,'side')
let mint=home(108.17,12.85);house(mint,8.89,14.2,3.3,1.88,0xd4e4cc,false,0x9cabb0)
pane(mint,-2,1.91,0,1.95,1.39,2);door(mint,.51,.6,0);deck(mint,-1.08,5,.55,2.9,iron)
fence(mint,-3.59,2.92,.71,2.92,1.4,iron);chimney(mint,-.95,4.94,-7,1.25)
let back=home(138,29.8);house(back,11,12,6.84,3.5,0xe8d4ac);chimney(back,-1.7,9.84,-4,2.04);for(let x of [-3,0,3])for(let y of [2,5])pane(back,x,y,0,1.52,1.59,2)
for(let [x,s] of [[-21,15],[-29,49],[-25,82],[34,36],[38,66],[44,143],[29,9]]){
 let p=home(s,x,Math.sign(x));house(p,19,11,8,2,pick([0xabc2d4,0xd9cabc,0xdfdcc7]),true)
 for(let i=-8;i<=8;i+=3.2)for(let j=1.6;j<8;j+=2.75)pane(p,i,j,0,1.33,1.37,2)
}
function bin(x,s,c=pick([0x3a563b,0x35383d])){
 let p=group(x,0,-s,range(-.3,.3))
 box(p,0,.53,0,.54,.94,.58,c);box(p,0,1.01,0,.619,.09,.69,c)
 box(p,0,1.07,-.3,.66,.07,.08,iron);shade(p,0,0,1.4,1.38)
 for(let a of [-1,1])post(p,a*.27,.125,-.24,.119,.087,0x211f21).rotation.z=pi/2
}
for(let [x,s] of [[-1.36,34],[-1.47,35],[5.88,49],[6.17,50],[.66,51],[.58,52],[8,62],[8.2,63],[8,76],[8,77],[7.6,94],[7.7,95],[6.53,108],[5.55,116],[20.86,120],[5.7,135],[5.9,136],[-1,130]])bin(x,s)
for(let i=0;i<10;i++){bin(.77,101+i*.73,0x303038);bin(-1-i*.71,110,0x465e39)}
post(root,.1,.46,-106,.16,.92,0xa93423);box(root,.1,.67,-106,.6,.21,.2,0xa93423)
function car(x,s,a,c,suv=0){
 const p=group(x,0,-s,a)
 shade(p,0,0,3.24,6.7);box(p,0,.51,0,1.78,.34,4.38,c);box(p,0,.32,0,1.77,.11,4.17,iron);box(p,0,.8,0,1.85,.29,4.39,c)
 box(p,0,.91,0,1.69,.19,4.25,c)
 let height=1.42+suv*.22
 const shell=new T.CylinderGeometry(1,1,1,4,1,false,pi/4)
 const pos=shell.attributes.position
 for(let i=0;i<pos.count;i++){let top=pos.getY(i)>0;pos.setXYZ(i,pos.getX(i)*(top?1.045:1.239),top?height:.95,pos.getZ(i)*(top?1.31+suv*.52:2.15+suv*.32)-.21)}
 shell.computeVertexNormals();part(p,shell,0,0,0,1,1,1,0x273644)
 box(p,0,height,-.21,1.51,.084,1.91+suv*.72,c)
 for(let side of [-1,1]){
 beam(p,[side*.88,.93,0],[side*.74,height,-.07],.046,iron)
 box(p,side*.91,.81,.39,.035,.054,.22,stone);box(p,side*.91,.81,-.81,.035,.054,.22,stone);box(p,side*.955,1.04,.85,.17,.122,.23,c)
 for(let j of [-1,1]){
 let z=j*1.43
 post(p,side*.86,.359,z,.353,.21,0x202024).rotation.z=pi/2
 post(p,side*.976,.359,z,.226,.032,0xa6a8aa).rotation.z=pi/2
 post(p,side*.998,.359,z,.166,.04,0x424549).rotation.z=pi/2
 for(let j=0;j<4;j++)box(p,side*1.02,.36,z,.024,.363,.029,stone).rotation.x=j*pi/4
 box(p,side*.61,.792,j*2.202,.51,.153,.055,j===1?0xe1ecec:0xae2117)
 }
 box(p,0,.54,side*2.211,.45,.186,.04,white)
 }
 box(p,0,.715,2.217,.73,.17,.051,iron)
}
const paints=[0x858e93,0x4c5459,0x33363a,0xe5e2d9,0x5a6873]
for(let i=0;i<12;i++)if(i!==5&&i!==6)car(-4.15,134+3.2*i,1.3,i===9?0xad3e37:pick(paints),+(r()>.6))
for(let i=0;i<4;i++)car(-5.28,6+4*i,-1.42,pick(paints),i%2)
car(10,41,pi,0x424042,1);car(17,63,pi/2,0x3c4867);car(15,78,-pi/2,0x35363a);car(13,101,pi/2,0x243358)
for(let i=0;i<27;i++)car((i%9-4)*4.9+range(-.67,.67),-18-Math.floor(i/9)*8,0,pick(paints),i%2)
let shop=group(0,0,46,pi)
box(shop,0,3,0,82,6,12,0xa4947f);box(shop,0,4.83,6.1,80,2,.34,0x31584f)
for(let x=-37;x<38;x+=4)box(shop,x,1.98,6.11,3.53,3.51,.18,glass)
label(shop,0,4.38,6.47,6.4,2.76,"Murphy's",'#20463a','white')
post(root,-3.17,1.59,.15,.043,3.18,stone)
post(root,-3.17,2.51,.15,.52,.09,white).rotation.x=pi/2
post(root,-3.17,2.51,.16,.48,.1,0xa6241f).rotation.x=pi/2
label(root,-3.17,2.51,.094,.66,.32,'STOP','#ad241f','white').rotation.y=pi
function wire(a,b,slack=.6){
 for(let k=0;k<13;k++){let at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-slack*Math.sin(t*pi),a[2]+(b[2]-a[2])*t];beam(root,at(k/13),at((k+1)/13),.019,iron)}
}
let last
for(let [x,s] of [[-4,1],[-3,59],[.23,102],[8.2,129]]){
 post(root,x,5,-s,.171,10,0x887a63)
 if(last)for(let i=0;i<3;i++)wire([last[0],9.68-i*.67,-last[1]],[x,9.68-i*.67,-s],.64+i*.078)
 if(s===59||s===102){
 beam(root,[x,7,-s],[x+1.79,7.49,-s],.056,iron);box(root,x+1.79,7.49,-s,.62,.162,.35,iron)
 wire([x,8,-s],[15,4,-s+4])
 }
 last=[x,s]
}
wire([8.2,8,-128],[18,4,-120],.23)
for(let j=0;j<5;j++)wire([-55,8+j*.45,-1],[47,8+j*.45,-1],1.08)
// Instanced irregular sprays of foliage
const sprays=[]
function spray(x,y,z,w,h,d,c){sprays.push([x,y,z,w,h,d,c])}
function leaves(){
 let geo=new T.IcosahedronGeometry(.764,1),pos=[...geo.attributes.position.array]
 for(let j=0;j<82;j++){
 let a=range(0,tau),b=range(-1,1),k=Math.sqrt(1-b*b),x=Math.cos(a)*k,y=b,z=Math.sin(a)*k
 for(let i=0;i<3;i++)pos.push(x*range(.67,1.06)+range(-.115,.115),y*range(.68,1.05)+range(-.115,.115),z*range(.67,1.06)+range(-.115,.115))
 }
 geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.computeVertexNormals()
 const norm=geo.attributes.normal,xyz=geo.attributes.position
 for(let i=0;i<norm.count;i++){let q=v().fromBufferAttribute(xyz,i).normalize().addScaledVector(v().fromBufferAttribute(norm,i),.29).normalize();norm.setXYZ(i,q.x,q.y,q.z)}
 let clusters=new Map()
 for(let a of sprays){
 let key=Math.floor(a[0]/20)+','+Math.floor(a[2]/20)
 if(!clusters.has(key))clusters.set(key,[])
 clusters.get(key).push(a)
 }
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide})
 for(let sprays of clusters.values()){
 let mesh=new T.InstancedMesh(geo,mat,sprays.length),dummy=new T.Object3D()
 sprays.forEach(([x,y,z,w,h,d,c],i)=>{dummy.position.set(x,y,z);dummy.rotation.y=r()*tau;dummy.scale.set(w,h,d);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,new T.Color(c).multiplyScalar(range(.66,1.17)))})
 mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh)}
}
const greens=[0x455c29,0x738338,0x586c33,0x7a8537,0x364e27]
function tree(x,s,height,w,c=pick(greens),n=24){
 const z=-s
 post(root,x,height*.28,z,height*.019,height*.56,0x625040);shade(root,x,z,2*w,2*w)
 for(let j=0;j<n;j++){
 let a=tau*r(),d=range(.1,.82)*w,y=height*range(.42,1),u=x+d*Math.sin(a),l=z+d*Math.cos(a)
 if(j<7)beam(root,[x,height*.28,z],[u,y,l],height*.008,0x5d493a)
 spray(u,y,l,w*.55,height*.193,w*.56,c)
 }
}
function bush(x,s,w,h,c=pick(greens)){
 shade(root,x,-s,2.9*w,2.8*w)
 for(let j=0;j<12;j++)spray(x+range(-.57,.57)*w,h*range(.24,.72),-s+range(-.56,.56)*w,w*.59,h*.51,w*.56,c)
}
for(let [x,s,height,w,c] of [[23,113,8.2,4.1,0x4d6223],[6,34,13,4.3],[13,31,11,4],[-14,10,11,4],[9,5,9,3],[-5.8,55,10,4],[-3,59,8,2.4],[24,81,10,4,0xa14e27],[22,71,12,4,0x8e3922],[-10,133,11,4,0xb0562a],[-14,140,12,6],[34,125,7,3.75]])tree(x,s,height,w,c)
for(let s of [98,101,104])tree(-4,s,14,1.5,0x566932)
for(let j=0;j<50;j++)tree(j%2?range(36,54):range(-51,-35),range(-10,185),range(8,17),range(4,7),pick(greens),9)
for(let i=0;i<14;i++)tree(-11+2*i,182+r()*5,range(9,15),4)
for(let i=0;i<15;i++)tree(-10,135+3*i,range(4,9),3.55,pick(greens),9)
for(let a of [[11.85,131,2.33,2.6],[10,113,1.67,1.97],[10,59,1.74,1.44],[11,81,1.48,2],[9.7,86,1.4,1.18],[8,32,1,1],[30,111,2,2]])bush(...a)
for(let i=0;i<80;i++){
 let x=range(7.78,12.08),s=range(81,92.85)
 spray(x,.28,-s,.51,.44,.55,pick(greens))
 for(let j=0;j<4;j++)spray(x+range(-.31,.31),range(.43,.71),-s+r()*.22,.093,.098,.082,pick([0xffcc37,0xffefb2,0xef8834,0xa68968]))
}
for(let i=0;i<5800;i++){
 let s=r()*175,x=path(s)+pick([-1,1])*(path(s,2)/2+range(.09,1.54))
 if(s>130||s<25||s>94&&s<118||s>39&&s<53)continue
 face(root,[[x,.025,-s],[x+.028,.025,-s],[x+range(-.06,.06),range(.05,.147),-s+.032]],pick([0x889447,0x939434,0x627331]))
}
// Low understorey along the tree line, driveway and end of pavement
for(let i=0;i<17;i++)bush(-10+2*i,179+r()*3,2.85,range(2,5))
for(let i=0;i<14;i++)bush(-9.5,132+3.3*i,2.16,range(2,4.1))
for(let i=0;i<23;i++)bush(34+range(-2,2),i*6.8,4,range(2.8,5.4))
for(let i=0;i<10;i++)bush(29,103+i*2.5,2.25,range(1.7,3.5))
for(let i=0;i<11;i++)bush(2.96,11+i*.99,.51,range(.35,.87))
for(let i=0;i<8;i++)bush(-7.4+i*.93,50,.67,1.45)
for(let i=0;i<4;i++)bush(7,46+i*.84,.55,.4)
let mintSide=group(-4.45,0,-7,-pi/2,mint)
for(let x of [-4,0,4])pane(mintSide,x,1.96,0,.94,.77,2)
for(let i=0;i<14;i++)patch(root,-9.45-i*1.4,-124-i*.65,1.75,1.39,0xbaa98d)
for(let i=0;i<55;i++){
 let a=range(0,2*pi),d=range(.1,1.85)
 spray(11.85+Math.sin(a)*d,range(.57,2.58),-131+Math.cos(a)*d,.47,.61,.54,pick([0x777633,0x48522c,0x645139,0x566127]))
}
for(let x of [-1.85,.8])box(h,x,1.38,.7,.135,.08,1.4,porch)
for(let i=0;i<13;i++)box(h,-.52,.513,.05+i*.103,2.9,.017,.095,0x978574)
for(let i=0;i<4;i++)box(h,-.52,.122*i,1.99-i*.15,2.82,.048,.16,0xad9a85)
for(let j of [-1,1])beam(entry,[.28+j*.63,1.63,.92],[.28+j*.63,.87,2.04],.048,0x94badb)
shade(h,0,.12,13,2.13)
for(let x of [-3.84,3.84])post(h,x,3.26,.12,.085,.23,white)
for(let j=0;j<6;j++)box(h,3.99,2.25+j*.14,-3.35,.115,.09,.022,0x50433e)
for(let i=0;i<70;i++){
 let x=range(5,10.2),s=range(120,128)
 patch(root,x,-s,range(.13,.69),range(.16,.88),pick([0xa5a95f,0xa5a453,0xb3ac6e]),'grass',.002+i*.00008)
}
leaves();finish()
const ids='QxUi7M_jCX0Fj5H96_uQfg f5rs93XwXFMN4D2E2heetQ X4s7eI5aScpMNBLI-batwA l2P-0OKlDcqm6ySYAKaQyQ 2ZjCMGicLt4i3l_Yfx7VZQ gBaEByDB35LlUorV4-qf2w 2wL2PCq8DOVxCJ-P_4baaw IsJmlaIRo80CDjrLneQ6dQ aU3Jhmgam2GrKcF9yMDGSg mWuz2cwu_V2MVhEk94-tPQ lU8nTH6m94EJmGo1GQTfwQ o2Lk9_ChCtWqWjCk9LTKQg S6IwPFGIbs2PrCUTnpzXqw AI8KrGmfwAP3AY2iWaorKQ gBK0BEUxLNmcpeeZ_CJH7A 0SXLevUxJRikbQGpNc8MrA AAwnRgG3gqUp5pDnhYPvZA fBkNvoWPzDJWZhXdLQI4zw'.split(' ')
const stops=[[1,0,0],[68.7,0,0],[120.9,70,-1],[139.7,-4,0],[85,90,-61]]
let station=120.9,heading=70,pitch=-1,bird=false,playing=false,keys={},lastTime=0,dirty=true
const clamp=T.MathUtils.clamp,rad=pi/180
function resize(){
 renderer.setPixelRatio(Math.min(1.7,devicePixelRatio,Math.sqrt(2400000/(innerWidth*innerHeight))))
 renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;dirty=true
}
addEventListener('resize',resize);resize()
function look(){
 const fov=bird?52:Math.min(94,Math.max(50,2*Math.atan(1.055/camera.aspect)/rad))
 scene.fog.density=bird?.00072:.0057;camera.fov=fov;camera.updateProjectionMatrix()
 let y=bird?(camera.aspect<1?238:Math.max(78,178/camera.aspect)):2.44
 camera.position.set(bird?(camera.aspect<1?3:3-y*.54):path(station),y,-station)
 camera.rotation.set((bird&&camera.aspect<1?-89:pitch)*rad,-(bird&&camera.aspect<1?0:heading)*rad,0,'YXZ')
 sky.position.copy(camera.position)
 $('dial').firstChild.style.transform='rotate('+(115-heading)+'deg)'
 $('distance').textContent=Math.round(station)+' m from Queen St'
 renderer.render(scene,camera);dirty=false
}
const buttons=[...document.querySelectorAll('[data-s]')]
function select(i){buttons.forEach((b,j)=>b.classList.toggle('active',j===i))}
function jump(i){pause();[station,heading,pitch]=stops[i];bird=i===4;if(bird&&camera.aspect<1){heading=0;pitch=-89};select(i);dirty=true}
buttons.forEach((b,i)=>b.onclick=()=>jump(i))
const startIcon=$('play').innerHTML
function pause(){playing=false;$('play').innerHTML=startIcon;$('play').title='Play tour';$('play').setAttribute('aria-label','Play tour')}
function play(){if(playing){pause();return}
 jump(0);select(-1);playing=true;$('play').title='Pause tour';$('play').setAttribute('aria-label','Pause tour')
 $('play').innerHTML='<svg viewBox="0 0 24 24"><path d="M7 4h3v16H7zm7 0h3v16h-3z" fill="currentColor"/></svg>'
}
$('play').onclick=play
function travel(ds){if(bird)jump(1);pause();select(-1);station=clamp(station+ds,0,173);dirty=true}
$('dial').onclick=()=>{travel(0);heading=0;pitch=0}
const canvas=renderer.domElement,ptr=new Map()
canvas.onpointerdown=e=>{if(bird&&camera.aspect<1)jump(1);canvas.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY])}
canvas.onpointermove=e=>{
 if(!ptr.has(e.pointerId))return
 const [x,y]=ptr.get(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY])
 if(ptr.size>1)travel((y-e.clientY)*.045)
 else {heading-=(e.clientX-x)*.18;pitch=clamp(pitch+(e.clientY-y)*.16,-87,80)}
 dirty=true
}
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>ptr.delete(e.pointerId)
canvas.onwheel=e=>{e.preventDefault();travel(clamp(e.deltaY*.022,-5,5))}
onkeydown=e=>{if(e.key==='Escape'&&!$('viewer').hidden)$('back').click()
 if($('about').open||!$('viewer').hidden)return
 keys[e.key.toLowerCase()]=true}
onkeyup=e=>keys[e.key.toLowerCase()]=false
onblur=()=>keys={}
$('hints').innerHTML=matchMedia('(pointer:coarse)').matches?'Drag to look <i></i> Two fingers to move':'Drag to look <i></i> Scroll to move <i></i> WASD to navigate'
$('info').onclick=()=>{pause();$('about').showModal()}
$('close').onclick=()=>$('about').close()
$('compare').onclick=()=>{
 pause();let i=ids.reduce((best,id,j)=>Math.abs(station-track[j][0])<Math.abs(station-track[best][0])?j:best,0)
 let s=track[i][0],x=track[i][1],lat=46.2412989+(-s*.4226+x*.9063)/111160,lon=-63.1356028-(s*.9063+x*.4226)/77120
 $('viewer').src='https://www.google.com/maps/embed?pb=!4v1798321550260!6m8!1m7!1s'+ids[i]+'!2m2!1d'+lat+'!2d'+lon+'!3f'+((245+heading)%360+360)%360+'!4f'+(bird?0:pitch)+'!5f0.4000000000000002'
 $('viewer').hidden=$('back').hidden=false;document.body.classList.add('compare')
}
$('back').onclick=()=>{$('viewer').hidden=$('back').hidden=true;$('viewer').src='about:blank';document.body.classList.remove('compare')}
function frame(now){
 let dt=Math.min(.3,(now-lastTime)*.001);lastTime=now
 let dz=Number(!!(keys.w||keys.arrowup))-Number(!!(keys.s||keys.arrowdown)),dx=Number(!!(keys.d||keys.arrowright))-Number(!!(keys.a||keys.arrowleft))
 if(dz)travel(dt*dz*(keys.shift?11:4.5))
 if(dx){heading+=dt*dx*78;dirty=true}
 if(playing){station+=dt*4.35;dirty=true;if(station>172)pause()}
 if(dirty)look()
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
