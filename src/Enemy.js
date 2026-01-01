import * as THREE from 'three';

export class Enemy {
    constructor(scene, position) {
        this.scene = scene;
        this.health = 100;
        this.alive = true;

        // Simple Capsule representation
        const geometry = new THREE.CapsuleGeometry(5, 15, 4, 8);
        const material = new THREE.MeshLambertMaterial({ color: 0xff0000 });
        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.position.copy(position);
        this.mesh.position.y += 12.5; // Half height offset

        // Tag user data for identification
        this.mesh.userData = { type: 'enemy', entity: this };

        this.scene.add(this.mesh);
    }

    takeDamage(amount) {
        if (!this.alive) return;

        this.health -= amount;

        // Visual feedback
        this.mesh.material.color.setHex(0xffffff);
        setTimeout(() => {
            if (this.alive) this.mesh.material.color.setHex(0xff0000);
        }, 100);

        if (this.health <= 0) {
            this.die();
        }
    }

    die() {
        this.alive = false;
        this.mesh.rotation.x = Math.PI / 2; // Fall over
        this.mesh.position.y = 2.5;
        this.mesh.material.color.setHex(0x330000); // Dark red
        console.log("Enemy Died");
    }
}
