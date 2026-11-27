// 0. Theme & Language State
const rootEl = document.documentElement;
const themeToggleBtn = document.getElementById('theme-toggle');
const langToggleBtn = document.getElementById('lang-toggle');

let currentTheme = localStorage.getItem('portfolio-theme') || 'dark';
let currentLang = localStorage.getItem('portfolio-lang') || 'es';

const i18n = {
  es: {
    'nav.stack': '// STACK',
    'nav.api': '// API_LIVE',
    'nav.projects': '// PROYECTOS',
    'nav.certs': '// CERTIFICACIONES',
    'nav.contact': '// CONTACTO',
    'hero.title': 'Enmanuel Pérez Figueroa — Sistemas <span class="highlight">Backend</span> de alto rendimiento.',
    'hero.desc': 'Especializado en arquitectura de APIs robustas, optimización de bases de datos relacionales y despliegue en contenedores. Código limpio, baja latencia y alta disponibilidad.',
    'hero.cta1': 'Probar API Simulator',
    'hero.cta2': 'Ver Arquitectura',
    'hero.m1': 'Uptime SLA',
    'hero.m2': 'Latencia Media',
    'hero.m3': 'Dockerized',
    'stack.heading': 'Infraestructura &amp; Tecnologías',
    'stack.python': 'Desarrollo asíncrono con <code>asyncio</code>, tipado estático estricto, patrones de diseño y automatización de pipelines.',
    'stack.fastapi': 'APIs RESTful ultrarrápidas, validación de esquemas con Pydantic v2, autenticación JWT/OAuth2 y documentación OpenAPI automática.',
    'stack.mysql': 'Modelado relacional normalizado, indexación avanzada, optimización de queries, transacciones ACID y migraciones seguras.',
    'stack.docker': 'Contenerización multi-stage, orquestación local con Docker Compose, redes aisladas y entornos reproducibles de desarrollo a producción.',
    'sim.heading': 'Terminal &amp; Endpoints Interactivos',
    'sim.desc': 'Haz clic en un endpoint para simular una petición real a través de FastAPI, MySQL y Docker.',
    'proj.heading': 'Proyectos Destacados',
    'proj.p1': 'Microservicio transaccional con bloqueo optimista en MySQL, validación estricta en FastAPI y auditoría en tiempo real.',
    'proj.p1s1': '&gt; +3,500 req/seg bajo carga',
    'proj.p1s2': '&gt; Cobertura de tests Pytest: 94%',
    'proj.p2title': 'Cluster Multi-Servicio Dockerizado',
    'proj.p2': 'Arquitectura reproducible con Docker Compose integrando API Python, base de datos MySQL con volúmenes persistentes y reverse proxy.',
    'proj.p2s1': '&gt; Imágenes multi-stage &lt; 120MB',
    'proj.p2s2': '&gt; Healthchecks automáticos',
    'proj.p3title': 'Motor ETL &amp; Analytics',
    'proj.p3': 'Pipeline asíncrono para ingesta masiva de eventos, normalización de datos y carga por lotes optimizada hacia MySQL.',
    'proj.p3s1': '&gt; Reducción del 65% en tiempo de carga',
    'proj.p3s2': '&gt; Logs estructurados en JSON',
    'certs.heading': 'Certificaciones',
    'certs.desc': 'Credenciales técnicas y especializaciones verificadas.',
    'certs.c1title': 'Administrador de bases de datos',
    'certs.c1meta': 'Jul. 2026 • Puntaje: 8.22 • Folio: 357B3C6C',
    'certs.c2title': 'IA Generativa',
    'certs.c2meta': 'Ago. 2026 • Puntaje: 9.0 • Folio: 99914AAF',
    'certs.verify': 'Verificar autenticidad &rarr;',
    'contact.heading': '¿Hablamos de tu próximo sistema?',
    'contact.subheading': 'Diseñemos arquitecturas escalables, APIs de baja latencia o infraestructura contenerizada.',
    'contact.avail': 'ONLINE • DISPONIBLE PARA PROYECTOS',
    'contact.pitch': 'Abierto a oportunidades backend, diseño de APIs en FastAPI, optimización MySQL y despliegue con Docker.',
    'contact.sla': '&lt; 24h respuesta',
    'contact.channels': 'CANALES_DIRECTOS',
    'contact.copy': 'Copiar',
    'contact.copied': '✓ Copiado',
    'contact.topicLabel': 'TIPO_DE_PROYECTO',
    'contact.chip4': 'Consultoría',
    'contact.nameLabel': 'Nombre',
    'contact.namePh': 'Tu nombre o empresa',
    'contact.emailLabel': 'Email',
    'contact.emailPh': 'correo@ejemplo.com',
    'contact.msgLabel': 'Payload (Mensaje)',
    'contact.msgPh': 'Cuéntame sobre el proyecto backend, API o arquitectura...',
    'contact.previewLabel': '// LIVE_JSON_PAYLOAD',
    'contact.submit': 'Enviar Request &rarr;',
    'contact.sent': '> HTTP 201 Created: Mensaje recibido de {name}. ¡Gracias por conectar!',
    'footer.text': '&copy; 2026 Enmanuel Pérez Figueroa • Backend Engineering Portfolio'
  },
  en: {
    'nav.stack': '// STACK',
    'nav.api': '// LIVE_API',
    'nav.projects': '// PROJECTS',
    'nav.certs': '// CERTIFICATIONS',
    'nav.contact': '// CONTACT',
    'hero.title': 'Enmanuel Pérez Figueroa — High-Performance <span class="highlight">Backend</span> Systems.',
    'hero.desc': 'Specialized in robust API architecture, relational database optimization, and containerized deployments. Clean code, low latency, and high availability.',
    'hero.cta1': 'Try API Simulator',
    'hero.cta2': 'View Architecture',
    'hero.m1': 'Uptime SLA',
    'hero.m2': 'Avg Latency',
    'hero.m3': 'Dockerized',
    'stack.heading': 'Infrastructure &amp; Technologies',
    'stack.python': 'Asynchronous development with <code>asyncio</code>, strict static typing, design patterns, and pipeline automation.',
    'stack.fastapi': 'Ultra-fast RESTful APIs, schema validation with Pydantic v2, JWT/OAuth2 auth, and automatic OpenAPI docs.',
    'stack.mysql': 'Normalized relational modeling, advanced indexing, query optimization, ACID transactions, and safe migrations.',
    'stack.docker': 'Multi-stage containerization, local orchestration with Docker Compose, isolated networks, and reproducible environments.',
    'sim.heading': 'Interactive Terminal &amp; Endpoints',
    'sim.desc': 'Click an endpoint to simulate a real request through FastAPI, MySQL, and Docker.',
    'proj.heading': 'Featured Projects',
    'proj.p1': 'Transactional microservice with optimistic locking in MySQL, strict validation in FastAPI, and real-time auditing.',
    'proj.p1s1': '&gt; +3,500 req/sec under load',
    'proj.p1s2': '&gt; Pytest coverage: 94%',
    'proj.p2title': 'Dockerized Multi-Service Cluster',
    'proj.p2': 'Reproducible Docker Compose architecture integrating a Python API, MySQL database with persistent volumes, and reverse proxy.',
    'proj.p2s1': '&gt; Multi-stage images &lt; 120MB',
    'proj.p2s2': '&gt; Automated healthchecks',
    'proj.p3title': 'ETL &amp; Analytics Engine',
    'proj.p3': 'Asynchronous pipeline for high-volume event ingestion, data normalization, and optimized batch loading into MySQL.',
    'proj.p3s1': '&gt; 65% reduction in load time',
    'proj.p3s2': '&gt; Structured JSON logging',
    'certs.heading': 'Certifications',
    'certs.desc': 'Verified technical credentials and specializations.',
    'certs.c1title': 'Database Administrator',
    'certs.c1meta': 'Jul. 2026 • Score: 8.22 • Folio: 357B3C6C',
    'certs.c2title': 'Generative AI',
    'certs.c2meta': 'Aug. 2026 • Score: 9.0 • Folio: 99914AAF',
    'certs.verify': 'Verify authenticity &rarr;',
    'contact.heading': 'Let’s talk about your next system',
    'contact.subheading': 'Let’s design scalable architectures, low-latency APIs, or containerized infrastructure.',
    'contact.avail': 'ONLINE • AVAILABLE FOR PROJECTS',
    'contact.pitch': 'Open to backend opportunities, FastAPI design, MySQL optimization, and Docker deployments.',
    'contact.sla': '&lt; 24h response',
    'contact.channels': 'DIRECT_CHANNELS',
    'contact.copy': 'Copy',
    'contact.copied': '✓ Copied',
    'contact.topicLabel': 'PROJECT_TYPE',
    'contact.chip4': 'Consulting',
    'contact.nameLabel': 'Name',
    'contact.namePh': 'Your name or company',
    'contact.emailLabel': 'Email',
    'contact.emailPh': 'email@example.com',
    'contact.msgLabel': 'Payload (Message)',
    'contact.msgPh': 'Tell me about the backend project, API, or architecture...',
    'contact.previewLabel': '// LIVE_JSON_PAYLOAD',
    'contact.submit': 'Send Request &rarr;',
    'contact.sent': '> HTTP 201 Created: Message received from {name}. Thanks for reaching out!',
    'footer.text': '&copy; 2026 Enmanuel Pérez Figueroa • Backend Engineering Portfolio'
  }
};

