/**
 * Portfolio Website - Interactive Features
 * Includes: Mobile menu, smooth scrolling, project cards injection,
 * contact form handling, scroll reveal animations, and navbar effects
 */

// ========================================
// PROJECT DATA
// ========================================
const projectsData = [
  {
    title: "Password Strength Checker",
    description: "Analytics dashboard with dark theme, charts & real-time data visualization. Fully responsive with interactive filters.",
    icon: "fas fa-chart-line",
    github: "#",
    live: "#"
  },
  {
    title: "Patient Test Record system",
    description: "Eco-friendly e-commerce concept with micro-interactions, cart state management, and smooth product filtering.",
    icon: "fas fa-leaf",
    github: "#",
    live: "#"
  },
  {
    title: "Calculator",
    description: "3D interactive portfolio with Three.js and scroll-triggered animations, modern glassmorphism design system.",
    icon: "fas fa-cube",
    github: "#",
    live: "#"
  },
  {
    title: "Personal Portfolio Website",
    description: "Productivity tool with drag & drop, local storage persistence, and smooth transitions – frontend masterpiece.",
    icon: "fas fa-tasks",
    github: "#",
    live: "#"
  }
];

// ========================================
// DYNAMIC PROJECT CARDS GENERATION
// ========================================
function buildProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  projectsData.forEach(project => {
    const card = document.createElement('div');
    card.className = 'project-card reveal';
    card.innerHTML = `
      <div class="project-img">
        <i class="${project.icon}" style="font-size: 3.5rem;"></i>
      </div>
      <div class="project-info">
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <div class="project-links">
          <a href="${project.github}" class="github-link" target="_blank" rel="noopener noreferrer">
            <i class="fab fa-github"></i> Code
          </a>
          <a href="${project.live}" class="live-link" target="_blank" rel="noopener noreferrer">
            <i class="fas fa-external-link-alt"></i> Live Demo
          </a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
  
  // Re-initialize observer for new cards
  initRevealObserver();
}

// Helper function to prevent XSS
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ========================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ========================================
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === "#" || targetId === "") return;
      
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
        
        // Close mobile menu after clicking a link
        const navLinks = document.getElementById('nav-links');
        if (navLinks && navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
        }
      }
    });
  });
}

// ========================================
// MOBILE MENU TOGGLE
// ========================================
function initMobileMenu() {
  const menuToggle = document.getElementById('mobile-menu');
  const navLinks = document.getElementById('nav-links');
  
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInsideNav = navLinks.contains(event.target);
      const isClickOnToggle = menuToggle.contains(event.target);
      
      if (navLinks.classList.contains('active') && !isClickInsideNav && !isClickOnToggle) {
        navLinks.classList.remove('active');
      }
    });
  }
}

// ========================================
// CONTACT FORM HANDLER
// ========================================
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  
  if (!contactForm) return;
  
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (!name || !email || !message) {
      showFormFeedback('❌ All fields are required.', '#ff9f7c');
      return;
    }
    
    if (!isValidEmail(email)) {
      showFormFeedback('⚠️ Please enter a valid email address.', '#ff9f7c');
      return;
    }
    
    // Simulate successful form submission
    showFormFeedback(`✨ Thanks ${name}! I'll get back to you soon.`, '#a3e0a0');
    contactForm.reset();
    
    // Clear feedback after 4 seconds
    setTimeout(() => {
      if (formFeedback) formFeedback.innerHTML = '';
    }, 4000);
  });
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showFormFeedback(message, color) {
  const formFeedback = document.getElementById('formFeedback');
  if (formFeedback) {
    formFeedback.innerHTML = `<span style="color: ${color};">${message}</span>`;
  }
}

// ========================================
// SCROLL REVEAL ANIMATION (Intersection Observer)
// ========================================
let revealObserver = null;

function initRevealObserver() {
  // Disconnect existing observer if any
  if (revealObserver) {
    revealObserver.disconnect();
  }
  
  const revealElements = document.querySelectorAll('.reveal');
  
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { 
    threshold: 0.1, 
    rootMargin: "0px 0px -40px 0px" 
  });
  
  revealElements.forEach(el => revealObserver.observe(el));
}

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
function initNavbarEffect() {
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(8, 8, 12, 0.95)';
      navbar.style.backdropFilter = 'blur(16px)';
    } else {
      navbar.style.background = 'rgba(10, 10, 15, 0.85)';
    }
  });
}

// ========================================
// ADD HOVER MICRO-INTERACTIONS
// ========================================
function initMicroInteractions() {
  // Add ripple effect to buttons (optional micro-interaction)
  const buttons = document.querySelectorAll('.btn, button[type="submit"]');
  
  buttons.forEach(button => {
    button.addEventListener('mousedown', function(e) {
      this.style.transform = 'scale(0.97)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });
}

// ========================================
// INITIALIZE ALL FEATURES
// ========================================
function init() {
  buildProjects();
  initSmoothScrolling();
  initMobileMenu();
  initContactForm();
  initNavbarEffect();
  initMicroInteractions();
  // reveal observer is called inside buildProjects and also here for initial elements
  initRevealObserver();
}

// Start everything when DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);