// ============================================
//  JOB PORTAL - CORE APP LOGIC
// ============================================

const CATEGORIES = [
  { name: "Technology", icon: "💻", count: 47 },
  { name: "Design", icon: "🎨", count: 23 },
  { name: "Data & AI", icon: "🤖", count: 31 },
  { name: "Marketing", icon: "📣", count: 18 },
  { name: "Management", icon: "📊", count: 15 },
  { name: "Finance", icon: "💰", count: 12 },
  { name: "Security", icon: "🔒", count: 9 },
  { name: "Healthcare", icon: "🏥", count: 7 }
];

const AI_SKILL_COURSES = {
  "React": [
    { platform: "Udemy", name: "The Complete React Developer Course", url: "#", tag: "Bestseller" },
    { platform: "Coursera", name: "React Basics by Meta", url: "#", tag: "Free Audit" },
    { platform: "freeCodeCamp", name: "React Full Course 2024", url: "#", tag: "Free" }
  ],
  "TypeScript": [
    { platform: "Udemy", name: "Understanding TypeScript", url: "#", tag: "Popular" }
  ],
  "Python": [
    { platform: "Coursera", name: "Python for Everybody", url: "#", tag: "Free Audit" },
    { platform: "freeCodeCamp", name: "Python Full Course", url: "#", tag: "Free" }
  ],
  "default": [
    { platform: "Coursera", name: "IBM Professional Certificate Programs", url: "#", tag: "Popular" },
    { platform: "Udemy", name: "Skill-Specific Bootcamps", url: "#", tag: "Various" }
  ]
};

function logout() {
  window.API.Auth.logout();
}

// ---- NAV ----
async function updateNavForUser() {
  const user = await window.getCurrentUser();
  const navActions = document.getElementById('navActions');
  if (!navActions) return;
  
  if (user) {
    const dashLink = user.type === 'company' ? 'company-dashboard.html' : user.type === 'admin' ? 'admin-dashboard.html' : 'seeker-dashboard.html';
    navActions.innerHTML = `
      <div class="nav-user">
        <div class="nav-user-avatar" style="cursor: pointer;" onclick="window.location='${dashLink}'">
          <div class="nav-user" style="display:flex; align-items:center; gap: 0.5rem">
            <div class="user-avatar">${user.avatar || user.name.charAt(0)}</div>
            <span class="user-name" style="display:none" id="navUserName">${user.name}</span>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="logout()">Logout</button>
      </div>
    `;
  } else {
    navActions.innerHTML = `
      <a href="login.html" class="btn btn-secondary btn-sm">Login</a>
      <a href="register.html" class="btn btn-primary btn-sm">Register</a>
    `;
  }
}

function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ---- HAMBURGER ----
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
  });
}

// ---- SCROLL EFFECT ----
function initScrollEffect() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
}

// ---- TOAST ----
function showToast(message, type = 'info') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.id = 'toastContainer';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

