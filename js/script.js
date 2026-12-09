/* ========================================
   THE WEDDINGS FRAME - Main JavaScript
   ======================================== */

// ---- Site Configuration ----
const SITE_CONFIG = {
  brandName: "The Weddings Frame",
  email: "theweddindsframe@gmail.com",
  whatsapp: "917013701790",
  instagram: "https://instagram.com/the_weddings_frame"
};

// ---- Template Data ----
const templates = [
  {
    id: 1,
    name: "Arjun & Meera",
    category: "Royal",
    description: "A cinematic love story invitation set against the grandeur of Falaknuma Palace, Hyderabad. Features a scrolling timeline, event details, and elegant RSVP.",
    image: "assets/templates/template-arjun-meera.svg",
    link: "https://arjunandmeera.vercel.app/"
  },
  {
    id: 2,
    name: "Arjun & Meera — Vol. II",
    category: "Modern",
    description: "A film-inspired invitation experience with immersive scroll animations, chapter navigation, and a moonlit palace aesthetic in Jaipur.",
    image: "assets/templates/template-arjun-meera-v2.svg",
    link: "https://weddingdesing2.vercel.app/"
  },
  {
    id: 3,
    name: "Arjun & Ananya",
    category: "Traditional",
    description: "An interactive journey through two families becoming one, set at Udaipur's City Palace. Features WebGL petals, seven promises, and a keepsake finale.",
    image: "assets/templates/template-arjun-ananya.svg",
    link: "https://weddingdesign3.vercel.app/"
  },
  {
    id: 4,
    name: "Arjun & Ananya — The Wedding Film",
    category: "Modern",
    description: "A cinematic wedding film invitation with immersive scroll storytelling, memory museum, event timeline, countdown, and RSVP. Set at Jagmandir Island Palace, Udaipur.",
    image: "assets/templates/template-arjun-ananya-film.svg",
    link: "https://weddingdesign4.vercel.app/"
  },
  {
    id: 5,
    name: "Rahul & Ananya",
    category: "Traditional",
    description: "A lake-side wedding invitation experience at ITC Mementos, Udaipur. Featuring a detailed event timeline, RSVP, and photo gallery.",
    image: "assets/templates/template-rahul-ananya.svg",
    link: "https://weddingdesign5.vercel.app/"
  },
  {
    id: 6,
    name: "Aarav & Meera",
    category: "Modern",
    description: "A royal garden wedding invitation experience. Features scroll storytelling, event details, gallery, and an RSVP section set against the backdrop of Udaipur.",
    image: "assets/templates/template-aarav-meera.png",
    link: "https://weddingdesign6.vercel.app/"
  }
];

// ---- Featured Templates (for Home page) ----
const featuredTemplates = templates.slice(0, 3);

// ---- DOM Elements ----
const header = document.querySelector('.header');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navList = document.querySelector('.nav-list');
const navLinks = document.querySelectorAll('.nav-link');
const filterBtns = document.querySelectorAll('.filter-btn');
const templatesGrid = document.querySelector('.templates-grid');
const contactForm = document.querySelector('.contact-form');
const currentYearEl = document.querySelector('.current-year');

// ---- Initialize ----
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initMobileMenu();
  initScrollEffects();
  initTemplateFilters();
  renderTemplates();
  renderFeaturedTemplates();
  initContactForm();
  updateActiveNav();
  updateCopyrightYear();
  initParticleAnimation();
});

// ---- Navigation ----
function initNavigation() {
  // Header scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        closeMobileMenu();
      }
    });
  });
}

function updateActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ---- Mobile Menu ----
function initMobileMenu() {
  if (!mobileMenuBtn || !navList) return;

  mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  
  // Close menu when clicking nav links
  navList.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navList.classList.contains('active') && 
        !navList.contains(e.target) && 
        !mobileMenuBtn.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // Handle escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navList.classList.contains('active')) {
      closeMobileMenu();
    }
  });
}

function toggleMobileMenu() {
  const isActive = navList.classList.toggle('active');
  mobileMenuBtn.classList.toggle('active');
  mobileMenuBtn.setAttribute('aria-expanded', isActive);
  document.body.style.overflow = isActive ? 'hidden' : '';
}

function closeMobileMenu() {
  navList.classList.remove('active');
  mobileMenuBtn.classList.remove('active');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

// ---- Scroll Reveal Animations ----
function initScrollEffects() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if (revealElements.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));
}

