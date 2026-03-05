// ── TAB SWITCHING ──────────────────────────────────────────────
// Called from onclick in HTML: switchTab('coffee', this)
function switchTab(tab, btn) {
  // Hide all panels and deactivate all buttons
  document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

  // Show the selected panel and mark button as active
  document.getElementById('tab-' + tab).classList.add('active');
  btn.classList.add('active');
}

// ── SCROLL REVEAL ───────────────────────────────────────────────
// Uses IntersectionObserver to fade-in elements as they scroll into view
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger each element slightly for a cascade effect
        entry.target.style.transitionDelay = (i * 0.08) + 's';
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 } // Trigger when 10% of element is visible
);

// Observe all elements with class .reveal
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── ACTIVE NAV LINK ON SCROLL ───────────────────────────────────
// Highlights which nav link matches the section currently in view
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + id
            ? 'var(--rust)'
            : '';
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(s => sectionObserver.observe(s));
