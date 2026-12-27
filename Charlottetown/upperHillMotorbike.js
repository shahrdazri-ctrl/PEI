// Burgundy cruiser between two parking bollards, with a picnic table behind.
{
 cruiser(p,-174.728,15.839,pi-.042,0x8a1623)
 const picnic=group(-173.734,0,25.439,.067,p)
 for(let j=-2;j<=2;j++)box(picnic,0,.832,.167*j,2.493,.082,.154,0x9e8a72,'wood')
 for(let k of [-1,1]){
  box(picnic,0,.451,k*.782,2.353,.081,.35,0x998069,'wood')
  box(picnic,.793*k,.379,0,.142,.097,1.803,0xb8412a,'wood')
  for(let s of [-1,1])beam(picnic,[k*.793,.808,.226*s],[k*.793,.021,.633*s],.074,0xa64430)
 }
 shade(picnic,0,0,4.425,3.654)
}
