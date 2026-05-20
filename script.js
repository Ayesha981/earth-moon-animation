// ===============================
// SCENE SETUP
// ===============================
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(0, 2, 6);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// ===============================
// LIGHT (RIGHT SIDE SUN)
// ===============================
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 0, 0);
scene.add(light);

scene.add(new THREE.AmbientLight(0x222222));

// ===============================
// TEXTURES
// ===============================
const loader = new THREE.TextureLoader();

const earthTexture = loader.load(
    "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg"
);

const moonTexture = loader.load(
    "https://upload.wikimedia.org/wikipedia/commons/e/e1/FullMoon2010.jpg"
);

// ===============================
// EARTH
// ===============================
const earth = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 32),
    new THREE.MeshStandardMaterial({ map: earthTexture })
);
scene.add(earth);

// ===============================
// MOON
// ===============================
const moon = new THREE.Mesh(
    new THREE.SphereGeometry(0.27, 32, 32),
    new THREE.MeshStandardMaterial({ map: moonTexture })
);
scene.add(moon);

// ===============================
// ANIMATION
// ===============================
let angle = 0;

function animate() {
    requestAnimationFrame(animate);

    // Earth rotation
    earth.rotation.y += 0.002;

    // Moon orbit
    angle += 0.01;

    moon.position.x = Math.cos(angle) * 2;
    moon.position.z = Math.sin(angle) * 2;

    // Moon rotation
    moon.rotation.y += 0.01;

    renderer.render(scene, camera);
}

animate();

// ===============================
// RESIZE
// ===============================
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
