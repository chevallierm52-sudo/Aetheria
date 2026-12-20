// Deterministic lattice value noise, independent of rendering.
function hash(x:number,y:number,z:number,seed:number):number {
 let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,1274126177)^seed;
 h=Math.imul(h^(h>>>13),1274126177); return ((h^(h>>>16))>>>0)/4294967295*2-1;
}
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const smooth=(t:number)=>t*t*(3-2*t);
export function noise(x:number,y:number,z:number,seed:number):number {
 const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);
 const u=smooth(x-i),v=smooth(y-j),w=smooth(z-k);
 const layer=(dz:number)=>mix(mix(hash(i,j,k+dz,seed),hash(i+1,j,k+dz,seed),u),mix(hash(i,j+1,k+dz,seed),hash(i+1,j+1,k+dz,seed),u),v);
 return mix(layer(0),layer(1),w);
}
export function elevation(x:number,y:number,z:number,seed:number):number {
 let sum=0,amp=0.1,f=2.2;
 for(let o=0;o<6;o++){sum+=amp*noise(x*f,y*f,z*f,seed+o*1013);amp*=0.48;f*=2.03;}
 return sum;
}
