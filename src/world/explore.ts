import * as T from 'three';
import { createElevation } from '../terrain/fastTerrain';
export async function createWorld(seed:number) {
 const world=new T.Group();
 const noise=createElevation(seed);
 const height=(x:number,z:number)=>noise(x/80,0.3,z/80)*65;
 const ground=new T.PlaneGeometry(240,240,160,160);
 ground.rotateX(-Math.PI/2);
 const pos=ground.attributes.position;
 const colors=[];
 const c=new T.Color();
 for(let i=0;i<pos.count;i++){
  const y=height(pos.getX(i),pos.getZ(i));pos.setY(i,y);
  c.set(y>3?0x447f65:y< -2?0x427b85:0x79a76b);colors.push(c.r,c.g,c.b);
 }
 ground.setAttribute('color',new T.Float32BufferAttribute(colors,3));ground.computeVertexNormals();
 world.add(new T.Mesh(ground,new T.MeshStandardMaterial({vertexColors:true,roughness:0.9})));
 let state=seed|0;const rand=()=>{state=(Math.imul(state,1664525)+1013904223)|0;return (state>>>0)/4294967296;};
 const dummy=new T.Object3D();
 const grass=new T.InstancedMesh(new T.ConeGeometry(0.13,0.85,3),new T.MeshStandardMaterial({color:0x57b995}),9000);
 for(let i=0;i<grass.count;i++){const x=(rand()-.5)*220,z=(rand()-.5)*220;dummy.position.set(x,height(x,z)+.35,z);dummy.rotation.set(.15,rand()*6.28,0);dummy.scale.setScalar(.5+rand());dummy.updateMatrix();grass.setMatrixAt(i,dummy.matrix);}
 world.add(grass);
 // EZ-Tree is optional at runtime; terrain remains usable if its loading fails.
 try {
 const {Tree}=await import('@dgreenheck/ez-tree');
 for(let i=0;i<24;i++){const tree=new Tree();tree.options.seed=seed+i;tree.generate();const x=(rand()-.5)*190,z=(rand()-.5)*190;tree.position.set(x,height(x,z),z);tree.scale.setScalar(.45+rand()*.35);world.add(tree);}
 } catch(error){console.warn('EZ-Tree unavailable',error);}
 return {world,height};
}
