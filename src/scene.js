import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// Exported objects so other modules can use them
export let scene;
export let camera;
export let renderer;
export let controls;

// Clock for animations
export const clock = new THREE.Clock();

// Animation callback
let animationCallback = null;

// Allow animation.js to register its animation function
export function setAnimationCallback(callback) {
    animationCallback = callback;
}

export function initScene() {

    // ------------------------
    // Scene
    // ------------------------

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x181818);

    // ------------------------
    // Viewer Container
    // ------------------------

    const viewer = document.getElementById("viewer");

    // ------------------------
    // Camera
    // ------------------------

    camera = new THREE.PerspectiveCamera(
        60,
        viewer.clientWidth / viewer.clientHeight,
        0.1,
        1000
    );

    camera.position.set(6, 6, 6);

    // ------------------------
    // Renderer
    // ------------------------

    renderer = new THREE.WebGLRenderer({
        antialias: true
    });

    renderer.setPixelRatio(window.devicePixelRatio);

    renderer.setSize(
        viewer.clientWidth,
        viewer.clientHeight
    );

    renderer.shadowMap.enabled = true;

    viewer.appendChild(renderer.domElement);

    // ------------------------
    // Orbit Controls
    // ------------------------

    controls = new OrbitControls(
        camera,
        renderer.domElement
    );

    controls.enableDamping = true;

    controls.dampingFactor = 0.05;

    controls.target.set(0, 0, 0);

    // ------------------------
    // Ambient Light
    // ------------------------

    const ambientLight = new THREE.AmbientLight(
        0xffffff,
        2
    );

    scene.add(ambientLight);

    // ------------------------
    // Directional Light
    // ------------------------

    const directionalLight = new THREE.DirectionalLight(
        0xffffff,
        2
    );

    directionalLight.position.set(
        10,
        15,
        10
    );

    directionalLight.castShadow = true;

    scene.add(directionalLight);

    // ------------------------
    // Ground Plane
    // ------------------------

    const ground = new THREE.Mesh(

        new THREE.PlaneGeometry(
            20,
            20
        ),

        new THREE.MeshStandardMaterial({

            color: 0x2d2d2d,

            side: THREE.DoubleSide

        })

    );

    ground.rotation.x = -Math.PI / 2;

    ground.receiveShadow = true;

    scene.add(ground);

    // ------------------------
    // Grid Helper
    // ------------------------

    const grid = new THREE.GridHelper(
        20,
        20,
        0x666666,
        0x444444
    );

    scene.add(grid);

    // ------------------------
    // Axes Helper
    // ------------------------

    const axes = new THREE.AxesHelper(3);

    scene.add(axes);

    // ------------------------
    // Animation Loop
    // ------------------------

    function animate() {

        requestAnimationFrame(animate);

        controls.update();

        if (animationCallback) {

            animationCallback(
                clock.getDelta()
            );

        }

        renderer.render(
            scene,
            camera
        );

    }

    animate();

    // ------------------------
    // Resize
    // ------------------------

    window.addEventListener(
        "resize",
        () => {

            camera.aspect =
                viewer.clientWidth /
                viewer.clientHeight;

            camera.updateProjectionMatrix();

            renderer.setSize(
                viewer.clientWidth,
                viewer.clientHeight
            );

        }
    );

}