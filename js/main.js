const i18n = {
  es: {
    'nav.stack': 'Stack',
    'nav.api': 'API Live',
    'nav.projects': 'Proyectos',
    'nav.certs': 'Certificaciones',
    'nav.contact': 'Contacto',
    'hero.badge': 'Disponible para proyectos Backend',
    'hero.title': 'Enmanuel Pérez Figueroa — Arquitectura <span class="accent">Backend</span> de alto rendimiento.',
    'hero.desc': 'Especializado en APIs RESTful con FastAPI, bases de datos relacionales MySQL y despliegue reproducible en Docker. Código limpio, baja latencia y alta disponibilidad.',
    'hero.cta1': 'Probar API Simulator',
    'hero.cta2': 'Ver Proyectos',
    'hero.m1': 'Uptime SLA',
    'hero.m2': 'Latencia Media',
    'hero.m3': 'Dockerized',
    'stack.heading': 'Infraestructura & Tecnologías',
    'stack.python': 'Desarrollo asíncrono con <code>asyncio</code>, tipado estático estricto, patrones de diseño y automatización de pipelines.',
    'stack.fastapi': 'APIs RESTful ultrarrápidas, validación de esquemas con Pydantic v2, autenticación JWT/OAuth2 y OpenAPI automático.',
    'stack.mysql': 'Modelado relacional normalizado, indexación avanzada, optimización de queries, transacciones ACID y migraciones seguras.',
    'stack.docker': 'Contenerización multi-stage, orquestación local con Docker Compose, redes aisladas y entornos reproducibles.',
    'sim.heading': 'Terminal & Endpoints Interactivos',
    'sim.desc': 'Haz clic en un endpoint para simular una petición real a través de FastAPI, MySQL y Docker.',
    'proj.heading': 'Proyectos Destacados',
    'proj.p1': 'Microservicio transaccional con bloqueo optimista en MySQL, validación estricta en FastAPI y auditoría en tiempo real.',
    'proj.p1s1': '> +3,500 req/seg bajo carga',
    'proj.p1s2': '> Cobertura de tests Pytest: 94%',
    'proj.p2title': 'Cluster Multi-Servicio Dockerizado',
    'proj.p2': 'Arquitectura reproducible con Docker Compose integrando API Python, base de datos MySQL con volúmenes persistentes y reverse proxy.',
    'proj.p2s1': '> Imágenes multi-stage < 120MB',
    'proj.p2s2': '> Zero-downtime local deploy',
    'certs.heading': 'Certificaciones Verificadas',
    'certs.verify': 'Verificar autenticidad →',
    'contact.heading': 'Hablemos de tu próximo sistema',
    'contact.name': 'Nombre',
    'contact.email': 'Correo',
    'contact.msg': 'Mensaje',
    'contact.send': 'Enviar Mensaje',
    'contact.direct': 'Canales Directos',
    'contact.directDesc': 'Disponible para roles Backend, consultoría de APIs y arquitectura en contenedores.'
  },
  en: {
    'nav.stack': 'Stack',
    'nav.api': 'API Live',
    'nav.projects': 'Projects',
    'nav.certs': 'Certifications',
    'nav.contact': 'Contact',
    'hero.badge': 'Available for Backend projects',
    'hero.title': 'Enmanuel Pérez Figueroa — High-performance <span class="accent">Backend</span> Architecture.',
    'hero.desc': 'Specialized in RESTful APIs with FastAPI, relational MySQL databases, and reproducible Docker deployments. Clean code, low latency, and high availability.',
    'hero.cta1': 'Try API Simulator',
    'hero.cta2': 'View Projects',
    'hero.m1': 'Uptime SLA',
    'hero.m2': 'Avg Latency',
    'hero.m3': 'Dockerized',
    'stack.heading': 'Infrastructure & Technologies',
    'stack.python': 'Asynchronous development with <code>asyncio</code>, strict static typing, design patterns, and pipeline automation.',
    'stack.fastapi': 'Ultra-fast RESTful APIs, Pydantic v2 schema validation, JWT/OAuth2 auth, and automatic OpenAPI docs.',
    'stack.mysql': 'Normalized relational modeling, advanced indexing, query optimization, ACID transactions, and safe migrations.',
    'stack.docker': 'Multi-stage containerization, local orchestration with Docker Compose, isolated networks, and reproducible environments.',
    'sim.heading': 'Interactive Terminal & Endpoints',
    'sim.desc': 'Click an endpoint to simulate a real request through FastAPI, MySQL, and Docker.',
    'proj.heading': 'Featured Projects',
    'proj.p1': 'Transactional microservice with optimistic locking in MySQL, strict FastAPI validation, and real-time auditing.',
    'proj.p1s1': '> +3,500 req/sec under load',
    'proj.p1s2': '> Pytest coverage: 94%',
    'proj.p2title': 'Dockerized Multi-Service Cluster',
    'proj.p2': 'Reproducible architecture with Docker Compose integrating a Python API, MySQL with persistent volumes, and reverse proxy.',
    'proj.p2s1': '> Multi-stage images < 120MB',
    'proj.p2s2': '> Zero-downtime local deploy',
    'certs.heading': 'Verified Certifications',
    'certs.verify': 'Verify authenticity →',
    'contact.heading': "Let's talk about your next system",
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.msg': 'Message',
    'contact.send': 'Send Message',
    'contact.direct': 'Direct Channels',
    'contact.directDesc': 'Available for Backend roles, API consulting, and containerized architecture.'
  }
};

