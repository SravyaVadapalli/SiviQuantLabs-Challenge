import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export let scene;
export let camera;
export let renderer;
export function initScene() {
    // Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111111);

    // Camera
    camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    camera.position.set(3, 3, 6);

    // Renderer
    renderer = new THREE.WebGLRenderer({
        antialias: true
    });

    const viewer = document.getElementById("viewer");

    renderer.setSize(viewer.clientWidth, viewer.clientHeight);
    viewer.appendChild(renderer.domElement);
    renderer.setPixelRatio(window.devicePixelRatio);

    document.getElementById("viewer").appendChild(renderer.domElement);

    // Orbit Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // Ambient Light
    const ambientLight = new THREE.AmbientLight(0xffffff, 2);
    scene.add(ambientLight);

    // Directional Light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
    directionalLight.position.set(5, 10, 5);
    scene.add(directionalLight);

    // Grid Helper
    const gridHelper = new THREE.GridHelper(10, 10);
    scene.add(gridHelper);

    // Axes Helper
    const axesHelper = new THREE.AxesHelper(3);
    scene.add(axesHelper);

    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);

        controls.update();

        renderer.render(scene, camera);
    }

    animate();

    // Responsive Window Resize
    window.addEventListener('resize', () => {
        const viewer = document.getElementById("viewer");
        camera.aspect = viewer.clientWidth / viewer.clientHeight;
        camera.updateProjectionMatrix();

        renderer.setSize(viewer.clientWidth, viewer.clientHeight);
    });
}