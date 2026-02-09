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

// Theme toggle: light/dark with persistence
const themeToggle = document.getElementById('theme-toggle');
function setTheme(theme){
  if(theme === 'light'){
    document.documentElement.setAttribute('data-theme','light');
    themeToggle.setAttribute('aria-pressed','true');
    themeToggle.textContent = '☀';
  } else {
    document.documentElement.removeAttribute('data-theme');
    themeToggle.setAttribute('aria-pressed','false');
    themeToggle.textContent = '☾';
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