// ---- Template Rendering ----
function createTemplateCard(template, isFeatured = false) {
  const card = document.createElement('article');
  card.className = `template-card reveal${isFeatured ? '' : ''}`;
  card.dataset.category = template.category;
  card.innerHTML = `
    <div class="template-card-image">
      <img src="${template.image}" alt="${template.name} wedding invitation preview" loading="lazy">
      <div class="template-card-overlay"></div>
    </div>
    <div class="template-card-content">
      <span class="template-card-category">${template.category}</span>
      <h3 class="template-card-title">${template.name}</h3>
      <p class="template-card-description">${template.description}</p>
      <div class="template-card-footer">
        <a href="${template.link}" class="template-card-link" target="_blank" rel="noopener noreferrer">
          View Invitation
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a>
        ${!isFeatured ? `
        <button class="btn btn-outline btn-sm enquire-btn" data-template="${template.name}">
          Enquire
        </button>
        ` : ''}
      </div>
    </div>
  `;
  return card;
}

function renderTemplates() {
  if (!templatesGrid) return;

  templatesGrid.innerHTML = '';
  
  templates.forEach((template, index) => {
    const card = createTemplateCard(template);
    card.style.transitionDelay = `${index * 0.05}s`;
    templatesGrid.appendChild(card);
  });

  // Re-init scroll reveal for new elements
  initScrollEffects();
  
  // Add enquire button listeners
  document.querySelectorAll('.enquire-btn').forEach(btn => {
    btn.addEventListener('click', handleEnquireClick);
  });
}

function renderFeaturedTemplates() {
  const featuredGrid = document.querySelector('.featured-templates-grid');
  if (!featuredGrid) return;

  featuredGrid.innerHTML = '';
  
  featuredTemplates.forEach((template, index) => {
    const card = createTemplateCard(template, true);
    card.style.transitionDelay = `${index * 0.1}s`;
    featuredGrid.appendChild(card);
  });

  initScrollEffects();
}

// ---- Template Filtering ----
function initTemplateFilters() {
  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Filter templates
      filterTemplates(filter);
    });
  });
}

function filterTemplates(category) {
  const cards = templatesGrid.querySelectorAll('.template-card');
  
  cards.forEach((card, index) => {
    const cardCategory = card.dataset.category;
    const shouldShow = category === 'all' || cardCategory === category;
    
    if (shouldShow) {
      card.style.display = 'block';
      // Stagger animation
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, index * 30);
    } else {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(() => {
        card.style.display = 'none';
      }, 300);
    }
  });
}

// ---- Contact Form ----
function initContactForm() {
  if (!contactForm) return;

  contactForm.addEventListener('submit', handleFormSubmit);
  
  // Add floating label effect
  const formInputs = contactForm.querySelectorAll('.form-input, .form-select, .form-textarea');
  formInputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.classList.add('focused');
    });
    input.addEventListener('blur', () => {
      if (!input.value) {
        input.parentElement.classList.remove('focused');
      }
    });
    // Check initial value
    if (input.value) {
      input.parentElement.classList.add('focused');
    }
  });
}

function handleFormSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);
  
  // Validate required fields
  const requiredFields = ['name', 'email', 'phone', 'weddingDate', 'message'];
  const missingFields = requiredFields.filter(field => !data[field]?.trim());
  
  if (missingFields.length > 0) {
    showFormError(`Please fill in all required fields: ${missingFields.join(', ')}`);
    return;
  }
  
  // Validate email
  if (!isValidEmail(data.email)) {
    showFormError('Please enter a valid email address.');
    return;
  }
  
  // Build mailto link
  const subject = encodeURIComponent(`Wedding Invitation Enquiry - ${SITE_CONFIG.brandName}`);
  const body = encodeURIComponent(buildEnquiryMessage(data));
  const mailtoLink = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  
  // Open email client
  window.location.href = mailtoLink;
  
  // Show success message
  showFormSuccess('Thank you! Your email client should open now with the enquiry details.');
  
  // Reset form
  contactForm.reset();
  contactForm.querySelectorAll('.form-group').forEach(group => {
    group.classList.remove('focused');
  });
}

