/* =============================================
   EMON PORTFOLIO - MAIN JAVASCRIPT
   ============================================= */

// ─── AOS INIT ───────────────────────────────
AOS.init({
  duration: 700,
  once: true,
  offset: 60,
  easing: 'ease-out-cubic'
});

// ─── NAVBAR SCROLL ──────────────────────────
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ─── CUSTOM CURSOR ──────────────────────────
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

if (cursorDot && cursorRing) {
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left  = mouseX + 'px';
    cursorDot.style.top   = mouseY + 'px';
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover effect on interactive elements
  document.querySelectorAll('a, button, .service-card-home, .mv-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorRing.style.width  = '60px';
      cursorRing.style.height = '60px';
      cursorRing.style.borderColor = 'rgba(232, 255, 107, 0.8)';
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.style.width  = '36px';
      cursorRing.style.height = '36px';
      cursorRing.style.borderColor = 'rgba(232, 255, 107, 0.5)';
    });
  });
}

// ─── TYPEWRITER ─────────────────────────────
const roleEl = document.getElementById('typedRole');
if (roleEl) {
  const roles = [
    'Frontend Developer',
    'UI/UX Enthusiast',
    'JavaScript Coder',
    'Creative Web Builder'
  ];
  let roleIdx = 0, charIdx = 0, isDeleting = false;

  function type() {
    const current = roles[roleIdx];
    if (isDeleting) {
      roleEl.textContent = current.slice(0, --charIdx);
    } else {
      roleEl.textContent = current.slice(0, ++charIdx);
    }

    let delay = isDeleting ? 60 : 100;

    if (!isDeleting && charIdx === current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  type();
}

// ─── SKILL BARS ─────────────────────────────
function animateSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  fills.forEach(fill => {
    const target = fill.getAttribute('data-width');
    fill.style.width = target + '%';
  });
}

// Trigger when skills section visible
const skillsSection = document.querySelector('.skills-section');
if (skillsSection) {
  const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkillBars();
        skillObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });
  skillObserver.observe(skillsSection);
}

// ─── COUNTER ANIMATION ──────────────────────
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + '+';
    }
  }, 16);
}

const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.stat-num').forEach(el => {
          const val = parseInt(el.textContent);
          if (!isNaN(val)) animateCounter(el, val);
        });
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });
  statsObserver.observe(statsSection);
}

// ─── CONTACT FORM VALIDATION ────────────────
window.submitForm = function () {
  const name    = document.getElementById('fname');
  const email   = document.getElementById('femail');
  const subject = document.getElementById('fsubject');
  const message = document.getElementById('fmessage');
  const btn     = document.getElementById('sendBtn');
  const btnText = document.getElementById('btnText');
  const btnLoad = document.getElementById('btnLoading');
  const success = document.getElementById('formSuccess');

  // Reset errors
  ['fnameErr','femailErr','fsubjectErr','fmessageErr'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
  [name, email, subject, message].forEach(el => {
    if (el) el.style.borderColor = '';
  });

  let valid = true;

  function showError(fieldEl, errId, msg) {
    const errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = msg;
    if (fieldEl) fieldEl.style.borderColor = '#ff5c5c';
    valid = false;
  }

  if (!name || !name.value.trim()) showError(name, 'fnameErr', 'Name is required.');
  else if (name.value.trim().length < 2) showError(name, 'fnameErr', 'Name must be at least 2 characters.');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !email.value.trim()) showError(email, 'femailErr', 'Email is required.');
  else if (!emailRegex.test(email.value.trim())) showError(email, 'femailErr', 'Please enter a valid email.');

  if (!subject || !subject.value.trim()) showError(subject, 'fsubjectErr', 'Subject is required.');

  if (!message || !message.value.trim()) showError(message, 'fmessageErr', 'Message is required.');
  else if (message.value.trim().length < 20) showError(message, 'fmessageErr', 'Message must be at least 20 characters.');

  if (!valid) return;

  // Simulate sending
  if (btn) btn.disabled = true;
  if (btnText) btnText.style.display = 'none';
  if (btnLoad) btnLoad.style.display = 'inline-flex';

  setTimeout(() => {
    if (btn) btn.disabled = false;
    if (btnText) btnText.style.display = 'inline-flex';
    if (btnLoad) btnLoad.style.display = 'none';
    if (success) {
      success.style.display = 'flex';
      success.style.alignItems = 'center';
      window.scrollTo({ top: success.offsetTop - 100, behavior: 'smooth' });
    }
    // Reset form
    if (name) name.value = '';
    if (email) email.value = '';
    if (subject) subject.value = '';
    if (message) message.value = '';
    const phone = document.getElementById('fphone');
    const service = document.getElementById('fservice');
    if (phone) phone.value = '';
    if (service) service.value = '';

    setTimeout(() => {
      if (success) success.style.display = 'none';
    }, 6000);
  }, 1800);
};

// ─── SMOOTH SCROLL OFFSET FOR FIXED NAV ─────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 90;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── ACTIVE NAV LINK ────────────────────────
(function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page) {
      link.classList.add('active');
    } else if (href !== 'contact.html') {
      link.classList.remove('active');
    }
  });
})();

// ─── PAGE ENTRANCE ANIMATION ────────────────
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.4s ease';
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

// ─── SERVICE CARD TILT EFFECT ───────────────
document.querySelectorAll('.service-full-card, .mv-card, .testimonial-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    const rotateX = (y - midY) / 20;
    const rotateY = (midX - x) / 20;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
