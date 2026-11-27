// 1. Canvas Network Animation (Distributed Backend Nodes)
const canvas = document.getElementById('network-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const mouse = { x: null, y: null, radius: 130 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

window.addEventListener('mousemove', (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});
window.addEventListener('mouseout', () => {
  mouse.x = null;
  mouse.y = null;
});

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.55;
    this.vy = (Math.random() - 0.5) * 0.55;
    this.size = Math.random() * 2 + 1;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

    if (mouse.x !== null && mouse.y !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.hypot(dx, dy);
      if (dist < mouse.radius) {
        this.x -= dx * 0.015;
        this.y -= dy * 0.015;
      }
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 240, 255, 0.55)';
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 16000));
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}
initParticles();

function animateNetwork() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0, 240, 255, ${0.14 * (1 - dist / 130)})`;
        ctx.lineWidth = 0.8;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateNetwork);
}
animateNetwork();

// 2. Typewriter Effect
const roles = [
  'Python & FastAPI Architect',
  'MySQL Database Optimizer',
  'Docker & Container Specialist',
  'High-Throughput Backend Engineer'
];
const typewriterEl = document.getElementById('typewriter');
let roleIdx = 0;
let charIdx = 0;
let isDeleting = false;

function typeLoop() {
  const current = roles[roleIdx];
  if (isDeleting) {
    typewriterEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
  } else {
    typewriterEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
  }

  let delay = isDeleting ? 40 : 75;
  if (!isDeleting && charIdx === current.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    delay = 350;
  }
  setTimeout(typeLoop, delay);
}
typeLoop();

// 3. Scroll Reveal & Animated Counters
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
revealEls.forEach((el) => observer.observe(el));

const metricVals = document.querySelectorAll('.metric-val');
metricVals.forEach((el) => {
  const target = parseFloat(el.dataset.target);
  const isFloat = target % 1 !== 0;
  let current = 0;
  const step = target / 40;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = isFloat ? target.toFixed(1) : target;
      clearInterval(timer);
    } else {
      el.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
    }
  }, 25);
});

// 4. Interactive FastAPI + MySQL + Docker Simulator
const endpointsData = {
  health: {
    status: 'HTTP 200 OK • 8ms',
    logs: [
      '[INFO] uvicorn.access: GET /api/v1/health 200 OK',
      '[SQL] SELECT 1; -- MySQL pool active (connections: 4/20)',
      '[DOCKER] container_health: healthy'
    ],
    json: {
      status: 'healthy',
      service: 'portfolio-backend-api',
      framework: 'FastAPI 0.115.0',
      python: '3.12.4',
      database: { engine: 'MySQL 8.0', latency_ms: 2.1, pool: '4/20' },
      docker: { containerized: true, uptime: '99.98%' }
    }
  },
  projects: {
    status: 'HTTP 200 OK • 14ms',
    logs: [
      '[INFO] uvicorn.access: GET /api/v1/projects 200 OK',
      '[SQL] SELECT id, name, stack, throughput FROM projects WHERE active = 1 LIMIT 3;'
    ],
    json: {
      total: 3,
      items: [
        { id: 1, name: 'Core Banking & Ledger API', stack: ['FastAPI', 'MySQL', 'Redis'], rps: 3500 },
        { id: 2, name: 'Cluster Multi-Servicio', stack: ['Docker', 'Python', 'Nginx'], image_mb: 118 },
        { id: 3, name: 'Motor ETL & Analytics', stack: ['Python', 'asyncio', 'MySQL'], speedup: '65%' }
      ]
    }
  },
  docker: {
    status: 'HTTP 200 OK • 12ms',
    logs: [
      '[INFO] docker.sdk: inspecting active compose stack',
      '[DOCKER] 3 containers running on bridge network backend_net'
    ],
    json: {
      compose_project: 'portfolio_stack',
      containers: [
        { name: 'fastapi_app', image: 'python:3.12-slim', status: 'Up 14 days (healthy)', port: '8000:8000' },
        { name: 'mysql_db', image: 'mysql:8.0', status: 'Up 14 days (healthy)', port: '3306:3306' },
        { name: 'nginx_proxy', image: 'nginx:alpine', status: 'Up 14 days', port: '80:80' }
      ]
    }
  },
  contact: {
    status: 'HTTP 201 CREATED • 16ms',
    logs: [
      '[INFO] uvicorn.access: POST /api/v1/ping 201 Created',
      '[PYDANTIC] Payload validated against PingSchema',
      '[SQL] INSERT INTO audit_logs (event, ts) VALUES ("ping", NOW());'
    ],
    json: {
      ok: true,
      message: 'Backend endpoint reachable and ready for production.',
      timestamp: new Date().toISOString()
    }
  }
};

const endpointBtns = document.querySelectorAll('.endpoint-btn');
const consoleStatus = document.getElementById('console-status');
const sqlLog = document.getElementById('sql-log');
const jsonOutput = document.getElementById('json-output');

function renderEndpoint(key) {
  const data = endpointsData[key];
  if (!data) return;
  consoleStatus.textContent = data.status;
  sqlLog.innerHTML = data.logs
    .map((line) => {
      const cls = line.startsWith('[SQL]') ? 'log-sql' : line.startsWith('[INFO]') ? 'log-ok' : '';
      return `<div class="${cls}">${line}</div>`;
    })
    .join('');
  jsonOutput.textContent = JSON.stringify(data.json, null, 2);
}

endpointBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    endpointBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderEndpoint(btn.dataset.endpoint);
  });
});

renderEndpoint('health');

// 5. Subtle 3D Tilt on Cards
document.querySelectorAll('[data-tilt]').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(700px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// 6. Contact Form Simulation
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  formFeedback.textContent = `> HTTP 201 Created: Mensaje recibido de ${name}. ¡Gracias por conectar!`;
  contactForm.reset();
});
