import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {createWorld} from './world/explore';
import {createAdvanced} from './planet/advanced';
import {createPlanet,disposePlanet} from './planet/planet';
const scene=new T.Scene();scene.background=new T.Color(0x080d20);
const camera=new T.PerspectiveCamera(45,innerWidth/innerHeight,0.01,100);
camera.position.set(2.8,1.5,2.8);
const renderer=new T.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);
renderer.toneMapping=T.ACESFilmicToneMapping;document.body.appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.minDistance=1.35;controls.maxDistance=12;
scene.add(new T.HemisphereLight(0xc5dfff,0x353048,1.1));
const sun=new T.DirectionalLight(0xffe1b5,3);sun.position.set(4,2,3);scene.add(sun);
const seed=document.querySelector<HTMLInputElement>('#seed')!;
const sea=document.querySelector<HTMLInputElement>('#sea')!;
let planet=createPlanet(42,0);scene.add(planet);
const mode=document.querySelector<HTMLSelectElement>('#engine')!;
let advanced:ReturnType<typeof createAdvanced>|undefined;
function selectEngine(){try{if(mode.value==='advanced'){advanced??=createAdvanced(renderer,scene);advanced.set(Number(seed.value)|0,Number(sea.value));advanced.planet.visible=true;planet.visible=false;camera.near=0.01;camera.far=100;camera.updateProjectionMatrix();}else{if(advanced)advanced.planet.visible=false;planet.visible=true;}}catch(e){console.error(e);mode.value='basic';if(advanced)advanced.planet.visible=false;planet.visible=true;}}
let local:Awaited<ReturnType<typeof createWorld>>|undefined;
let generation=0;
const keys=new Set<string>();
window.addEventListener('keydown',e=>keys.add(e.key.toLowerCase()));
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
window.addEventListener('blur',()=>keys.clear());
async function switchMode(){
 const token=++generation;
 if(local)local.world.visible=false;
 if(mode.value!=='world'){scene.fog=null;camera.position.set(2.8,1.5,2.8);controls.target.set(0,0,0);controls.minDistance=1.35;controls.maxDistance=12;selectEngine();return;}
 planet.visible=false;if(advanced)advanced.planet.visible=false;
 if(!local){const next=await createWorld(Number(seed.value)|0);if(token!==generation)return;local=next;scene.add(local.world);}
 local.world.visible=true;scene.fog=new T.Fog(0x080d20,60,150);camera.far=350;camera.updateProjectionMatrix();camera.position.set(0,local.height(0,12)+3,12);controls.target.set(0,local.height(0,0)+2,0);controls.minDistance=1;controls.maxDistance=100;
}
mode.addEventListener('change',()=>{void switchMode();});
function rebuild(){if(mode.value==='world'){if(local){scene.remove(local.world);local.world.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();for(const mat of Array.isArray(o.material)?o.material:[o.material])mat.dispose();}});local=undefined;}void switchMode();return;}const s=Number(seed.value),h=Number(sea.value);if(!Number.isFinite(s)||!Number.isFinite(h))return;const next=createPlanet(s|0,h);scene.remove(planet);disposePlanet(planet);planet=next;scene.add(planet);selectEngine();}
document.querySelector('#generate')!.addEventListener('click',rebuild);
sea.addEventListener('change',rebuild);
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
let frames=0,last=performance.now();
renderer.setAnimationLoop(()=>{if(mode.value==='world'&&local){const v=new T.Vector3((keys.has('d')?1:0)-(keys.has('q')||keys.has('a')?1:0),0,(keys.has('s')?1:0)-(keys.has('z')||keys.has('w')?1:0));if(v.lengthSq()){v.normalize().multiplyScalar(.25);camera.position.add(v);controls.target.add(v);}}controls.update();renderer.info.reset();renderer.render(scene,camera);if(mode.value==='advanced'&&advanced){try{advanced.render(camera);}catch(e){console.error(e);mode.value='basic';selectEngine();}}frames++;const now=performance.now();if(now-last>=1000){document.querySelector('#stats')!.textContent=Math.round(frames*1000/(now-last))+' FPS · '+renderer.info.render.triangles+' triangles';last=now;frames=0;}});
