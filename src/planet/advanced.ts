import * as T from 'three';
import { Planet, PlanetRenderer } from 'procedural-planets';
export function createAdvanced(renderer:T.WebGLRenderer,scene:T.Scene){
 const planet=new Planet({preset:'alien',radius:1,seed:42,lightSource:new T.Vector3(4,2,3).normalize()});
 const pass=new PlanetRenderer(renderer);
 scene.add(planet);
 planet.visible=false;
 return {planet,render(camera:T.PerspectiveCamera){pass.render(scene,camera);},set(seed:number,sea:number){planet.set({seed,seaLevel:Math.max(0,Math.min(1,0.5+sea*5))});}};
}
