// East side, looking across Queen from Maloney. The shop X axis points south.
const plaza=group(2.13,0,44.8,pi+.014)
const evergreen=0x174b40,metal=0x262b2e, concrete=0xcac4b6,cream=0xefe1cb
function glazing(p,start,end,y,h,z,sections){
 let w=(end-start)/sections
 for(let j=0;j<sections;j++){
 let x=start+j*w
 box(p,x+w/2,y+h/2,z,w,h,.1,pick([0x344247,0x374852,0x2d3940]),'glass')
 box(p,x,y+h/2,z+.072,.062,h,.095,metal)
 box(p,x+w/2,y+h*.81,z+.074,w,.05,.091,metal)
 box(p,x+w/2,y+.149,z+.073,w,.239,.086,metal)
 }
 box(p,end,y+h/2,z+.07,.087,h,.1,metal)
}
function mortar(g,x,y,k){
 g.save();g.translate(x,y);g.scale(k,k);g.fillStyle='#f0f1df'
 g.beginPath();g.moveTo(-.94,-.51);g.lineTo(.94,-.51);g.lineTo(.69,.45);g.lineTo(.32,.6);g.lineTo(.65,.91);g.lineTo(-.65,.91);g.lineTo(-.32,.6);g.lineTo(-.69,.45);g.fill()
 g.lineWidth=.29;g.lineCap='round';g.strokeStyle='#f0f1df';g.beginPath();g.moveTo(.5,-.42);g.lineTo(.98,-1.08);g.stroke()
 g.beginPath();g.arc(1,-1.13,.19,0,tau);g.fill()
 g.fillStyle='#174331';g.font='bold 1px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText('M',0,.07);g.restore()
}
box(plaza,16,2.64,-9.4,32,5.28,16.5,0x443f3d)
box(plaza,16,4.497,-.58,32,1.96,1.37,0x936b4e)
for(let y=3.54;y<5.47;y+=.08)box(plaza,16,y,.123,31.98,.069,.059,pick([0x81583f,0x855a43,0x926c50,0x80553b]))
for(let x=4.9;x<32;x+=2.45)box(plaza,x,4.49,.16,.02,1.9,.027,0x573a2b)
box(plaza,16,5.51,-.2,32.15,.133,.92,metal)
box(plaza,2.45,2.83,-.33,4.9,5.66,1.31,evergreen)
sign(plaza,2.45,3.35,.337,4.89,4.62,'#173d32',(g,txt)=>{
 mortar(g,2.37,1.52,1.02)
 g.fillStyle='#f6f5e7';g.font='bold .89px Georgia';g.textAlign='center';g.fillText("Murphy’s",2.45,3.63,4.26)
 txt('QUEEN STREET PHARMACY',2.44,4.23,.265,4)
})
for(let x of [1.22,2.44,3.66])box(plaza,x,3.34,.345,.009,4.58,.004,0x0e2d20)
for(let x of [5.63,31.65])box(plaza,x,1.8,-.3,x<6?1.47:.7,3.6,1.01,0x815944,'side')
box(plaza,15.28,3.12,.47,17.88,.61,2.54,metal)
for(let [x,str] of [[9.82,'PHARMACY'],[14.76,'FOOD'],[19.42,'HEALTH']])decal(plaza,x,3.124,1.756,3.4,.557,str,'#191b22')
glazing(plaza,6.38,21.62,.12,2.77,-.26,13)
for(let x of [13.63,14.86]){
 box(plaza,x,1.19,-.112,1.22,2.27,.12,metal)
 box(plaza,x,1.39,-.031,1.085,1.712,.052,0x364044,'glass')
 box(plaza,x,1.08,.016,1.06,.06,.042,iron);box(plaza,x,1.41,.03,.18,.18,.04,0xf3d652)
}
for(let x of [6.5,11.25,16.9,21.47])box(plaza,x,1.53,1.41,.102,2.95,.11,metal)
decal(plaza,12,2.2,-.081,1,.41,'OPEN','#181223','#ff438b')
box(plaza,26.7,1.88,.053,10.65,3.66,.44,0x696059,'brick')
sign(plaza,26.68,2.14,.29,10.42,1.93,'#183e37',(g,txt)=>{
 txt('FOOD MARKET',3.1,.97,.52,3.73);txt('QUEEN STREET',7.9,.66,.48,4);txt('MEDICAL CENTRE',7.9,1.31,.48,4)
 g.strokeStyle='white';g.lineWidth=.041;g.beginPath();g.moveTo(5.23,.34);g.lineTo(5.23,1.63);g.moveTo(.15,.6);g.lineTo(.34,.61);g.lineTo(.61,1.12);g.lineTo(1.03,1.12);g.lineTo(1.17,.75);g.lineTo(.42,.75);g.stroke()
 for(let x of [.64,1.01]){g.beginPath();g.arc(x,1.32,.072,0,tau);g.fill()}
})
box(plaza,16,.103,1.09,32.2,.205,2.42,0xb6aea0)
for(let x of [2,7.6,20.32]){
 box(plaza,x,.37,1.89,2.77,.48,.72,0x9c9791)
 for(let j=0;j<73;j++){
 let dx=range(-1.3,1.3),z=range(1.58,2.17)
 beam(plaza,[x+dx,.54,z],[x+dx+range(-.2,.2),range(.79,1.49),z+.1],.021,pick([0xaa8543,0xbaac6a,0x676638]))
 }
}
shade(plaza,15.2,1.22,27.5,5.6)
// Recessed second wall behind the loading trailers
let wing=group(14,0,62,pi)
box(wing,0,2.86,-7,28,5.72,14,0xb8a58b)
box(wing,0,4.8,0,28,2.18,.48,0x496356)
decal(wing,8.9,4.67,.29,8.32,1.48,'PHARMACY','#3a544b')
glazing(wing,5,12,.12,3.34,.09,7)
for(let x of [15,18.1,21.2]){
 box(root,x,2,49,2.63,2.89,12.59,0xd7d9d6)
 box(root,x,.74,49,2.66,.165,12.7,metal)
 for(let d of [-1,1])for(let z of [44.5,45.5,53.7])post(root,x+1.01*d,.47,z,.47,.35,iron).rotation.z=pi/2
}
let signs=group(43.4,0,38,pi+.067)
box(signs,0,2.65,-10,18,5.3,20,0xbea587)
box(signs,0,3.95,-10,18.12,2.93,20.18,0x405f50)
box(signs,0,2.8,0,10.88,5.6,.92,0xd7bb98)
glazing(signs,-4.25,4.25,.27,2.84,.51,8)
decal(signs,-2.43,3.82,.52,3.64,1.01,'FASTSIGNS','#c9b28d','#802436')
decal(signs,2.35,3.82,.52,4.4,1.04,'BLUE RIBBON','#234797')
for(let i=0;i<5;i++)box(signs,-2.78+i*1.31,1.51,.61,1.27,1.69,.033,pick([0x275198,0x3568a1,0x3b84a7]))
// Alignment fitted to the Queen Street series
const street=group(0,0,9.08,.089)
patch(street,1,0,566,10.64,0xfaf8f2,'road',.029)
patch(root,-.03,2.44,5.47,5.19,0xf6f4f1,'road',.032)
patch(street,9,24.88,110,32.72,0xfff7f2,'lot',.013)
for(let [a,b] of [[-274,-89],[-43,-5],[1,69],[94,145],[164,280]])patch(street,(a+b)/2,0,b-a,.104,0xffcc54,'plain',.042)
for(let a of [-1,1]){
 for(let x=-267;x<282;x+=1.55){
 let gap=(a>0&&Math.abs(x+158)<4.7)||(a<0&&Math.abs(x+205)<5)||(x<0&&a<0&&Math.abs(x+83)<5)||(a===1&&(Math.abs(x-154)<4.5||Math.abs(x-225)<4.6))||(a===-1&&Math.abs(x-168)<4.1)?true:a===1?Math.abs(x-19)<5||Math.abs(x+46)<5||Math.abs(x-80)<6:Math.abs(x)<3.5||Math.abs(x-80)<6||Math.abs(x+27)<5
 if(gap)continue
 box(street,x,.065,5.33*a,1.539,.147,.22,0xbfb8ac,'cement')
 box(street,x,.05,a===1?(x<-83||x>150?6.15:7.63):-6.15,1.532,.109,1.52,0xded8cb,'cement')
 }
}
for(let x of [-74,-3.2,87.9,160.42]){
 for(let i=-5;i<=5;i++)patch(street,x,i*.943,2.22,.48,0xf3ede0,'plain',.056)
 for(let a of [-1,1]){
 box(street,x,.069,6.13*a,1.8,.141,1.68,concrete)
 box(street,x,.151,5.76*a,1,.032,.65,0xe8ad46)
 post(street,x-1.78*a,1.38,6*a,.036,2.75,0x909395)
 let p=group(x-1.78*a,2.25,6*a,-a*pi/2,street)
 box(p,0,0,0,.62,.78,.046,iron)
 sign(p,0,0,.028,.59,.75,'#eeeeea',g=>{
 g.strokeStyle='#161719';g.lineWidth=.056;g.lineCap='round'
 g.beginPath();g.arc(.345,.142,.06,0,tau);g.fillStyle='#15151a';g.fill()
 for(let [x,y,u,v] of [[.315,.23,.25,.431],[.29,.29,.14,.4],[.29,.28,.444,.37],[.25,.43,.083,.61],[.25,.43,.407,.63],[.07,.68,.52,.68]]){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
 })
 }
}
for(let x of [19,-46,80,-27]){
 let side=x===-27?-1:1
 patch(street,x,side*10,9.83,10,0xe1d8ca,'road',.026)
}
patch(street,80.4,2,10.1,96,0xe5ddd7,'road',.024)
for(let j of [-1,1])for(let x of [74.25,86.4])patch(street,x,j*10,.124,10,white,'plain',.043)
for(let x of [-6.2,12.2,48.7,72,90]){
 let z=x===-6.2||x===48.7?5:-5
 post(street,x,.048,z,.32,.019,0x4a4440)
 for(let i=0;i<7;i++)box(street,x,.065,z+.068*(i-3),.43,.013,.018,0x252323)
}
for(let x=-39;x<66;x+=2.82){
 if(Math.abs(x-19)>6)patch(street,x,11.27,.078,5.57,0xecc36d,'plain',.034)
 if(x<13)patch(street,x,26.72,.086,5.47,0xecc36d,'plain',.034)
}
for(let j=0;j<13;j++)patch(root,-16.81,29+j*.896,2.45,.102,0xdabc60,'plain',.036)
for(let x of [-18.04,-15.58])patch(root,x,34.44,.12,11.86,0xe1bd63,'plain',.037)
function lotCar(x,z,c,suv=0,flip=false){car(x,-z,flip?pi:0,c,suv,street)}
for(let [i,col,suv] of [[3,0x374c6c,0],[6,0xdbdde4,0],[8,0xe0e0dc,1],[10,0x545b65,1],[14,0x222328,1],[26,0xdedbd5,0],[27,0x273956,0],[31,0x48515c,1],[32,white,1]])lotCar(-37.57+i*2.82,11.81,col,suv,i>22)
for(let [i,col,suv] of [[6,white,0],[9,0xe1e3df,1],[12,0xeeeeea,0],[13,0x294071,0],[14,0x474349,1],[16,0x373837,0]])lotCar(-37.57+i*2.82,26.68,col,suv,true)
for(let j=0;j<6;j++)lotCar(11+j*2.77,25,pick(paints),j%2,true)
const trailer=group(27,0,11.44,.13,street)
box(trailer,0,1.31,0,2.29,2.03,4.32,0x202227)
for(let x of [-1.13,1.13]){post(trailer,x,.38,0,.381,.26,iron).rotation.z=pi/2;decal(trailer,x*1.025,1.49,0,3.61,.71,'BLUE RIBBON','#202227','#eee',x*pi/2.26)}
for(let x of [-1.05,0,1.05])box(trailer,x,1.31,-2.17,.052,2.04,.065,white)
for(let x of [-4,31,72]){
 post(street,x,5.36,6.23,.158,10.72,0x827763)
 beam(street,[x,8.19,6.21],[x,8.55,3.45],.05,iron);box(street,x,8.49,3.3,.31,.16,.68,iron)
 luminaire(street,x,8.31,3.29);box(street,x,8.392,3.3,.256,.046,.621,white,"lamp")
}
for(let x of [14,54]){
 post(street,x,4.1,20,.094,8.2,iron);box(street,x,8.24,20,1.35,.228,.58,iron)
 luminaire(street,x,7.97,20,false);box(street,x,8.106,20,1.207,.054,.466,white,"lamp")
}
let roadside=group(-28.9,0,10.8,pi/2,street)
for(let x of [-1.21,1.21]){post(roadside,x,3.52,0,.14,7.04,metal);post(roadside,x,.19,0,.36,.38,stone)}
box(roadside,0,4.55,0,2.32,4.99,.38,metal)
for(let a of [-1,1]){
 sign(roadside,0,6.29,a*.214,2.24,1.52,'#163b32',(g,txt)=>{mortar(g,1.11,.57,.41);txt("Murphy’s",1.12,1.21,.32)},a===1?0:pi)
 decal(roadside,0,5.13,a*.217,2.24,.61,'Queen Street Pharmacy','#eeebde','#263127',a===1?0:pi)
 decal(roadside,0,2.58,a*.217,2.24,.7,'FOOD MARKET','#174334','#fff',a===1?0:pi)
 sign(roadside,0,3.87,a*.221,2.21,1.43,'#e4dfd4',(g,txt)=>['WALK IN SERVICES','FLU SHOTS','AVAILABLE NOW'].forEach((t,i)=>txt(t,1.1,.35+i*.36,.223,2,'#1e211e')),a===1?0:pi)
}

// West frontage
function driveway(x,w,length=17){patch(street,x,-5.41-length*.5,w,length,0xbfb7a9,'lot',.021)}
let tan=group(14.05,0,-15.25,0,street)
house(tan,7.32,12,4.03,2.33,0xf3e4c1)
for(let a of [-1,1]){pane(tan,a*2.23,2.28,0,1.11,.83);deck(tan,a*2.96,1.71,.69,.85,white)}
pane(tan,0,4.91,0,.86,1.09);door(tan,-.51,.89,0);deck(tan,-.51,1.74,.88,1.1,stone,true,5)
gable(group(-.51,0,1.21,0,tan),1.87,1.22,3.18,.71,cream)
for(let x of [-1.23,.21])box(tan,x,1.97,.96,.097,2.32,.097,cream)
driveway(13.6,3.16,9.8);driveway(19.55,2.75)
let charcoal=group(25.32,0,-15.86,0,street)
house(charcoal,8.64,16,5.75,2.02,0x6e6863)
let bay=group(.24,0,.68,0,charcoal);house(bay,3.45,.69,2.62,.71,0x944e3a)
for(let x of [-.72,.72])pane(bay,x,1.6,0,.95,1.19,1,white,true)
drain(charcoal,3.04,5.6)
for(let i=0;i<5;i++)box(charcoal,2.27+i*.332,1.73,.19,.24,.31,.28,0x98958e)
let creamHouse=group(37.87,0,-16.38,0,street)
house(creamHouse,10.34,13,6.11,1.53,0xefe1c1,true)
box(creamHouse,0,1.44,.04,10.34,2.89,.13,0x8c949e,'brick')
for(let i of [-1,1])for(let y of [1.88,4.61])pane(creamHouse,i*2.95,y,.16,1.86,1.34,2,white,true)
door(creamHouse,-.27,1.45,.16);deck(creamHouse,-.27,1.67,1.37,1.03,wood,true,7)
driveway(32,2.51);driveway(43.97,3.55)
fence(street,46,-7.73,46,-28,1.73,0xc89e67)
for(let i=46;i<74;i+=2.33)box(street,i,.62,-7.73,.11,1.24,.11,wood)
for(let y of [.42,.78,1.12])box(street,59.94,y,-7.73,27.94,.086,.1,0xa99475)
for(let i=48;i<75;i+=2.5)bush(i-1.23,17+i*.089,2.22,range(1.93,4.37))
for(let i=0;i<6;i++)tree(51+i*4.11,24+i*.39,range(8,13),3.88)
for(let x of [-58,-34,-12,11.2,31.88,46.72,72.63,91.2]){
 post(street,x,5.33,-7.39,.154,10.66,0x958162)
 if(x===-58)continue
 let prev=({'-34':-58,'-12':-34,'11.2':-12,'31.88':11.2,'46.72':31.88,'72.63':46.72,'91.2':72.63})[x]
 for(let j=0;j<7;j++){
 let y=6+j*.37+(j===6?2:0)
 for(let k=0;k<15;k++){
 const at=t=>[prev+(x-prev)*t,y-(j%3*.17+.26)*Math.sin(t*pi),-7.33]
 beam(street,at(k/15),at((k+1)/15),j<2?.038:.016,0x272627)
 }
 }
}
for(let i of [-1,1]){post(street,54.42,1.56,6,.047,3.12,stone)
sign(street,54.42,2.33,6,.66,.92,'#fdfdfb',(g,t)=>{t('MAXIMUM',.33,.17,.116,.58,'#18181a');t('40',.33,.564,.564,.62,'#18181a')},i*pi/2)}
let stop=group(-3.16,0,1.57,pi)
post(stop,1.13,1.73,0,.051,3.46,stone)
for(let [rad,z,c] of [[.431,0,white],[.403,.024,0xbc2a21]])part(stop,new T.CylinderGeometry(rad,rad,.041,8,1,false,pi/8),1.13,2.12,z,1,1,1,c).rotation.x=pi/2
decal(stop,1.13,2.12,.064,.659,.296,'STOP','#bf281f')
decal(stop,1.13,2.78,0,1.22,.225,'MALONEY  DR','#226350')
decal(stop,1.13,3.06,0,1.22,.225,'QUEEN  ST','#226350','#fff',pi/2)
// northern boundary
let gray=group(-60,0,15,pi,street);house(gray,13,13,6.44,2.6,0x4b5055,true)
for(let x of [-5,-3,1,4])for(let y of [1.85,4.86])pane(gray,x,y,0,1.05,1.49)
let apt=group(59,0,51,pi,street)
walls(apt,32,21,12.44,0xd1cdc2)
for(let x=-14;x<15;x+=3.42)for(let y=1.7;y<12;y+=3.03)pane(apt,x,y,0,2.03,1.47,2,iron)
for(let x of [-39,-31,-22,-18])lotCar(x,-17,pick(paints),1)
patch(street,-24,-18,23,19,0xcdc9ba,'lot',.016)
for(let x of [-56]){
 let p=group(x,0,-17,0,street);house(p,9.8,12,3.54,2.75,cream)
 door(p,-2.47,.65,0);pane(p,1,1.97,0,2.1,1.31,2)
}
for(let [x,s] of [[-57,6],[-36,3],[-18,7],[8,2],[17,11],[21,29],[57,26]])tree(x,s,range(6,10),range(2.6,4))
bush(17.5,3,1.3,2.77)
for(let x of [-56,-69,-76,77,82])tree(x,-47,12,4)

