import {describe,it,expect} from 'vitest';
import {elevation,noise} from '../src/terrain/noise';
describe('terrain',()=>{it('is deterministic',()=>expect(elevation(0.2,0.5,0.8,42)).toBe(elevation(0.2,0.5,0.8,42)));it('varies with seed',()=>expect(noise(0.2,0.5,0.8,42)).not.toBe(noise(0.2,0.5,0.8,43)));it('has bounded elevation',()=>{for(let i=0;i<100;i++)expect(Math.abs(elevation(Math.sin(i),Math.cos(i),0,42))).toBeLessThan(0.193);});});
