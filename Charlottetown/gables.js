// Street View source: Gabled houses (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=IG1Jc8uw6v51JH_oeOzlRQ&heading=161&pitch=-1&fov=99.54
// Street View, Queen Street at 402, 397 and 391. All dimensions estimated.
{
const west=(x,z)=>group(x,0,-z,0,street), east=(x,z)=>group(x,0,z,pi,street)
const flora=(x,z,w,h,c)=>{let p=street.localToWorld(v(x,0,z));if(h<3)bush(p.x,-p.z,w,h,c);else tree(p.x,-p.z,h,w,c)}
function vent(p,x,y){
 box(p,x,y,.073,.53,.42,.127,white)
 for(let j=-3;j<=3;j++)box(p,x,y+.05*j,.145,.439,.033,.033,iron)
}
function hvac(p,x,y,z){
 box(p,x,y,z,.78,.61,.41,0xc7c6c0)
 post(p,x-.05,y,z+.217,.234,.033,0x656560).rotation.x=pi/2
 for(let j=-5;j<=5;j++)box(p,x-.05,y+j*.04,z+.25,.44,.014,.012,stone)
 for(let i of [-1,1])box(p,x+i*.31,y-.36,z,.067,.14,.22,stone)
}
function halfHip(p,w,d,y,h,c,col=roof){
 walls(p,w,d,y,c)
 gable(p,w,d,y,h,c,col,[[-w/2,0],[-w*.147,h*.94],[0,h],[w*.147,h*.94],[w/2,0]])
}
function canopy(p,w,d,y){
 let a=w*.5+.24,t=d+.19
 face(p,[[-a,y,t],[a,y,t],[a*.46,y+.74,0],[-a*.46,y+.74,0]],roof,'roof')
 for(let i of [-1,1])face(p,[[a*i,y,0],[a*i,y,t],[a*.46*i,y+.74,0]],roof,'roof')
 box(p,0,y,t,2*a,.135,.071,white)
 for(let i of [-1,1])box(p,a*i,y,t*.5,.091,.145,t,white)
}
let ash=west(-132,11.39)
house(ash,7.41,12.2,5.84,2.13,0xe9e9eb)
let lean=group(.08,0,2.92,0,ash)
walls(lean,6,2.93,3.44,0xf0efee)
canopy(ash,6.2,2.98,3.49)
pane(lean,-.82,1.52,0,.98,1.58,2,white,true);pane(ash,-.45,5.16,0,.68,1.23)
door(group(-3,0,-1.59,-pi/2,lean),0,.14,0,0x273245)
cheek(ash,-1,7.41,12.2,5.84,[[-3,2.34,.97,1.38],[1.33,2.34,.97,1.38],[-2,.58,1.26,.57]])
patch(street,-131.51,-7.75,6.69,1.55,0xddcdb5,'road')
for(let i=0;i<5;i++)flora(-134+i*1.21,-7.67,.74,.54,i%2?0x948739:0x402734)
for(let x of [-124.64,-138.41,-142.23,-155.12,-165.85,-176.21])driveway(x,3.29,22)
fence(street,-140.23,-7.11,-140.23,-25.84,1.23,0xae724b)
lotCar(-124.61,-20,0x283d78,1);lotCar(-155.1,-12.28,0x222429,1,true);lotCar(-176.2,-16.37,0x4a4142,0,true)
let olive=west(-149.1,11.43)
house(olive,6.51,13.3,5.36,2.08,0xaaa77c)
let porch=group(.49,0,2.43,0,olive)
house(porch,4.22,2.48,3.45,1.51,0xaaa77c)
for(let x of [-1.25,0,1.25])pane(porch,x,2.03,0,1.06,1.42)
for(let x of [-1.19,1.19]){
 pane(olive,x,5.07,0,.76,1.2)
 for(let i of [-1,1])box(olive,x+.606*i,5.07,.083,.302,1.33,.067,iron)
}
vent(olive,0,6.48);door(olive,-2.39,.65,0);deck(olive,-2.39,1.61,.65,2.4,wood,true,4)
cheek(olive,1,6.51,13.3,5.36,[[-4.44,2.21,.87,.97],[0,2.21,.91,1.09],[3.5,2.21,.84,.93]])
let dock=west(-160.28,9.57)
walls(dock,5.67,12.9,3.44,0xcdc1ac)
gable(dock,5.67,12.9,3.44,3.18,0xcdc1ac,0xb09a92,[[-2.84,0],[-1.93,2.45],[0,3.31],[1.93,2.45],[2.84,0]])
for(let i=0;i<4;i++)pane(dock,-1.92+.94*i,2.03,0,.794,1.42)
pane(dock,0,5.11,0,.771,1.21);vent(dock,0,6.09)
door(dock,2.09,.81,0);deck(dock,2.09,1.71,.8,1.59,wood,true,5)
cheek(dock,1,5.67,12.9,3.44,[[-3.42,1.71,.92,1.09],[2.35,1.89,1.01,.81],[4.47,1.89,.79,1.14]])
let sand=west(-170.82,11.81)
house(sand,6.91,12.52,3.21,2.27,0xe1c698)
door(sand,0,.78,0,0x764134)
for(let i of [-1,1]){
 pane(sand,i*2.09,1.99,0,.812,1.29)
 post(sand,i*1.229,1.97,1.59,.075,2.4,white)
}
deck(sand,0,2.48,.79,1.62,white,true,5)
gable(group(0,0,1.93,0,sand),2.81,1.96,3.07,.88,0xe5d4bc)
pane(sand,0,4.21,0,.54,.86)
let dark=west(-182.27,9.81)
house(dark,8.31,12.42,3.43,2.65,0x585449)
for(let i of [-1,1]){
 pane(dark,i*2.11,2.18,0,1.78,1.37,2)
 post(dark,i*1.24,2.13,1.96,.07,2.54,iron)
 for(let j=0;j<4;j++)flora(-182.27+i*(1.81+j*.76),-8.21,.72,range(.47,.93),pick([0x9baf48,0x64773a,0x849442]))
}
door(dark,.11,.86,0,iron);pane(dark,0,4.57,0,1.37,1,2)
deck(dark,0,2.52,.86,1.95,iron,false,5)
gable(group(0,0,2.16,0,dark),2.97,2.17,3.45,.48,0x997f5e)
let end=west(-194.83,10.11)
house(end,7.36,13.44,3.54,2.19,0xf4e3cc)
let lip=group(-.31,0,2.26,0,end);house(lip,4.88,2.28,3.19,1.28,0xe8d5be)
pane(lip,0,1.96,0,2.97,1.48,3)
let side=cheek(end,-1,7.36,13.44,3.54,[[-3,1.92,.88,1.23],[3.58,1.92,1.02,1.31]])
hvac(side,-4.39,.76,.41)
flora(-189,-8.22,2.47,6.34);flora(-197,-8.46,.83,1.94)
for(let x of [-125.82,-110.83]){
 let f=group(4.31,0,-5.44,pi/2,east(x,11.45))
 for(let u of [-3.63,.46])pane(f,u,1.97,0,.9,1.52)
 hvac(f,2.19,.44,.37);flora(x-5.46,12.36,1.06,1.29,x<-118?0x983e32:0x485129)
}
let snow=east(-146.72,11.01)
halfHip(snow,7.14,13.16,3.27,1.98,0xd1d9df)
let stepIn=group(.25,0,2.05,0,snow)
walls(stepIn,5.39,2.1,3.27,0xe3e7eb,.6);canopy(snow,5.39,2.05,3.27)
for(let i of [-1,1])pane(stepIn,i*1.61,2.31,0,1.14,.99,2)
vent(snow,0,4.57);door(stepIn,0,.65,0);deck(stepIn,0,1.47,.65,.63,iron,true,4)
cheek(snow,1,7.14,13.16,3.27,[[2.81,1.99,1.26,1.4],[-1.78,1.91,1.04,1.22]])
patch(street,-140.78,18.45,3.56,23.55,0xf1d9c1,'lot')
lotCar(-140.84,18.75,0xdedcd7,0)
let shed=east(-140.65,29);house(shed,4.73,5.3,2.84,1.48,0xdda760)
box(shed,0,1.31,.057,3.57,2.59,.13,white)
patch(street,-157.62,30,8.31,50.06,0xe6d5c6,'road',.02)
box(street,-152.73,.061,26,1.36,.122,38.12,stone)
flora(-151.9,13.22,1.76,3.47)
post(street,-152.07,.384,8.34,.136,.76,0xa72a24)
post(street,-152.07,.81,8.34,.192,.138,0x23713e)
post(street,-152.65,1.32,7.42,.037,2.63,stone)
decal(street,-152.65,2.57,7.36,1.22,.26,'Queen St','#175442','#fff',pi)
let walnut=east(-168.94,9.43)
house(walnut,9.49,12.81,4.38,2.69,0x956e54)
door(walnut,-2.64,.21,0)
pane(walnut,1.41,1.81,0,3.37,1.51,3)
for(let x of [-2.43,1.69])pane(walnut,x,4.88,0,1.01,1.51)
cheek(walnut,-1,9.49,12.81,4.38,[[-3.21,1.89,.84,1.22],[.34,1.89,1.58,1.31]])
cheek(walnut,1,9.49,12.81,4.38,[[2.36,1.89,1.23,1.43]])
for(let x of [-4.38,4.38])drain(walnut,x,4.49)
post(street,-175.89,.77,8.14,.063,1.54,white)
box(street,-175.89,1.42,8.14,.091,.078,1.29,white)
decal(street,-175.82,1.02,8.13,.98,.63,'FOR SALE','#254b80','#fff',pi/2)
let lemon=east(-190.8,11.75)
house(lemon,7.6,11,3.52,2.14,0xf3c750)
let room=group(.45,0,2.73,0,lemon)
house(room,4.11,2.77,3.31,1.41,0xffcc62)
for(let j of [-1.24,0,1.24])pane(room,j,1.99,0,1.03,1.81,1,iron)
for(let i of [-1,1])cheek(room,i,4.11,2.77,3.31,[[-.59,2,1.03,1.82],[.59,2,1.03,1.82]])
pane(lemon,0,4.74,0,.85,.68,2)
cheek(lemon,-1,7.6,11,3.52,[[-3.56,2,.99,1.36],[.18,2.29,.65,.78],[3.13,2,.95,1.52]])
for(let j=0;j<3;j++)box(lemon,-2.41,4.45,-.94-j*1.29,2.06,.115,1.24,0x3d4856,'glass').rotation.z=.507
patch(street,-185.08,13.49,3.41,13.18,0xd9c8ac,'lot')
flora(-182.76,9.03,1.33,2.92);flora(-182.81,8.21,.79,.81,0x954730)

// Staggered apartment walls, recessed landings and condenser units.
patch(street,-205,-25.04,8.6,40.21,0xecdaca,'road',.023)
box(street,-210.13,.07,-22.22,1.51,.144,30.97,stone)
box(street,-200.13,.149,-6.14,1.2,.02,.78,0xf0b656)
post(street,-200.14,1.37,-7.25,.035,2.74,stone)
let warn=group(-200.14,2.03,-7.25,pi/2,street)
box(warn,0,0,0,.77,.77,.063,0xf9ac20).rotation.z=pi/4
decal(warn,0,0,.043,.64,.24,'NO EXIT','#f9ac20','#2d291f')
let flats=west(-226.23,11.36)
function cladding(p,x,z,w,d,y){
 box(p,x,3.18,z,w,6.35,d,0xd1c3b9,'side')
 box(p,x,6.34,z,w+.05,.19,d+.08,iron)
 box(p,x,6.39+y/2,z,w,y,d,0x70696a,'side')
 box(p,x,6.44+y,z,w+.31,.14,d+.41,0x3d4044)
 box(p,x,.119,z,w,.239,d,stone)
}
cladding(flats,-4.68,-13,7,26,3.43)
cladding(flats,5.39,-13,5.57,26,3.03)
cladding(flats,.72,-14.21,3.88,23.61,3.51)
let returns=group(8.18,0,-13,pi/2,flats)
for(let j=0;j<3;j++){
 let y=j*3.11
 for(let x of [-6.19,-2.98,5.91])pane(flats,x,y+1.67,0,1.56,1.59,2,0x1e2425)
 for(let x of [-10.51,-6.14,-1.78,2.61,7.16])pane(returns,x,y+1.67,0,1.45,1.44,2,0x171819)
 box(flats,.7,y+1.46,-2.32,3.83,2.91,.21,0x76503e,"side")
 pane(flats,1.09,y+1.26,-2.18,1.84,2.21,2,iron)
 box(flats,.73,y+.09,-1.03,3.92,.19,2.72,iron)
 hvac(flats,-.67,y+.68,-1.18)
 if(j===0)continue
 for(let t=0;t<28;t++)box(flats,-1.13+.138*t,y+.69,.28,.028,1.05,.036,metal)
 box(flats,.7,y+1.24,.28,3.92,.068,.088,metal)
}
box(flats,.73,9.94,-.8,4.12,.15,3.22,iron)
for(let dx of [-4.26,1.66])flora(-226+dx,-9.6,.46,.61,0x8d3a37)
for(let j=0;j<20;j++){
 let x=-196-2.41*j
 post(street,x,.52,7.84,.051,1.04,0x70685d)
 for(let y of [.18,.42,.66,.9])box(street,x-1.2,y,7.84,2.4,.112,.062,0x705f51)
}
let gardenFlat=east(-209,18.22)
house(gardenFlat,9.42,11.63,5.47,2.06,0xb3b6b3,true)
pane(gardenFlat,1,2.21,0,2.8,1.46,3)
for(let [x,z,w,h] of [[-198,12,4.21,11.04],[-202,17,5.52,12.38],[-213,9.46,2.28,6.91],[-229,12,5.88,9.43],[-243,-8,3.33,8.65],[-188,25,4,9],[-152,25,3.2,8],[-143,-29,4.78,12],[-172,-32,5,14],[-183,-29,2.9,9]])flora(x,z,w,h)
car(-215,4.07,-pi/2,0x29303a,1,street)
let van=car(-217,-4.04,pi/2,0xe2e4e1,1,street)
van.position.z=4.04
box(van,0,1.25,-.73,1.94,1.77,2.91,0xe4e6e5)
for(let i of [-1,1]){
 box(van,i*.73,2.21,-.75,.1,.121,3.68,0xb6b3a7)
 for(let j=-2;j<=2;j++)box(van,0,2.25,-.75+j*.73,1.71,.064,.069,0xc2b596)
}
patch(street,-228.3,-1.04,4.02,3.01,0x8d847e,'lot',.054)
}

