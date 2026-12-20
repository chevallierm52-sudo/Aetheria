import * as T from 'three';
import {createElevation} from '../terrain/fastTerrain';
export function createPlanet(seed:number,sea:number):T.Group {
 const group=new T.Group();
 const elevation=createElevation(seed);
 const geometry=new T.SphereGeometry(1,192,128);
 const p=geometry.attributes.position;
 const colors=new Float32Array(p.count*3);
 const color=new T.Color();
 for(let i=0;i<p.count;i++){
  const d=new T.Vector3().fromBufferAttribute(p,i).normalize();
  const h=elevation(d.x,d.y,d.z);
  d.multiplyScalar(1+h);p.setXYZ(i,d.x,d.y,d.z);
  color.set(h<sea+0.008?0xd4bb87:h<sea+0.04?0x318e78:h<sea+0.085?0x487b55:0xb6b5b0);
  colors.set([color.r,color.g,color.b],i*3);
 }
 geometry.setAttribute('color',new T.BufferAttribute(colors,3));geometry.computeVertexNormals();
 group.add(new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:0.95})));
 group.add(new T.Mesh(new T.SphereGeometry(1+sea,128,96),new T.MeshStandardMaterial({color:0x167b9b,roughness:0.28,metalness:0.15})));
 const atmosphere=new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.0);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n; varying vec3 v; void main(){float a=pow(1.0-abs(dot(normalize(n),normalize(v))),3.0);gl_FragColor=vec4(0.25,0.65,1.0,a*0.65);}'});
 group.add(new T.Mesh(new T.SphereGeometry(1.19,96,64),atmosphere));
 return group;
}
export function disposePlanet(group:T.Group):void {
 group.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();const m=o.material; if(Array.isArray(m))m.forEach(x=>x.dispose());else m.dispose();}});
}
