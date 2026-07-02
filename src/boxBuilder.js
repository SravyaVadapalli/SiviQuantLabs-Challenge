import * as THREE from 'three';
import { scene } from './scene';

let dielinePlane = null;

export function displayDieline(textureURL) {

    // Remove previous plane if one exists
    if (dielinePlane) {
        scene.remove(dielinePlane);
    }

    const textureLoader = new THREE.TextureLoader();

    textureLoader.load(textureURL, (texture) => {

        const geometry = new THREE.PlaneGeometry(4, 4);

        const material = new THREE.MeshStandardMaterial({
            map: texture,
            side: THREE.DoubleSide
        });

        dielinePlane = new THREE.Mesh(geometry, material);

        // Lay the image flat
        dielinePlane.rotation.x = -Math.PI / 2;

        scene.add(dielinePlane);

    });

}