function applyTheme(theme) {
  currentTheme = theme;
  rootEl.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio-theme', theme);
  updateToggleLabels();
}

function updateToggleLabels() {
  if (themeToggleBtn) {
    if (currentTheme === 'dark') {
      themeToggleBtn.textContent = currentLang === 'es' ? '☀ Claro' : '☀ Light';
    } else {
      themeToggleBtn.textContent = currentLang === 'es' ? '🌙 Oscuro' : '🌙 Dark';
    }
  }
  if (langToggleBtn) {
    langToggleBtn.innerHTML =
      currentLang === 'es'
        ? '<span class="lang-active">ES</span> / EN'
        : 'ES / <span class="lang-active">EN</span>';
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  rootEl.setAttribute('lang', lang);
  localStorage.setItem('portfolio-lang', lang);
  const dict = i18n[lang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  updateToggleLabels();
  if (typeof updatePayloadPreview === 'function') {
    updatePayloadPreview();
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });
}

if (langToggleBtn) {
  langToggleBtn.addEventListener('click', () => {
    applyLanguage(currentLang === 'es' ? 'en' : 'es');
  });
}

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

function getParticleRgb() {
  return currentTheme === 'light' ? '5, 150, 105' : '16, 185, 129';
}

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
    ctx.fillStyle = `rgba(${getParticleRgb()}, ${currentTheme === 'light' ? 0.38 : 0.55})`;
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
  const rgb = getParticleRgb();
  for (let i = 0; i < particles.length; i++) {
    particles[i].update();
    particles[i].draw();
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${rgb}, ${0.15 * (1 - dist / 130)})`;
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

// 6. Redesigned Contact Section: Copy Email, Topic Chips & Live JSON Payload
const copyEmailBtn = document.getElementById('copy-email-btn');
const copyEmailTag = document.getElementById('copy-email-tag');

if (copyEmailBtn && copyEmailTag) {
  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyEmailBtn.dataset.copy);
      copyEmailTag.textContent = i18n[currentLang]['contact.copied'];
      setTimeout(() => {
        copyEmailTag.textContent = i18n[currentLang]['contact.copy'];
      }, 1800);
    } catch {
      copyEmailTag.textContent = copyEmailBtn.dataset.copy;
    }
  });
}

let selectedTopic = 'API / FastAPI';
const topicChips = document.querySelectorAll('.topic-chip');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const payloadPreview = document.getElementById('payload-preview');

function updatePayloadPreview() {
  if (!payloadPreview) return;
  const payload = {
    sender: nameInput.value.trim() || (currentLang === 'es' ? 'Tu nombre' : 'Your name'),
    email: emailInput.value.trim() || 'dev@domain.com',
    topic: selectedTopic,
    message: messageInput.value.trim() || (currentLang === 'es' ? 'Detalles del proyecto...' : 'Project details...')
  };
  payloadPreview.textContent = JSON.stringify(payload, null, 2);
}

topicChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    topicChips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    selectedTopic = chip.dataset.topic;
    updatePayloadPreview();
  });
});

[nameInput, emailInput, messageInput].forEach((el) => {
  if (el) el.addEventListener('input', updatePayloadPreview);
});

const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const tpl = i18n[currentLang]['contact.sent'];
  formFeedback.textContent = tpl.replace('{name}', name);
  contactForm.reset();
  updatePayloadPreview();
});

// Initialize Theme & Language
applyTheme(currentTheme);
applyLanguage(currentLang);
