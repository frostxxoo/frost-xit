// Abas
const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.content');

function activateTab(tab) {
  tabs.forEach(t => t.classList.remove('active'));
  contents.forEach(c => c.classList.remove('active'));
  tab.classList.add('active');
  document.getElementById(tab.getAttribute('data-tab')).classList.add('active');
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('touchstart', () => activateTab(tab), { passive: true });
});

// Partículas
const canvas = document.getElementById('particles-bg');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

for (let i = 0; i < 100; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2 + 1,
    color: '#FFFFFF',
    vx: Math.random() * 0.5 - 0.25,
    vy: Math.random() * 0.5 - 0.25
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  });
}

function updateParticles() {
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx = -p.vx;
    if (p.y < 0 || p.y > canvas.height) p.vy = -p.vy;
  });
}

function loopParticles() {
  drawParticles();
  updateParticles();
  requestAnimationFrame(loopParticles);
}
loopParticles();

// Mensagem de sucesso
function showSuccessMessage(message) {
  const successMessage = document.createElement('div');
  successMessage.textContent = message;
  Object.assign(successMessage.style, {
    position: 'absolute',
    top: '50px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#b50404',
    color: '#000',
    padding: '10px 20px',
    borderRadius: '5px',
    fontSize: '16px',
    zIndex: '1000',
    boxShadow: '0 0 10px rgba(0, 255, 153, 0.8)'
  });
  document.body.appendChild(successMessage);
  setTimeout(() => successMessage.remove(), 3000);
}

document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
  checkbox.addEventListener('change', function () {
    if (this.checked) {
      showSuccessMessage(`${this.parentElement.textContent.trim()} ativado com sucesso😈!`);
    }
  });
});
