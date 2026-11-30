// main.js – entry point (Task 1: Omar, wired together in Task 7: Eyad)
// Creates the scene, camera, renderer and OrbitControls, calls every module once,
// then runs the requestAnimationFrame loop that updates them each frame.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createCity } from './city.js';
import { createSun } from './sun.js';
import { initPanels } from './panels.js';
import { initUI } from './ui.js';

// --- Scene, camera, renderer -------------------------------------------
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // sky blue; sun.js may change it over the day

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 1000);
camera.position.set(60, 50, 60);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;                  // required for building shadows
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// --- Modules -------------------------------------------------------------
const city = createCity(scene);                                   // Task 3
const sun = createSun(scene);                                     // Task 4
const panels = initPanels(scene, camera, renderer, city);         // Task 5
const ui = initUI();                                              // Task 6

// --- Render loop ---------------------------------------------------------
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();

  ui.tick(dt);                                  // advances the simulated hour when playing
  sun.update(ui.state.month, ui.state.hour);    // moves the sun + light
  panels.update(sun.getDirection());            // shade check (raycasting)
  ui.showPower(panels.getTotalPowerKW(), dt);

  controls.update();
  renderer.render(scene, camera);
}
animate();