const endpoints = {
  health: {
    status: '200 OK · 12ms',
    body: {
      status: 'healthy',
      service: 'portfolio-api',
      database: 'mysql-8.0 (connected)',
      uptime: '99.98%'
    }
  },
  orders: {
    status: '201 Created · 18ms',
    body: {
      order_id: 'ORD-98421',
      status: 'confirmed',
      lock: 'optimistic_v3',
      committed: true
    }
  },
  metrics: {
    status: '200 OK · 9ms',
    body: {
      requests_per_sec: 3540,
      p95_latency_ms: 17.4,
      active_containers: 4,
      memory_mb: 112
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const langBtn = document.getElementById('lang-toggle');

  let currentLang = localStorage.getItem('lang') || 'es';
  let currentTheme = localStorage.getItem('theme') || 'dark';

  function applyTheme(theme) {
    currentTheme = theme;
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (themeBtn) {
      themeBtn.textContent = theme === 'dark'
        ? (currentLang === 'es' ? '☀ Claro' : '☀ Light')
        : (currentLang === 'es' ? '🌙 Oscuro' : '🌙 Dark');
    }
  }

  function applyLang(lang) {
    currentLang = lang;
    html.setAttribute('lang', lang);
    localStorage.setItem('lang', lang);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang]?.[key]) {
        el.innerHTML = i18n[lang][key];
      }
    });
    if (langBtn) {
      langBtn.innerHTML = lang === 'es'
        ? '<span class="lang-active">ES</span> / EN'
        : 'ES / <span class="lang-active">EN</span>';
    }
    applyTheme(currentTheme);
  }

  themeBtn?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  langBtn?.addEventListener('click', () => {
    applyLang(currentLang === 'es' ? 'en' : 'es');
  });

  applyLang(currentLang);

  // Typewriter
  const typewriterEl = document.getElementById('typewriter');
  const phrases = [
    'FastAPI + MySQL + Docker',
    'Asyncio · Clean Architecture',
    'High-Throughput Backend APIs'
  ];
  let pIdx = 0;
  let cIdx = 0;
  let deleting = false;

  function tick() {
    if (!typewriterEl) return;
    const word = phrases[pIdx];
    typewriterEl.textContent = word.slice(0, cIdx);
    if (!deleting && cIdx < word.length) {
      cIdx++;
      setTimeout(tick, 65);
    } else if (deleting && cIdx > 0) {
      cIdx--;
      setTimeout(tick, 35);
    } else {
      deleting = !deleting;
      if (!deleting) pIdx = (pIdx + 1) % phrases.length;
      setTimeout(tick, deleting ? 1400 : 350);
    }
  }
  tick();

  // API Simulator
  const simStatus = document.getElementById('sim-status');
  const simOutput = document.getElementById('sim-output');
  const epBtns = document.querySelectorAll('.endpoint-btn');

  function renderEndpoint(key) {
    const data = endpoints[key];
    if (!data || !simStatus || !simOutput) return;
    simStatus.textContent = data.status;
    simOutput.textContent = JSON.stringify(data.body, null, 2);
  }

  epBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      epBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderEndpoint(btn.getAttribute('data-endpoint'));
    });
  });
  renderEndpoint('health');

  // Contact form feedback
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (feedback) {
      feedback.textContent = currentLang === 'es'
        ? '✓ Mensaje recibido (simulación local). Puedes escribirme directo por GitHub.'
        : '✓ Message received (local simulation). You can reach me directly on GitHub.';
    }
    form.reset();
  });

  // Animated purple network background
  const canvas = document.getElementById('network-canvas');
  const ctx = canvas?.getContext('2d');
  if (canvas && ctx) {
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const nodes = Array.from({ length: 48 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 2 + 1.2
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function drawNetwork() {
      ctx.clearRect(0, 0, width, height);
      const isLight = html.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? 'rgba(124, 58, 237, 0.45)' : 'rgba(192, 132, 252, 0.65)';
      const lineBase = isLight ? '124, 58, 237' : '192, 132, 252';

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 140) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawNetwork);
    }
    drawNetwork();
  }
});
