import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

class Coffee3DStage {
  constructor() {
    this.slot = document.getElementById('hero-3d-slot');
    if (!this.slot) return;

    this.width = this.slot.clientWidth || 64;
    this.height = this.slot.clientHeight || 64;

    // Прозрачный рендерер внутри слота шапки
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, this.width / this.height, 0.1, 100);
    this.camera.position.set(0, 0.6, 3.2);

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.slot.appendChild(this.renderer.domElement);

    // Мягкий студийный свет для кофейных и золотых материалов
    const ambientLight = new THREE.AmbientLight(0xfff5e4, 1.8);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight.position.set(3, 5, 4);
    this.scene.add(dirLight);

    this.activeModel = null;
    this.loader = new GLTFLoader();

    // Временный 3D-элемент (золотое кофейное зерно / медальон), пока нет .glb модели
    this.initPlaceholder();
    this.animate();
  }

  initPlaceholder() {
    const geometry = new THREE.TorusKnotGeometry(0.55, 0.18, 64, 16);
    const material = new THREE.MeshStandardMaterial({
      color: 0xc59b5f,
      metalness: 0.65,
      roughness: 0.28
    });
    this.activeModel = new THREE.Mesh(geometry, material);
    this.scene.add(this.activeModel);
  }

  // Метод на будущее: вызов loadModel('./assets/cup.glb') заменит заглушку на 3D-модель
  loadModel(url, scale = 1) {
    this.loader.load(
      url,
      (gltf) => {
        if (this.activeModel) {
          this.scene.remove(this.activeModel);
        }
        this.activeModel = gltf.scene;
        this.activeModel.scale.set(scale, scale, scale);
        this.scene.add(this.activeModel);
      },
      undefined,
      (err) => console.error('Ошибка загрузки 3D-модели:', err)
    );
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    if (this.activeModel) {
      this.activeModel.rotation.y += 0.015;
      this.activeModel.position.y = Math.sin(Date.now() * 0.0025) * 0.08;
    }
    this.renderer.render(this.scene, this.camera);
  }
}

// Запускаем 3D-модуль
const coffee3D = new Coffee3DStage();
window.coffee3D = coffee3D; // Доступно из консоли для быстрой проверки моделей