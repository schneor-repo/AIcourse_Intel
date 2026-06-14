// Three.js 3D Scene Setup
const canvas = document.getElementById('canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / 400, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });

// Set renderer size
renderer.setSize(window.innerWidth, 400);
renderer.setClearColor(0x000000, 0);
camera.position.z = 5;

// Function to create a gear
function createGear(radius, teeth, thickness, position, color, rotation = 0) {
    const group = new THREE.Group();
    
    // Gear base
    const baseGeometry = new THREE.CylinderGeometry(radius, radius, thickness, 32);
    const material = new THREE.MeshPhongMaterial({ color: color });
    const base = new THREE.Mesh(baseGeometry, material);
    group.add(base);
    
    // Add teeth
    const toothGeometry = new THREE.BoxGeometry(0.3, 0.8, thickness);
    for (let i = 0; i < teeth; i++) {
        const angle = (i / teeth) * Math.PI * 2;
        const tooth = new THREE.Mesh(toothGeometry, material);
        tooth.position.x = Math.cos(angle) * (radius + 0.4);
        tooth.position.y = Math.sin(angle) * (radius + 0.4);
        tooth.rotation.z = angle;
        group.add(tooth);
    }
    
    group.position.copy(position);
    group.rotation.z = rotation;
    return group;
}

// Create main gear (center)
const gear1 = createGear(1.2, 12, 0.5, new THREE.Vector3(0, 0, 0), 0x667eea);
scene.add(gear1);

// Create secondary gear (right)
const gear2 = createGear(0.8, 10, 0.4, new THREE.Vector3(3, 0, 0), 0x764ba2, Math.PI / 2);
scene.add(gear2);

// Create wrench shape (left)
const wrenchGroup = new THREE.Group();
const wrenchHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 2, 16),
    new THREE.MeshPhongMaterial({ color: 0xff6b35 })
);
wrenchHandle.position.y = 0.5;
wrenchGroup.add(wrenchHandle);

const wrenchHead = new THREE.Mesh(
    new THREE.TorusGeometry(0.4, 0.15, 16, 32),
    new THREE.MeshPhongMaterial({ color: 0xff6b35 })
);
wrenchHead.position.y = 1.8;
wrenchHead.rotation.x = Math.PI / 2;
wrenchGroup.add(wrenchHead);

wrenchGroup.position.x = -3;
scene.add(wrenchGroup);

// Add lighting
const light1 = new THREE.DirectionalLight(0xffffff, 0.8);
light1.position.set(5, 5, 5);
scene.add(light1);

const light2 = new THREE.DirectionalLight(0x667eea, 0.5);
light2.position.set(-5, -5, 5);
scene.add(light2);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Rotate engineering objects
    gear1.rotation.z += 0.01;
    gear2.rotation.z -= 0.015;  // Opposite direction for gear interaction effect
    wrenchGroup.rotation.y += 0.005;
    wrenchGroup.rotation.x += 0.003;

    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / 400;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, 400);
});

animate();