function handleEnquireClick(e) {
  const templateName = e.currentTarget.dataset.template;
  const templateSelect = document.getElementById('template');
  
  if (templateSelect) {
    // If on contact page, pre-select the template
    templateSelect.value = templateName;
    templateSelect.parentElement.classList.add('focused');
    
    // Scroll to form
    const formSection = document.querySelector('.contact-form');
    if (formSection) {
      const headerHeight = header.offsetHeight;
      const targetPosition = formSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  } else {
    // If on templates page, navigate to contact page with template pre-selected
    const url = `contact.html?template=${encodeURIComponent(templateName)}`;
    window.location.href = url;
  }
}

function buildEnquiryMessage(data) {
  const lines = [
    `Wedding Invitation Enquiry - ${SITE_CONFIG.brandName}`,
    '=====================================',
    '',
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone/WhatsApp: ${data.phone}`,
    `Wedding Date: ${data.weddingDate}`,
    `Interested Template: ${data.template || 'Not specified'}`,
    '',
    'Message:',
    data.message,
    '',
    '=====================================',
    `Sent from ${SITE_CONFIG.brandName} website`
  ];
  return lines.join('\n');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormError(message) {
  removeFormMessages();
  const errorDiv = document.createElement('div');
  errorDiv.className = 'form-message form-error';
  errorDiv.textContent = message;
  errorDiv.setAttribute('role', 'alert');
  contactForm.insertBefore(errorDiv, contactForm.firstChild);
  errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showFormSuccess(message) {
  removeFormMessages();
  const successDiv = document.createElement('div');
  successDiv.className = 'form-message form-success';
  successDiv.textContent = message;
  contactForm.insertBefore(successDiv, contactForm.firstChild);
  successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
  
  setTimeout(() => {
    if (successDiv.parentElement) {
      successDiv.remove();
    }
  }, 8000);
}

function removeFormMessages() {
  const messages = contactForm.querySelectorAll('.form-message');
  messages.forEach(msg => msg.remove());
}

// ---- WhatsApp Integration ----
function openWhatsApp(message = '') {
  const encodedMessage = encodeURIComponent(message || buildWhatsAppMessage());
  const url = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodedMessage}`;
  window.open(url, '_blank');
}

function buildWhatsAppMessage() {
  return `Hello ${SITE_CONFIG.brandName},\n\nI'm interested in your wedding invitation designs. Could you please share more information?\n\nThank you!`;
}

// ---- Particle Animation (Hero) ----
function initParticleAnimation() {
  const heroParticles = document.querySelector('.hero-particles');
  if (!heroParticles) return;

  const particleCount = 20;
  const colors = ['var(--color-gold)', 'var(--color-blush-dark)', 'var(--color-rose)'];
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'hero-particle';
    particle.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${100 + Math.random() * 20}%;
      width: ${2 + Math.random() * 4}px;
      height: ${2 + Math.random() * 4}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-delay: ${Math.random() * 8}s;
      animation-duration: ${8 + Math.random() * 6}s;
    `;
    heroParticles.appendChild(particle);
  }
}

// ---- Handle URL Parameters (for template pre-selection) ----
function handleURLParameters() {
  const urlParams = new URLSearchParams(window.location.search);
  const templateParam = urlParams.get('template');
  
  if (templateParam) {
    const templateSelect = document.getElementById('template');
    if (templateSelect) {
      templateSelect.value = templateParam;
      templateSelect.parentElement.classList.add('focused');
    }
  }
}

// Call on DOM ready
document.addEventListener('DOMContentLoaded', handleURLParameters);

// ---- Update Copyright Year ----
function updateCopyrightYear() {
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }
}

// ---- Smooth Page Transitions ----
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href$=".html"]');
  if (link && !link.target && !link.href.includes('#') && !link.href.startsWith('http')) {
    e.preventDefault();
    const href = link.href;
    
    // Fade out
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    
    setTimeout(() => {
      window.location.href = href;
    }, 300);
  }
});

// Restore opacity on page load
window.addEventListener('pageshow', () => {
  document.body.style.opacity = '1';
});

// ---- Export for potential external use ----
window.TheWeddingsFrame = {
  config: SITE_CONFIG,
  templates,
  openWhatsApp,
  openContact: () => {
    const subject = encodeURIComponent(`Wedding Invitation Enquiry - ${SITE_CONFIG.brandName}`);
    const body = encodeURIComponent('Hello,\n\nI\'m interested in your wedding invitation designs. Could you please share more information?\n\nThank you!');
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  }
};