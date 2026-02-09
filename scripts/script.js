// Page utilities moved from inline script
document.getElementById('year').textContent = new Date().getFullYear();

function sendMail(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('msg').value.trim();

  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);

  const to = 'your.email@example.com'; // <-- change this to your real email
  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  return false;
}

// Initialize AOS if loaded (CDN)
if (typeof AOS !== 'undefined') {
  try{
    AOS.init({ duration: 650, once: true });
  }catch(e){console.warn('AOS init failed', e)}
} else {
  // Safe fallback: initialize after window load if script loads later
  window.addEventListener('load', () => { if (window.AOS) window.AOS.init({ duration:650, once:true }); });
}

// Enhanced Intersection Observer for element animations
const observerOptions = {
  threshold: [0, 0.1, 0.5],
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
    }
  });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.card, section').forEach(el => {
  observer.observe(el);
});

// Smooth page load animation
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

// Theme toggle: light/dark with persistence
const themeToggle = document.getElementById('theme-toggle');
function setTheme(theme){
  if(theme === 'light'){
    document.documentElement.setAttribute('data-theme','light');
    themeToggle.setAttribute('aria-pressed','true');
    themeToggle.innerHTML = '☀️';
  } else {
    document.documentElement.removeAttribute('data-theme');
    themeToggle.setAttribute('aria-pressed','false');
    themeToggle.innerHTML = '🌙';
  }
  try{ localStorage.setItem('theme', theme); }catch(e){}
}

// init theme from localStorage or system preference
(function(){
  const saved = (()=>{try{return localStorage.getItem('theme')}catch(e){return null}})();
  if(saved === 'light') return setTheme('light');
  if(saved === 'dark') return setTheme('dark');
  // fallback to prefers-color-scheme
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  setTheme(prefersLight ? 'light' : 'dark');
})();

if(themeToggle){
  themeToggle.addEventListener('click', ()=>{
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    setTheme(isLight ? 'dark' : 'light');
  });
}

// Parallax effect on hero section
const hero = document.querySelector('.hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const parallaxSpeed = 0.5;
    hero.style.transform = `translateY(${scrollY * parallaxSpeed}px)`;
  });
}

// Smooth anchor link navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#top') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

