import * as THREE from 'three';

export class Weapon {
    constructor(camera, scene) {
        this.camera = camera;
        this.scene = scene;

        this.ammo = 30;
        this.reserveAmmo = 90;
        this.maxAmmo = 30;

        this.raycaster = new THREE.Raycaster();

        // Setup input for reload
        document.addEventListener('keydown', (e) => {
            if (e.code === 'KeyR') this.reload();
        });
    }

    shoot(objects) {
        if (this.ammo <= 0) return false;

        this.ammo--;
        this.updateHUD();

        this.createMuzzleFlash();

        this.raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);
        const intersects = this.raycaster.intersectObjects(objects);

        if (intersects.length > 0) {
            const hit = intersects[0];
            this.createImpact(hit.point);

            // Return the object hit so we can process damage in main loop or Enemy class
            return hit.object;
        }
        return null;
    }

    reload() {
        if (this.reserveAmmo > 0 && this.ammo < this.maxAmmo) {
            const needed = this.maxAmmo - this.ammo;
            const take = Math.min(needed, this.reserveAmmo);
            this.ammo += take;
            this.reserveAmmo -= take;
            this.updateHUD();
            console.log("Reloaded");
        }
    }

    createMuzzleFlash() {
        const flash = new THREE.PointLight(0xffff00, 2, 10);
        flash.position.copy(this.camera.position);
        const dir = new THREE.Vector3();
        this.camera.getWorldDirection(dir);
        flash.position.add(dir.multiplyScalar(2));
        this.scene.add(flash);
        setTimeout(() => this.scene.remove(flash), 50);
    }

    createImpact(position) {
        const geometry = new THREE.SphereGeometry(0.2, 8, 8);
        const material = new THREE.MeshBasicMaterial({ color: 0x000000 });
        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.copy(position);
        this.scene.add(sphere);
        setTimeout(() => this.scene.remove(sphere), 1000);
    }

    updateHUD() {
        const ammoEl = document.getElementById('ammo');
        const reserveEl = document.getElementById('reserve');
        if (ammoEl) ammoEl.textContent = this.ammo;
        if (reserveEl) reserveEl.textContent = this.reserveAmmo;
    }
}
