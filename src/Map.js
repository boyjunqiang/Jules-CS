import * as THREE from 'three';

export class Map {
    constructor(scene) {
        this.scene = scene;
        this.collidables = [];
        this.build();
    }

    build() {
        // Floor
        let floorGeometry = new THREE.PlaneGeometry(2000, 2000, 100, 100);
        floorGeometry.rotateX(- Math.PI / 2);

        // Checkboard texture
        const vertexColors = [];
        const positionAttribute = floorGeometry.getAttribute('position');
        for ( let i = 0; i < positionAttribute.count; i ++ ) {
            const x = positionAttribute.getX( i );
            const z = positionAttribute.getZ( i );
            if ((Math.floor(x/20) + Math.floor(z/20)) % 2 === 0) {
                 vertexColors.push(0.6, 0.6, 0.6);
            } else {
                 vertexColors.push(0.9, 0.9, 0.9);
            }
        }
        floorGeometry.setAttribute( 'color', new THREE.Float32BufferAttribute( vertexColors, 3 ) );

        const floorMaterial = new THREE.MeshBasicMaterial({ vertexColors: true });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        this.scene.add(floor);
        // Floor is usually not 'collidable' for shooting purposes in simple raycasts if we aim at head level,
        // but let's add it if we want bullet holes on floor.
        this.collidables.push(floor);

        // Walls / Crates
        const boxGeo = new THREE.BoxGeometry(20, 20, 20);
        const boxMat = new THREE.MeshLambertMaterial({ color: 0x8B4513 });

        for (let i = 0; i < 20; i++) {
            const box = new THREE.Mesh(boxGeo, boxMat);
            box.position.x = Math.floor(Math.random() * 20 - 10) * 20;
            box.position.y = 10;
            box.position.z = Math.floor(Math.random() * 20 - 10) * 20;
            this.scene.add(box);
            this.collidables.push(box);
        }

        // Long Wall
        const wallGeo = new THREE.BoxGeometry(200, 40, 10);
        const wallMat = new THREE.MeshLambertMaterial({ color: 0xC2B280 });
        const wall = new THREE.Mesh(wallGeo, wallMat);
        wall.position.set(0, 20, -50);
        this.scene.add(wall);
        this.collidables.push(wall);
    }

    getCollidables() {
        return this.collidables;
    }
}
