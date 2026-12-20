import FastNoiseLite from '../vendor/fastnoise/FastNoiseLite.js';
export function createElevation(seed:number){
 const continental=new FastNoiseLite(seed|0);
 continental.SetFrequency(2.2);
 continental.SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2);
 continental.SetFractalType(FastNoiseLite.FractalType.FBm);
 continental.SetFractalOctaves(5);
 const ridges=new FastNoiseLite((seed+1013)|0);
 ridges.SetFrequency(7);
 ridges.SetFractalType(FastNoiseLite.FractalType.Ridged);
 ridges.SetFractalOctaves(4);
 return (x:number,y:number,z:number)=>{
 const c=continental.GetNoise(x,y,z);
 const mask=Math.max(0,Math.min(1,(c-0.05)*3));
 return 0.13*c+0.045*mask*(ridges.GetNoise(x,y,z)+1)*0.5;
 };
}
