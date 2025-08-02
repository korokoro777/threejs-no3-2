import * as THREE from "three";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const scene = new THREE.Scene();
const canvas = document.querySelector('#canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
});
//const renderer = new THREE.WebGLRenderer({ antialias: true });
//document.body.appendChild(renderer.domElement);
// const axes = new THREE.AxisHelper(25);
// scene.add(axes);
const cameraPole = new THREE.Object3D();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  500
);
camera.position.z = 2;
camera.position.y = 2;
scene.add(cameraPole);
cameraPole.add(camera);
const controls = new OrbitControls( camera, document.body );
//ライト
const directionalLight = new THREE.DirectionalLight(0xffffff);
cameraPole.add(directionalLight);

const mousePosition = new THREE.Vector2();//正規化したマウス座標格納用
const normal = new THREE.Vector3();//カメラの法線格納用
const point = new THREE.Vector3();//交点の座標格納用
const plane = new THREE.Plane();
const rayCaster = new THREE.Raycaster();
window.addEventListener('pointermove',  (e) =>{
  mousePosition.x = (e.clientX / window.innerWidth) * 2 - 1;
  mousePosition.y = -(e.clientY / window.innerHeight) * 2 + 1;
  //normal　カメラの位置を正規化
  normal.copy(camera.position).normalize();
  //カメラの法線と原点で平面を作成
  plane.setFromNormalAndCoplanarPoint(normal, scene.position);
  //カメラからマウス座標に向かう光線を作成
  rayCaster.setFromCamera(mousePosition, camera);
  //光線が平面と交差する場合の交点の座標
  rayCaster.ray.intersectPlane(plane, point)
});
window.addEventListener('click', ()=>{
  const color = randomColor()
  const sphere = new THREE.SphereGeometry(0.1,30,30)
  const material = new THREE.MeshLambertMaterial({ color, opacity: 0.7 });
  const mesh = new THREE.Mesh(sphere, material); 
  scene.add(mesh);
  mesh.position.copy(point)
})

init();
renderer.setAnimationLoop(animate);
window.addEventListener("resize", init);
function animate() {
  cameraPole.rotation.y += 0.01
  renderer.render(scene, camera);
}
function init() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  resizeRendererToDisplaySize(renderer);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
function resizeRendererToDisplaySize(renderer) {
  const canvas = renderer.domElement;
  const pixelRatio = window.devicePixelRatio;
  const width = (canvas.clientWidth * pixelRatio) | 0;
  const height = (canvas.clientHeight * pixelRatio) | 0;
  const needResize = canvas.width !== width || canvas.height !== height;
  if (needResize) {
    renderer.setSize(width, height, false);
  }
  return needResize;
}
//ランダム
function rand(min, max) {
  if (max === undefined) {
    max = min;
    min = 0;
  }
  return min + (max - min) * Math.random();
}
function randomColor() {
  return `hsl(${rand(360) | 0}, ${rand(50, 100) | 0}%, 50%)`;
}