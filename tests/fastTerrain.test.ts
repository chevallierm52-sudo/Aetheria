import {describe,it,expect} from 'vitest';
import {createElevation} from '../src/terrain/fastTerrain';
describe('FastNoise terrain',()=>{it('is deterministic and bounded',()=>{const a=createElevation(42),b=createElevation(42);for(let i=0;i<100;i++){const x=Math.sin(i),y=Math.cos(i);const h=a(x,y,0);expect(h).toBe(b(x,y,0));expect(Math.abs(h)).toBeLessThanOrEqual(0.176);}});it('changes with seed',()=>expect(createElevation(42)(0.2,0.5,0.8)).not.toBe(createElevation(43)(0.2,0.5,0.8)));});