// ---- PARTICLES ----
function createParticles(containerId, count = 15) {
  const container = document.getElementById(containerId);
  if (!container) return;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      animation-duration: ${8 + Math.random() * 12}s;
      animation-delay: ${Math.random() * -15}s;
      width: ${2 + Math.random() * 4}px;
      height: ${2 + Math.random() * 4}px;
      background: ${Math.random() > 0.5 ? 'var(--primary)' : Math.random() > 0.5 ? 'var(--secondary)' : 'var(--accent)'};
      opacity: ${0.2 + Math.random() * 0.4};
    `;
    container.appendChild(p);
  }
}

// ---- JOB CARD BUILDER ----
function buildJobCard(job) {
  const verifiedBadge = job.verified ? '<span title="Verified Job" style="color: #4facfe; margin-left: 0.35rem; font-size: 1.1em; display: inline-flex; align-items: center; justify-content: center; width: 1.25em; height: 1.25em; background: rgba(79,172,254,0.1); border-radius: 50%;">✓</span>' : '';
  return `
    <div class="job-card animate-fade-in" onclick="viewJob(${job.id})">
      <div class="job-card-header">
        <div class="company-logo" style="background: ${job.logoGrad}">${job.logo}</div>
        <div style="flex: 1">
          <div class="job-card-title">${job.title}${verifiedBadge}</div>
          <div class="job-card-company">${job.company}</div>
        </div>
        ${job.remote ? '<span class="badge badge-success">🌐 Remote</span>' : ''}
      </div>
      <div class="job-card-body">
        <p class="job-card-desc">${job.description}</p>
      </div>
      <div class="job-card-meta">
        <span class="badge badge-primary">📍 ${job.location}</span>
        <span class="badge badge-info">⏱ ${job.type}</span>
        <span class="badge badge-warning">📂 ${job.category}</span>
      </div>
      <div class="job-card-footer">
        <span class="job-salary">${job.salary}</span>
        <span class="job-posted">${job.posted}</span>
      </div>
    </div>
  `;
}

// ---- VIEW JOB ----
function viewJob(id) {
  window.location.href = `job-details.html?id=${id}`;
}

// ---- COUNTER ANIMATION ----
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      element.textContent = target.toLocaleString() + (element.dataset.suffix || '');
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start).toLocaleString() + (element.dataset.suffix || '');
    }
  }, 16);
}

// ---- INTERSECTION OBSERVER FOR ANIMATIONS ----
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        // Animate counters
        const counter = entry.target.querySelector('[data-count]');
        if (counter) {
          animateCounter(counter, parseInt(counter.dataset.count));
        }
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.stat-card, .job-card, .company-card, .card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ---- MODAL HELPERS ----
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('active');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('active');
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
});

// ---- FORM HELPERS ----
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
  return password.length >= 6;
}

// ---- NUMBER FORMAT ----
function formatNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(0) + 'K+';
  return n.toLocaleString();
}

// ---- SAVE JOB ----
async function saveJob(jobId) {
  try {
    const user = await window.getCurrentUser();
    if (!user || user.type !== 'seeker') {
      showToast('Please login as a job seeker to save jobs.', 'warning');
      return;
    }
    const res = await window.API.Users.toggleSave(jobId);
    showToast(res.action === 'saved' ? 'Job saved successfully! 💾' : 'Job removed from saved!', 'success');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// ---- APPLY JOB ----
async function applyForJob(jobId, coverLetter = '') {
  try {
    const user = await window.getCurrentUser();
    if (!user || user.type !== 'seeker') {
      showToast('Please login as a job seeker to apply.', 'warning');
      setTimeout(() => window.location.href = 'login.html', 1500);
      return;
    }
    await window.API.Applications.apply(jobId, coverLetter);
    showToast('Application submitted successfully! 🎉', 'success');
    return true;
  } catch (err) {
    if (err.message.includes('seeker')) {
      showToast('Please login as a job seeker to apply.', 'warning');
      setTimeout(() => window.location.href = 'login.html', 1500);
    } else {
      showToast(err.message, 'info');
    }
    return false;
  }
}

// ---- SEARCH FILTER ----
function filterJobs(jobs, { keyword = '', location = '', category = '', type = '', remote = false }) {
  return jobs.filter(job => {
    const kw = keyword.toLowerCase();
    const loc = location.toLowerCase();
    const matchKeyword = !keyword || 
      job.title.toLowerCase().includes(kw) ||
      job.company.toLowerCase().includes(kw) ||
      job.description.toLowerCase().includes(kw) ||
      job.skills.some(s => s.toLowerCase().includes(kw));
    const matchLocation = !location || job.location.toLowerCase().includes(loc);
    const matchCategory = !category || job.category === category;
    const matchType = !type || job.type === type;
    const matchRemote = !remote || job.remote;
    return matchKeyword && matchLocation && matchCategory && matchType && matchRemote;
  });
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  updateNavForUser();
  setActiveNav();
  initHamburger();
  initScrollEffect();
});
