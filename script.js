const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') body.classList.add('light');
if (themeToggle) themeToggle.textContent = body.classList.contains('light') ? '☾' : '☼';
themeToggle?.addEventListener('click', () => {
  body.classList.toggle('light');
  const light = body.classList.contains('light');
  themeToggle.textContent = light ? '☾' : '☼';
  localStorage.setItem('portfolio-theme', light ? 'light' : 'dark');
});

document.getElementById('year').textContent = new Date().getFullYear();

const progress = document.getElementById('scrollProgress');
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  nav.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('#projectFilters .filter-btn').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('#projectFilters .filter-btn').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.project-item').forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) card.classList.add('visible');
    });
  });
});

// Close the mobile navigation after selecting a section.
document.querySelectorAll('#navMenu .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('navMenu');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});
