import * as THREE from 'three';
import { Player } from './Player.js';
import { Weapon } from './Weapon.js';
import { Map } from './Map.js';
import { Enemy } from './Enemy.js';

let scene, camera, renderer;
let player, weapon, gameMap;
let enemies = [];
let prevTime = performance.now();

init();
animate();

function init() {
    // 1. Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87CEEB);
    scene.fog = new THREE.Fog(0x87CEEB, 0, 750);

    // 2. Camera
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.y = 10;

    // 3. Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    // 4. Light
    const light = new THREE.HemisphereLight(0xeeeeff, 0x777788, 0.75);
    light.position.set(0.5, 1, 0.75);
    scene.add(light);

    // 5. Game Objects
    player = new Player(camera, document.body);
    scene.add(player.getObject());

    weapon = new Weapon(camera, scene);

    gameMap = new Map(scene);

    // Spawn Enemies
    for (let i = 0; i < 5; i++) {
        const x = (Math.random() - 0.5) * 100;
        const z = (Math.random() - 0.5) * 100 - 50; // In front
        enemies.push(new Enemy(scene, new THREE.Vector3(x, 0, z)));
    }

    // 6. Event Listeners
    window.addEventListener('resize', onWindowResize);
    document.addEventListener('mousedown', onMouseDown);

    // Lock controls UI
    const instructions = document.getElementById('instructions');
    instructions.addEventListener('click', () => player.lock());
    player.controls.addEventListener('lock', () => instructions.style.display = 'none');
    player.controls.addEventListener('unlock', () => instructions.style.display = 'block');
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function onMouseDown(event) {
    if (!player.controls.isLocked) return;

    if (event.button === 0) {
        // Collect all objects that can be shot (Map + Enemies)
        let targets = gameMap.getCollidables();
        enemies.forEach(e => {
            if (e.alive) targets.push(e.mesh);
        });

        const hitObject = weapon.shoot(targets);
        if (hitObject) {
            // Check if it's an enemy
            if (hitObject.userData && hitObject.userData.type === 'enemy') {
                hitObject.userData.entity.takeDamage(34); // 3 shots to kill
            }
        }
    }
}

function animate() {
    requestAnimationFrame(animate);

    const time = performance.now();
    const delta = (time - prevTime) / 1000;

    player.update(delta);

    prevTime = time;
    renderer.render(scene, camera);
}