// Visible receding facades and trees at the end of the apartment side street.
{
 let side=group(-206.2,0,-65.6,0,street)
 house(side,11.65,8.62,5.66,2.24,0xced8cb,true)
 for(let x of [-3,-1,1,3])pane(side,x,4.19,0,.91,1.21)
 let near=group(-197.66,0,-48.3,-pi/2,street)
 house(near,8.92,9.18,3.94,2.64,0xc4d9e6)
 pane(near,1.77,1.97,0,1.27,1.57)
 door(near,-1.72,.56,0);deck(near,-1.7,1.71,.56,.97)
 patch(street,-205,-54.31,8.6,18.36,0xecdaca,'road',.02)
 for(let [x,z,w,h] of [[-199,-28,2.4,4.9],[-198,-36,3.22,6.42],[-215,-52,3.35,7.6],[-210,-61,2.1,4.85],[-222,-59,4.81,9.39],[-233,-56,4.53,9.55],[-244,-24,4.2,8.6],[-246,15,3.74,7.51]]){
  let a=street.localToWorld(v(x,0,z));tree(a.x,-a.z,h,w)
 }
 let darkSide=group(-178.1,0,-16.05,pi/2,street)
 pane(darkSide,-1.72,2.25,0,.61,.74)
  {
 box(darkSide,4.95,2,.09,.46,.81,.21,0x938779)
 post(darkSide,4.96,2.04,.154,.027,2.58,stone)
 }
 for(let j=0;j<7;j++) {
 let x=-242.8+26.4*j
 beam(street,[x,8.44,-6.92],[x,9.06,-4.4],.044,iron)
 box(street,x,9,-4.4,.33,.159,.76,0x595758)
 }
}
// 380–385 Queen. Modern blue-grey house and older white and yellow gables.
{
 let p=group(-248,0,-10.84,0,street)
 walls(p,6.08,12,6.04,0x6f808f,1)
 gable(p,6.15,12,6.09,.25,0x6f808f)
 for(let x of [-1.46,1.34])pane(p,x,4.96,0,.86,1.57)
 pane(p,-1.04,2.11,0,1.89,1.74,3)
 door(p,1.78,.87,0);deck(p,1.4,2.92,.85,2.71,wood,true,5)
 for(let i of [-1,1])post(p,1.53+1.29*i,2.01,1.38,.061,2.33,white)
 gable(group(1.49,0,1.54,0,p),2.96,1.61,3.25,.57,0x566779)
 driveway(-253.38,3.65,20)
 let e=group(-248.67,0,10.06,pi,street)
 house(e,6.41,12,5.25,3.69,0xeeeae5)
 for(let x of [-1.21,1.19])pane(e,x,5.46,0,.81,1.35)
 for(let x of [-1.86,-.79])pane(e,x,2.01,0,.87,1.56)
 let nook=group(1.7,0,1.87,0,e)
 house(nook,2.99,1.91,3.35,.44,0xf1eae1,true)
 for(let x of [-.59,.59])pane(nook,x,2.07,0,.97,1.73)
 for(let i=0;i<7;i++){
 let q=street.localToWorld(v(-245.68-i*.89,0,7.69))
 bush(q.x,-q.z,.63,1.03,0x3a5424)
 }
 patch(street,-243.47,17.34,3.47,21.46,0xd4c6bc,'lot')
 lotCar(-243.56,16.94,0x333236,0,true)
 let y=group(-257.83,0,9.08,pi,street)
 house(y,6.99,11.22,4.64,3.88,0xf8e6a9,false,0xaa785f)
 for(let x of [-1.29,1.29]){
 pane(y,x,5.29,0,1.11,1.66)
 for(let i of [-1,1])box(y,x+i*.91,5.29,.086,.43,1.79,.09,iron)
 }
 door(y,2.12,.51,0);deck(y,2.12,1.69,.51,1.13,wood,false)
 pane(y,-1.39,1.99,0,2.22,1.48,2)
 let blue=group(-266.93,0,9.47,pi,street)
 house(blue,10.04,10.33,4.07,2.91,0x517a9b,true)
 for(let x of [-2.74,2.61])pane(blue,x,1.95,0,1.34,1.31,2)
 door(blue,.1,.76,0);deck(blue,.1,1.64,.74,1.63,wood)
 let green=group(-267.37,0,-7.92,0,street)
 walls(green,16.12,14.3,6.94,0x6f9a93)
 let rail=group(8.06,0,-7.15,pi/2,green)
 let room=group(2.47,0,2.61,0,rail)
 walls(room,5.91,2.67,3.18,0x709596)
 for(let x of [-2.2,-1.11,0,1.11,2.2])pane(room,x,1.95,0,.91,1.66)
 timberBalcony(rail,2.53,5.83)
 for(let i=0;i<18;i++){
 let h=.18+i*.18,x=-5.13+i*.276
 box(rail,x,h,1.35,.3,.125,1.11,wood)
 box(rail,x,h+.48,1.91,.036,1,.038,wood)
 }
 beam(rail,[-5.13,1.13,1.91],[-.44,4.19,1.91],.05,wood)
 for(let x of [-5.71,-2.21,1.36,5.49])pane(green,x,5.12,0,.79,1.51)
 for(let x of [-4.98,4.84])pane(green,x,2.01,0,1.57,1.62,2)
 door(green,.13,.66,0);deck(green,.13,1.95,.66,1.01,wood)
}

