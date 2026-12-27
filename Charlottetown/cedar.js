// Staggered cedar-shake courses. Heights and butt joints are independent so
// the grain on adjoining shingles does not run through the seams.
maps.cedar=texture(768,(g,n)=>{
 let state=235314
 const rand=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296)
 let img=g.createImageData(n,n)
 for(let j=0;j<14;j++){
  const phase=Math.round(rand()*n),first=Math.floor(n*j/14),last=Math.floor(n*(j+1)/14)
  for(let x=0;x<n;){
   const w=Math.min(31+Math.floor(rand()*37),n-x),y0=Math.floor(rand()*4)
   const base=219+rand()*23,grain=rand()*.4+.6
   for(let k=x;k<x+w;k++){
    const luma=base+(rand()-.5)*18*grain
    const worn=rand()<.059?9+rand()*22:0
    for(let y=first;y<last;y++){
     const u=(k+phase)%n,d=last-y-1,seam=k===x?68:k===x+1?27:0
     const tone=luma+(rand()-.5)*17-(y-first<3?31:0)-Math.max(0,12-d)*.73
     const age=worn*Math.pow((y-first)/(last-first),1.041)
     let c=d<y0+1?106+rand()*44:d===y0+1?241:tone-seam-age
     img.data.set([c+3,c,c-5-age*.114,255],(y*n+u)*4)
    }
   }
   x+=w
  }
 }
 g.putImageData(img,0,0)
})
