const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('bg3d').appendChild(renderer.domElement);

// Lights
const light = new THREE.PointLight(0xffffff, 1.5);
light.position.set(5, 5, 5);
scene.add(light);

// Camera
camera.position.z = 5;

// Create multiple "food" objects (as shapes)

// 🍔 Burger - Torus
const burgerGeo = new THREE.TorusGeometry(0.6, 0.2, 16, 100);
const burgerMat = new THREE.MeshStandardMaterial({ color: 0xcc6600 });
const burger = new THREE.Mesh(burgerGeo, burgerMat);
burger.position.set(-2, 1, 0);
scene.add(burger);

// 🍕 Pizza - Cone
const pizzaGeo = new THREE.ConeGeometry(0.5, 1.2, 32);
const pizzaMat = new THREE.MeshStandardMaterial({ color: 0xff9900 });
const pizza = new THREE.Mesh(pizzaGeo, pizzaMat);
pizza.position.set(0, -1, 0);
scene.add(pizza);

// 🥤 Drink - Cylinder
const drinkGeo = new THREE.CylinderGeometry(0.4, 0.4, 1.2, 32);
const drinkMat = new THREE.MeshStandardMaterial({ color: 0x00ccff });
const drink = new THREE.Mesh(drinkGeo, drinkMat);
drink.position.set(2, 1, 0);
scene.add(drink);

// Animate
function animate() {
  requestAnimationFrame(animate);

  // Animations
  burger.rotation.x += 0.01;
  burger.rotation.y += 0.01;

  pizza.rotation.y += 0.015;
  pizza.position.y = Math.sin(Date.now() * 0.002) * 1;

  drink.rotation.y += 0.01;
  drink.rotation.x = Math.sin(Date.now() * 0.0015) * 0.5;

  renderer.render(scene, camera);
}
animate();

// Responsive Resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
// Scroll-based fade-in animation
const fadeEls = document.querySelectorAll('.fade-in');

function revealOnScroll() {
  fadeEls.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (top < windowHeight - 50) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll('.luxury-card');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate__animated', 'animate__zoomIn');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => observer.observe(card));
});

document.querySelectorAll('.feature-card').forEach(card => {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate__animated', 'animate__fadeInUp');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  observer.observe(card);
});