/* ============================================================
   VoltMaster Electric — Animations & Interactivity
   ============================================================ */

// ── Electric Canvas Particle Network ─────────────────────────
class ElectricCanvas {
  constructor(id) {
    this.canvas = document.getElementById(id);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: -999, y: -999 };
    this.resize();
    this.spawn();
    this.loop();
    window.addEventListener('resize', () => { this.resize(); this.spawn(); });
    document.addEventListener('mousemove', e => {
      const r = this.canvas.getBoundingClientRect();
      this.mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    });
  }
  resize() {
    this.canvas.width  = this.canvas.offsetWidth;
    this.canvas.height = this.canvas.offsetHeight;
  }
  spawn() {
    const n = Math.max(Math.floor(this.canvas.width * this.canvas.height / 8500), 24);
    this.particles = Array.from({ length: n }, () => new Spark(this.canvas.width, this.canvas.height, true));
  }
  loop() {
    const { ctx, canvas, particles, mouse } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(canvas.width, canvas.height); p.draw(ctx); });

    // connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const d = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
        if (d < 130) {
          ctx.save(); ctx.globalAlpha = (1 - d / 130) * 0.22;
          ctx.strokeStyle = '#fdbf35'; ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke(); ctx.restore();
        }
      }
      const dm = Math.hypot(particles[i].x - mouse.x, particles[i].y - mouse.y);
      if (dm < 190) {
        ctx.save(); ctx.globalAlpha = (1 - dm / 190) * 0.65;
        ctx.strokeStyle = '#fdbf35'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); ctx.restore();
      }
    }
    requestAnimationFrame(() => this.loop());
  }
}

class Spark {
  constructor(w, h, initial) {
    this.w = w; this.h = h; this.reset(initial);
  }
  reset(initial) {
    this.x = Math.random() * this.w;
    this.y = initial ? Math.random() * this.h : this.h + 8;
    this.vx = (Math.random() - 0.5) * 0.55;
    this.vy = -(Math.random() * 0.55 + 0.25);
    this.r  = Math.random() * 1.6 + 0.5;
    this.maxLife = Math.random() * 200 + 100;
    this.life = initial ? Math.random() * this.maxLife : this.maxLife;
    this.alpha = Math.random() * 0.65 + 0.2;
  }
  update(w, h) { this.x += this.vx; this.y += this.vy; this.life--; if (this.life <= 0 || this.y < -8) this.reset(false); }
  draw(ctx) {
    const a = (this.life / this.maxLife) * this.alpha;
    ctx.save(); ctx.globalAlpha = a;
    ctx.shadowBlur = 9; ctx.shadowColor = '#fdbf35';
    ctx.fillStyle = '#fdbf35';
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
}

// ── Typewriter Effect ─────────────────────────────────────────
class TypeWriter {
  constructor(el, texts, speed = 72, pauseMs = 2400) {
    if (!el) return;
    this.el = el; this.texts = texts; this.speed = speed;
    this.pause = pauseMs; this.cur = 0; this.pos = 0; this.del = false;
    this.tick();
  }
  tick() {
    const t = this.texts[this.cur];
    if (!this.del) {
      this.el.textContent = t.slice(0, ++this.pos);
      if (this.pos === t.length) { this.del = true; setTimeout(() => this.tick(), this.pause); return; }
    } else {
      this.el.textContent = t.slice(0, --this.pos);
      if (this.pos === 0) { this.del = false; this.cur = (this.cur + 1) % this.texts.length; }
    }
    setTimeout(() => this.tick(), this.del ? this.speed * 0.45 : this.speed);
  }
}

// ── Scroll Reveal ─────────────────────────────────────────────
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      e.target.querySelectorAll('.electric-divider').forEach(d => d.classList.add('animated'));
      obs.unobserve(e.target);
    });
  }, { threshold: 0.11 });
  document.querySelectorAll('.reveal, .stagger-children').forEach(el => obs.observe(el));
  document.querySelectorAll('.electric-divider').forEach(d => {
    const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { d.classList.add('animated'); o.disconnect(); } }, { threshold: 0.5 });
    o.observe(d);
  });
}

// ── Counter Animation ─────────────────────────────────────────
function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('[data-target]').forEach(el => {
        const target = +el.dataset.target;
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const dur = 1800; const step = 16; let cur = 0;
        const inc = target / (dur / step);
        const t = setInterval(() => {
          cur = Math.min(cur + inc, target);
          el.textContent = prefix + Math.floor(cur) + suffix;
          if (cur >= target) clearInterval(t);
        }, step);
      });
      obs.unobserve(e.target);
    });
  }, { threshold: 0.35 });
  document.querySelectorAll('.counter-group').forEach(el => obs.observe(el));
}

// ── 3D Card Tilt ──────────────────────────────────────────────
function initTilt() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width  - 0.5) * 14;
      const y = ((e.clientY - r.top)  / r.height - 0.5) * -14;
      card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateY(-5px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

// ── Scroll Progress + Header Glass + Nav Highlight ────────────
function initScrollEffects() {
  const bar    = document.getElementById('scroll-progress');
  const header = document.getElementById('main-header');
  const links  = document.querySelectorAll('nav .nav-link');
  const sects  = document.querySelectorAll('section[id]');

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (y / max * 100) + '%';
    if (header) header.classList.toggle('scrolled', y > 60);
    let cur = '';
    sects.forEach(s => { if (y >= s.offsetTop - 140) cur = s.id; });
    links.forEach(a => {
      const href = a.getAttribute('href') || '';
      a.classList.toggle('active', !!cur && href.includes('#' + cur));
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ── FAQ Accordion ─────────────────────────────────────────────
function initFAQ() {
  document.querySelectorAll('.faq-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const item   = toggle.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-answer').classList.remove('open');
      });
      if (!isOpen) { item.classList.add('open'); answer.classList.add('open'); }
    });
  });
}

// ── Mobile Nav ────────────────────────────────────────────────
function initMobileNav() {
  const toggle = document.getElementById('menu-toggle');
  const menu   = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => menu.classList.toggle('hidden'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.add('hidden')));
}

// ── Set active nav from data-page attribute ───────────────────
function setActiveNav() {
  const page = document.body.dataset.page || '';
  document.querySelectorAll('.nav-link').forEach(a => {
    const href = a.getAttribute('href') || '';
    const active =
      (page === 'home'     && (href === 'index.html'    || href === './')) ||
      (page === 'services' && href.includes('services')) ||
      (page === 'about'    && href.includes('about'))    ||
      (page === 'contact'  && href.includes('contact'));
    a.classList.toggle('active', active);
  });
}

// ── Boot ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('page-transition');
  initReveal();
  initCounters();
  initTilt();
  initScrollEffects();
  initFAQ();
  initMobileNav();
  setActiveNav();

  // Electric canvas (home page only)
  if (document.getElementById('hero-canvas')) {
    new ElectricCanvas('hero-canvas');
  }
  // Typewriter (home page only)
  const twEl = document.getElementById('typewriter-text');
  if (twEl) {
    new TypeWriter(twEl, [
      "Brisbane's Most Trusted Electricians",
      "Available 24/7 for Emergencies",
      "Licensed · Insured · Fast Response",
      "Expert Solar & EV Charging",
    ]);
  }
});
