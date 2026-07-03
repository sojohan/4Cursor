let scene, camera, renderer, line, controls;
let cameraDistance = 80;

function init3D() {
    const canvas = document.getElementById('canvas3d');
    const container = canvas.parentElement;
    
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8f9fa);
    
    camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.set(40, 40, 40);
    camera.lookAt(0, 0, 25);
    
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(50, 50, 50);
    scene.add(directionalLight);
    
    addAxes();
    addGrid();
    
    window.addEventListener('resize', onWindowResize);
    
    setupMouseControls();
    
    animate();
}

function addAxes() {
    const axesHelper = new THREE.AxesHelper(30);
    scene.add(axesHelper);
    
    const loader = new THREE.FontLoader();
    const createTextLabel = (text, position, color) => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 128;
        canvas.height = 64;
        context.font = 'Bold 48px Arial';
        context.fillStyle = color;
        context.textAlign = 'center';
        context.fillText(text, 64, 48);
        
        const texture = new THREE.CanvasTexture(canvas);
        const spriteMaterial = new THREE.SpriteMaterial({ map: texture });
        const sprite = new THREE.Sprite(spriteMaterial);
        sprite.position.copy(position);
        sprite.scale.set(5, 2.5, 1);
        scene.add(sprite);
    };
    
    createTextLabel('X', new THREE.Vector3(35, 0, 0), '#ff0000');
    createTextLabel('Y', new THREE.Vector3(0, 35, 0), '#00ff00');
    createTextLabel('Z', new THREE.Vector3(0, 0, 35), '#0000ff');
}

function addGrid() {
    const gridHelper = new THREE.GridHelper(60, 20, 0xcccccc, 0xeeeeee);
    gridHelper.position.y = 0;
    scene.add(gridHelper);
}

function setupMouseControls() {
    const canvas = document.getElementById('canvas3d');
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotation = { x: 0, y: 0 };
    
    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        previousMousePosition = { x: e.clientX, y: e.clientY };
    });
    
    canvas.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const deltaX = e.clientX - previousMousePosition.x;
            const deltaY = e.clientY - previousMousePosition.y;
            
            rotation.y += deltaX * 0.005;
            rotation.x += deltaY * 0.005;
            
            rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, rotation.x));
            
            updateCameraPosition();
            
            previousMousePosition = { x: e.clientX, y: e.clientY };
        }
    });
    
    canvas.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    canvas.addEventListener('mouseleave', () => {
        isDragging = false;
    });
    
    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        cameraDistance += e.deltaY * 0.05;
        cameraDistance = Math.max(20, Math.min(200, cameraDistance));
        updateCameraPosition();
    });
    
    function updateCameraPosition() {
        const x = cameraDistance * Math.sin(rotation.y) * Math.cos(rotation.x);
        const y = cameraDistance * Math.sin(rotation.x);
        const z = cameraDistance * Math.cos(rotation.y) * Math.cos(rotation.x);
        
        camera.position.set(x, y + 25, z + 25);
        camera.lookAt(0, 0, 25);
    }
}

function onWindowResize() {
    const container = document.getElementById('canvas3d').parentElement;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}

function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}

function solveLorenz(x0, y0, z0, sigma, rho, beta, dt, steps) {
    const points = [];
    let x = x0, y = y0, z = z0;
    
    for (let i = 0; i < steps; i++) {
        points.push(new THREE.Vector3(x, y, z));
        
        const dx = sigma * (y - x);
        const dy = x * (rho - z) - y;
        const dz = x * y - beta * z;
        
        x += dx * dt;
        y += dy * dt;
        z += dz * dt;
    }
    
    return points;
}

function createColorGradient(points) {
    const colors = [];
    const numPoints = points.length;
    
    for (let i = 0; i < numPoints; i++) {
        const t = i / numPoints;
        
        const r = Math.sin(t * Math.PI * 2) * 0.5 + 0.5;
        const g = Math.sin(t * Math.PI * 2 + Math.PI * 2/3) * 0.5 + 0.5;
        const b = Math.sin(t * Math.PI * 2 + Math.PI * 4/3) * 0.5 + 0.5;
        
        colors.push(r, g, b);
    }
    
    return colors;
}

function visualizeAttractor(points) {
    if (line) {
        scene.remove(line);
        line.geometry.dispose();
        line.material.dispose();
    }
    
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    
    const colors = createColorGradient(points);
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    
    const material = new THREE.LineBasicMaterial({
        vertexColors: true,
        linewidth: 2
    });
    
    line = new THREE.Line(geometry, material);
    scene.add(line);
    
    const startGeometry = new THREE.SphereGeometry(0.8, 16, 16);
    const startMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x00ff00,
        emissive: 0x00ff00,
        emissiveIntensity: 0.5
    });
    const startSphere = new THREE.Mesh(startGeometry, startMaterial);
    startSphere.position.copy(points[0]);
    scene.add(startSphere);
    
    const endGeometry = new THREE.SphereGeometry(0.8, 16, 16);
    const endMaterial = new THREE.MeshPhongMaterial({ 
        color: 0xff0000,
        emissive: 0xff0000,
        emissiveIntensity: 0.5
    });
    const endSphere = new THREE.Mesh(endGeometry, endMaterial);
    endSphere.position.copy(points[points.length - 1]);
    scene.add(endSphere);
}

function solve() {
    const x0 = parseFloat(document.getElementById('x0').value);
    const y0 = parseFloat(document.getElementById('y0').value);
    const z0 = parseFloat(document.getElementById('z0').value);
    const sigma = parseFloat(document.getElementById('sigma').value);
    const rho = parseFloat(document.getElementById('rho').value);
    const beta = parseFloat(document.getElementById('beta').value);
    const dt = parseFloat(document.getElementById('dt').value);
    const steps = parseInt(document.getElementById('steps').value);
    
    if (isNaN(x0) || isNaN(y0) || isNaN(z0) || isNaN(sigma) || 
        isNaN(rho) || isNaN(beta) || isNaN(dt) || isNaN(steps)) {
        alert('Please enter valid numbers for all parameters');
        return;
    }
    
    if (steps <= 0 || steps > 100000) {
        alert('Number of steps must be between 1 and 100000');
        return;
    }
    
    const points = solveLorenz(x0, y0, z0, sigma, rho, beta, dt, steps);
    visualizeAttractor(points);
}

function resetView() {
    camera.position.set(40, 40, 40);
    camera.lookAt(0, 0, 25);
    cameraDistance = 80;
}

function setPreset(preset) {
    const presets = {
        classic: { x0: 1, y0: 1, z0: 1 },
        offset: { x0: 10, y0: 10, z0: 10 },
        chaotic: { x0: 0.1, y0: 0, z0: 0 },
        symmetric: { x0: -5, y0: -5, z0: 20 }
    };
    
    const values = presets[preset];
    if (values) {
        document.getElementById('x0').value = values.x0;
        document.getElementById('y0').value = values.y0;
        document.getElementById('z0').value = values.z0;
    }
}

window.addEventListener('load', () => {
    init3D();
    solve();
});
