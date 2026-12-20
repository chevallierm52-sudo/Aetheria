import * as T from 'three';
import { Planet, PlanetRenderer } from 'procedural-planets';

export function createAdvanced(renderer: T.WebGLRenderer, scene: T.Scene) {
  // Keep the library's native radius/relief ratio and normalize world scale.
  const radius = 2000;
  const planet = new Planet({
    preset: 'alien', radius, heightScale: 80, seed: 42,
    maxDepth: 3, splitFactor: 1.2,
    treesEnabled: false, cloudsEnabled: false, weatherEnabled: false,
    lightSource: new T.Vector3(4, 2, 3).normalize(),
  });
  planet.scale.setScalar(1 / radius);
  const pass = new PlanetRenderer(renderer);
  scene.add(planet);
  planet.visible = false;
  return {
    planet,
    render(camera: T.PerspectiveCamera) { pass.render(scene, camera); },
    set(seed: number, sea: number) {
      planet.set({ seed, seaLevel: Math.max(0, Math.min(0.9, 0.5 + sea * 5)) });
    },
  };
}
