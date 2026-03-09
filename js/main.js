// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const logoImg = document.getElementById('logo-img');

// Check for saved theme or default to dark
const currentTheme = localStorage.getItem('theme') || 'dark';
html.classList.toggle('dark', currentTheme === 'dark');
updateLogo();

themeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    const newTheme = html.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', newTheme);
    updateLogo();
});

function updateLogo() {
    const isDark = html.classList.contains('dark');
    logoImg.src = isDark 
        ? 'https://customer-assets.emergentagent.com/job_secure-systems-lab/artifacts/yxm6trbd_TPAC%20logo%20White.png'
        : 'https://customer-assets.emergentagent.com/job_secure-systems-lab/artifacts/k99e80lh_TPAC%20logo.png';
}

// Mobile Menu
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 20) {
        navbar.style.boxShadow = '0 2px 10px var(--shadow)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});
