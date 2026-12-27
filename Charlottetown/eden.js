// Street View source: Eden Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=flBKWPXtNIsltK8DaDAaCA&heading=65&pitch=0&fov=96.32
// North along Queen to Eden St. Massing based on the multi-view fits in survey/north.json.
{
const maple=0x485e2d
const a=frontage(street,179.96,-17.1,9.29,8.59,3.74,1.22,0xd5c5a2,true,0x957267,.45)
pane(a,-.72,2.27,0,2.43,1.39,3)
pane(a,2.41,2.27,0,.81,1.39)
door(a,-3.67,.61,0)
porchRoof(a,-3.71,3.14,1.81,.85,.43)
deck(a,-3.67,1.43,.61,.69,wood,false,4)
chimney(a,-.87,5.15,-4.9,.96)
pane(group(4.65,0,-4.31,pi/2,a),1.64,2.03,0,.79,.98)
for(let i=0;i<8;i++)plant(street,178.3+i*.77,-16.62,.48,.51,i%3===0?0xab5133:0x5b692e)
const b=frontage(street,196.73,-16.37,9.32,9.85,3.88,1.4,0xc0cfa9,true,0xa3a4a3,.33)
let projection=group(-1.28,0,.35,0,b)
gable(projection,6.08,5.01,3.91,1.72,0xa8bd97)
let c=group(-2.28,0,2.59,0,b)
house(c,3.86,2.71,3.34,.94,0xc6d3b3)
door(c,-1.18,.66,0);deck(c,-1.18,1.42,.66,1.1,wood,false,4)
for(let x of [.09,1.06])pane(c,x,2,0,.85,1.32)
pane(b,.85,2.25,0,1.58,1.34,2)
door(b,2.48,.52,0);pane(b,3.88,1.97,0,.82,1.34)
driveway(188.37,4.29,20)
car(188.5,21.32,-.11,0x7b8185,1,street)
container(street,191.18,-13.66);container(street,191.81,-13.38)
plant(street,197.29,-13.91,1.54,1.94)
plant(street,201.91,-13.88,1.66,1.76)
// INCLUDE queenTwin
// The windows and planting formerly consumed this portion of the
// random sequence. Keep the later Queen façades reproducible.
for(let j=0;j<60;j++)r()
apron(street,184.34,6.81,34.41,3.94)
pavedPath(street,[[181.64,7.09],[179.83,12.94],[179.83,20]],1.42)
// INCLUDE queenTracks
// INCLUDE queenTrailer
// Preserve the former board and bin colour sequence further along Eden.
for(let j=0;j<150;j++)r()

// The two houses facing Queen on this corner also have detailed elevations on Eden.
// INCLUDE gardenCorner
// West side. Tall chimney, mature row trees, and a wraparound sunroom.
let lime=frontage(street,220.89,-12.71,7.37,13.42,5.26,4.64,0xd6e1ca,false,0x9c7666,.64)
for(let x of [-1.39,1.42])pane(lime,x,5.77,0,.814,1.48)
pane(lime,0,7.67,0,.71,.91)
let veranda=group(0,0,2.06,0,lime)
walls(veranda,6.89,2.11,3.79,0xd1dcca,.63)
porchRoof(lime,0,3.87,7.44,2.36,.74,0x785546)
pane(veranda,-1.54,2.17,0,1.91,1.47,2)
pane(veranda,2.69,2.17,0,1.1,1.41)
pane(veranda,.44,2.17,0,1.16,1.46)
door(veranda,1.68,.71,0,0xf4f1e5)
deck(veranda,1.68,2.73,.7,1.67,0x766550,true,4)
let side=group(-3.685,0,-6.71,-pi/2,lime)
pane(side,3.81,2.08,0,.86,1.32)
box(side,1.26,3.61,.32,.59,7.22,.64,0xb7644d,'brick')
box(side,1.26,1.46,.37,1.22,2.92,.78,0xbb6a50,'brick')
box(side,1.26,7.19,.31,.71,.164,.71,iron)
heatPump(side,2.63,.58)
container(street,221.91,-9.35);container(street,221.18,-9.33,0x335232)
driveway(227.81,3.39,25.77);driveway(232.62,3.53,34.6)
let whiteGarage=frontage(street,232.26,-36.71,8.42,6.67,2.86,1.49,0xebeae3,true)
box(whiteGarage,0,1.25,0,5.11,2.39,.1,0xe1e1df,'side')
lotCar(232.24,-27.9,0x343440,0)
let star=group(241.33,0,-13.24,0,street)
walls(star,7.44,11.58,7.56,0xe1d6ca,.89);hip(star,7.44,11.58,7.56,1.56,0x817875)
for(let u of [-1.81,1.81])finWindow(star,u,6.12,.839,1.451,0x95464a)
let sideWing=group(-4.83,0,-4.85,0,star)
house(sideWing,3.24,5.47,3.49,1.03,0xdfd7cc,true)
finWindow(sideWing,0,2.2,.87,1.31,0x943e48)
let upper=group(0,0,-.1,0,star)
box(upper,0,8.38,-1.21,2.43,1.49,2.47,0xe0dbd0,"side")
finWindow(upper,0,8.5,1.08,.98,0x8e404a,2)
box(upper,0,9.26,-.99,2.64,.174,2.47,0x888082,'roof').rotation.x=-.063
let porch=group(.21,0,2.39,0,star)
walls(porch,7.68,2.53,3.96,0xe5d7bd,1.17)
porchRoof(star,4*.057,4.11,8.19,2.73,.95)
door(porch,.17,.96,0,0x414b48)
for(let k of [-1,1]){
 pane(porch,k*2.02,2.64,0,2.76,1.74,2)
 for(let i=0;i<6;i++)pane(porch,k*(.88+i*.448),3.52,.034,.32,.42)
 box(porch,k*3.8,2.43,.08,.14,3.06,.12,white)
}
deck(porch,.24,2.31,.92,.61,stone,false,5)
for(let f of [-1,1]){
 post(porch,.24+f*1.06,1.25,.51,.032,.79,iron)
 beam(porch,[.24+f*1.06,1.66,.51],[.24+f*1.06,.78,2.08],.029,iron)
}
for(let j=0;j<5;j++){
 const q=group(0,6.39,.072,-.001,star)
 q.rotation.z=j*tau/5
 face(q,[[-.144,.033,0],[0,.43,.01],[.144,.033,0],[0,-.132,0]],0x9f3b3e)
}
pavedPath(street,[[241.8,-8.71],[241.74,-6.9]],.78,0xded4c5)
plant(street,237.83,-10.04,1.83,2.72)
plant(street,244.01,-10.21,1.77,2.55)
plant(street,243.07,-9.37,.71,.83,0xb83831)
for(let x of [163.1,174.67,182.79,187.05,193.05,199.89,205.15,210.22,217.92,223.23]){
 const z=-8.6-.33*Math.sin(x*.61)
 plant(street,x,z,range(3.95,5.36),range(13.9,17.2),pick([maple,0x414e24,0x394b23,0x405333]))
 for(let i=0;i<6;i++)plant(street,x+.59*Math.cos(i*1.04),z+.55*Math.sin(i*1.04),.54,range(.43,.88),pick([0x718334,0x436228,0x809039]))
}
r() // The maple in queenTracks now stands at the edge of the sidewalk.
grove(street,[[215,-28,12,4],[231,-31,13,5],[249,-15.4,14,4.9],[254,9.8,11.4,4],[248,27,10.4,3.17],[256,24,11.63,5.11],[196,36,10.3,4.6],[238,-46,12.1,4.2]])
hydrant(street,202.68,-7.9)
powerRun(street,[[182.23,-7.31,10.81,null],[195.53,-7.31],[231.96,-7.31],[257.23,-7.31,10.81,false,true],[279.41,-7.31,10.81,true]])
powerRun(street,[[182.23,7.31,10.81,null],[230.53,7.76],[256.14,7.31,10.81,false,true]])
serviceLine(street,[195.53,8.35,-7.31],[181.98,7.05,7.31])
serviceLine(street,[230.53,7.47,7.76],[231.96,6.53,-7.31])
for(let x of [212.54,216.41,230.16]){
 let z=x===216.41?1.14:-.83
 patch(street,x,z,1.1,1.18,0xaba9a7,'lot',.054)
 post(street,x,.063,z,.344,.019,0x746f69)
 post(street,x,.073,z,.295,.016,0x474543)
 for(let i=-3;i<=3;i++)box(street,x,.087,z+i*.069,.32,.02,.015,0x696660)
}
}
