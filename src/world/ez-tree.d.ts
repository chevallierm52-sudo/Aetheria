declare module '@dgreenheck/ez-tree' {
 import { Group } from 'three';
 export class Tree extends Group { options: {seed:number}; generate():void; }
}
