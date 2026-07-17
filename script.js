import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

/* ===========================
   Scene
=========================== */
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

/* ===========================
   Camera
=========================== */
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 4, 18);

/* ===========================
   Renderer
=========================== */
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#bg"),
  antialias: true,
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

/* ===========================
   Lights
=========================== */
const ambient = new THREE.AmbientLight(0xffffff, 1.5);
scene.add(ambient);

const light = new THREE.PointLight(0xff3366, 40);
light.position.set(0, 5, 5);
scene.add(light);

/* ===========================
   Controls
=========================== */
const controls = new OrbitControls(
  camera,
  renderer.domElement
);

controls.enablePan = false;
controls.enableDamping = true;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.3;

/* ===========================
   Stars
=========================== */
const starsGeometry = new THREE.BufferGeometry();
const stars = [];

for (let i = 0; i < 3000; i++) {
  stars.push(
    (Math.random() - 0.5) * 200,
    (Math.random() - 0.5) * 200,
    (Math.random() - 0.5) * 200
  );
}

starsGeometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(stars, 3)
);

const starsMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.12,
});

const starField = new THREE.Points(
  starsGeometry,
  starsMaterial
);

scene.add(starField);

/* ===========================
   Heart
=========================== */

const heartGroup = new THREE.Group();
scene.add(heartGroup);

const heartGeometry = new THREE.BufferGeometry();
const heartVertices = [];
const heartParticles = 9000;

for (let i = 0; i < heartParticles; i++) {

    const t = Math.random() * Math.PI * 2;

    const x = 16 * Math.pow(Math.sin(t), 3);

    const y =
        13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t);

    const depth = (Math.random() - 0.5) * 2;

    heartVertices.push(

        x * 0.28 + (Math.random() - 0.5) * 0.08,

        y * 0.28 + (Math.random() - 0.5) * 0.08,

        depth

    );

}

heartGeometry.setAttribute(

    "position",

    new THREE.Float32BufferAttribute(

        heartVertices,

        3

    )

);

const heartMaterial = new THREE.PointsMaterial({

    color: 0xff2255,

    size: 0.05,

    transparent: true,

    opacity: 1,

    depthWrite: false

});

const heart = new THREE.Points(

    heartGeometry,

    heartMaterial

);

heart.position.y = 3;

heartGroup.add(heart);

/* ===========================
   Front & Back Photos
=========================== */

/*=========================
PHOTOS
=========================*/

const loader = new THREE.TextureLoader();

const frontTexture = loader.load("nessa-front.jpg");
const backTexture  = loader.load("nessa-back.jpg");

const photoGeometry = new THREE.PlaneGeometry(0.9,1.2);

const frontPhoto = new THREE.Mesh(

    photoGeometry,

    new THREE.MeshBasicMaterial({

        map: frontTexture,

        transparent:true,

        side:THREE.FrontSide

    })

);

frontPhoto.position.set(0,3,0.02);

heartGroup.add(frontPhoto);
frontPhoto.renderOrder = 2;

const backPhoto = new THREE.Mesh(

    photoGeometry,

new THREE.MeshBasicMaterial({

    map: frontTexture,

    transparent: true,

    side: THREE.DoubleSide,

    depthTest: false

})

);

backPhoto.position.set(0,3,-0.02);

backPhoto.rotation.y = 0;
backPhoto.rotateY(Math.PI);

heartGroup.add(backPhoto);
backPhoto.renderOrder = 2;

/* ===========================
   Glow
=========================== */

const glowGeometry = new THREE.SphereGeometry(
    0.65,
    32,
    32
);

const glowMaterial = new THREE.MeshBasicMaterial({
    color: 0xff2255,
    transparent: true,
    opacity: 0.005,
    depthWrite: false
});


const glow = new THREE.Mesh(

    glowGeometry,

    glowMaterial

);

glow.position.copy(heart.position);

heartGroup.add(glow);

/* ===========================
   Energy Ring
=========================== */

const ringGeometry = new THREE.RingGeometry(3.8, 4.2, 128);

const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0xff3366,
    transparent: true,
    opacity: 0.35,
    side: THREE.FrontSide
});

const energyRing = new THREE.Mesh(
    ringGeometry,
    ringMaterial
);

energyRing.rotation.x = -Math.PI / 2;
energyRing.position.y = -2.4;

scene.add(energyRing);

/* ===========================
   Floating Hearts
=========================== */

const floatingHearts = [];

const heartTexture = createHeartTexture();

const heartSpriteMaterial = new THREE.SpriteMaterial({
    map: heartTexture,
    transparent: true
});

for (let i = 0; i < 80; i++) {

    const sprite = new THREE.Sprite(
        heartSpriteMaterial.clone()
    );

    sprite.position.set(
        (Math.random() - 0.5) * 30,
        Math.random() * 20 - 8,
        (Math.random() - 0.5) * 20
    );

    const s = 0.15 + Math.random() * 0.35;

    sprite.scale.set(s, s, s);

    sprite.userData.speed = 0.01 + Math.random() * 0.03;

    scene.add(sprite);

    floatingHearts.push(sprite);

}

/* ===========================
   Heart Texture
=========================== */

function createHeartTexture() {

    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;

    const ctx = canvas.getContext("2d");

    ctx.font = "96px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("❤️", 64, 64);

    return new THREE.CanvasTexture(canvas);

}

/* ===========================
   Resize
=========================== */

window.addEventListener("resize", () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

});

/* ===========================
   Animation
=========================== */

function animate() {

    requestAnimationFrame(animate);

    controls.update();

    starField.rotation.y += 0.0004;

    energyRing.rotation.z += 0.003;

    const ringPulse = 1 + Math.sin(Date.now() * 0.003) * 0.08;

    energyRing.scale.set(
        ringPulse,
        ringPulse,
        ringPulse
    );

    energyRing.material.opacity =
        0.25 + Math.sin(Date.now() * 0.003) * 0.1;

    for (const h of floatingHearts) {

        h.position.y += h.userData.speed;

        h.rotation.z += 0.01;

        if (h.position.y > 12) {

            h.position.y = -10;
            h.position.x = (Math.random() - 0.5) * 30;

        }

    }

    const pulse =
        1 + Math.sin(Date.now() * 0.004) * 0.04;

    heart.scale.set(
        pulse,
        pulse,
        pulse
    );

    glow.scale.set(
        pulse * 1.1,
        pulse * 1.1,
        pulse * 1.1
    );

    glow.material.opacity =
        0.08 + Math.sin(Date.now() * 0.004) * 0.03;

        const photoPulse = 1 + Math.sin(Date.now()*0.004)*0.04;


frontPhoto.scale.set(
    0.9 * photoPulse,
    1.2 * photoPulse,
    1
);

backPhoto.scale.set(
    0.9 * photoPulse,
    1.2 * photoPulse,
    1

);


heartGroup.rotation.y += 0.003;

const angle = ((heartGroup.rotation.y % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);

frontPhoto.visible = angle < Math.PI;
backPhoto.visible = angle >= Math.PI;

renderer.render(
    scene,
    camera
);
}

animate();