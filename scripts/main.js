/**
 * Portfolio Website - Srishti Vashisht
 * Main JavaScript - Animations & Interactions
 */

// ===== Utility Functions =====
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Check for reduced motion preference
const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// ===== Scroll Reveal Animation =====
const initScrollReveal = () => {
  if (prefersReducedMotion()) {
    // Make all elements visible immediately if reduced motion is preferred
    $$('.animate-fade-in-up, .animate-fade-in, .animate-scale-in, .animate-slide-in-left, .animate-slide-in-right').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all animated elements
  $$('.animate-fade-in-up, .animate-fade-in, .animate-scale-in, .animate-slide-in-left, .animate-slide-in-right').forEach(el => {
    observer.observe(el);
  });
};

// ===== Header Scroll Effect =====
const initHeaderScroll = () => {
  const header = $('.header');
  if (!header) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });
};

// ===== Mobile Menu Toggle =====
const initMobileMenu = () => {
  const menuBtn = $('.header__menu-btn');
  const nav = $('.header__nav');
  
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('is-open');
    nav.classList.toggle('is-open');
  });

  // Close menu when clicking a nav link
  $$('.header__nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('is-open');
      nav.classList.remove('is-open');
    });
  });
};

// ===== Smooth Scroll for Navigation =====
const initSmoothScroll = () => {
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = $(targetId);
      
      if (targetElement) {
        const headerHeight = $('.header')?.offsetHeight || 0;
        const targetPosition = targetElement.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
      }
    });
  });
};

// ===== Active Nav Link on Scroll =====
const initActiveNavOnScroll = () => {
  const sections = $$('section[id]');
  const navLinks = $$('.header__nav-link');
  
  if (!sections.length || !navLinks.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
};

// ===== Experience Expand/Collapse =====
const initExperienceExpand = () => {
  $$('.experience__expand-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const hiddenContent = btn.previousElementSibling;
      
      if (hiddenContent && hiddenContent.classList.contains('experience__hidden')) {
        btn.classList.toggle('is-expanded');
        hiddenContent.classList.toggle('is-expanded');
        
        // Update button text
        const isExpanded = btn.classList.contains('is-expanded');
        btn.querySelector('span').textContent = isExpanded ? 'Show Less' : 'Show More';
      }
    });
  });
};

// ===== Project Modal =====
const initProjectModal = () => {
  const modal = $('.modal');
  const modalContent = $('.modal__content');
  const modalClose = $('.modal__close');
  const modalBackdrop = $('.modal__backdrop');
  
  if (!modal) return;

  // Open modal
  $$('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const projectData = {
        title: card.querySelector('.project-card__title')?.textContent,
        desc: card.querySelector('.project-card__desc')?.textContent,
        image: card.querySelector('.project-card__image img')?.src,
        tags: Array.from(card.querySelectorAll('.project-card__tag')).map(t => t.textContent)
      };
      
      openModal(projectData);
    });
  });

  const openModal = (data) => {
    // Populate modal with project data
    const modalImage = modal.querySelector('.modal__image');
    const modalTitle = modal.querySelector('.modal__title');
    const modalDesc = modal.querySelector('.modal__description');
    
    if (modalImage && data.image) modalImage.src = data.image;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalDesc) modalDesc.textContent = data.desc;
    
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  // Close modal events
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  
  // Close on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
};

// ===== Contact Form Validation =====
const initContactForm = () => {
  const form = $('.contact__form');
  if (!form) return;

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const showError = (input, message) => {
    input.classList.add('error');
    let errorEl = input.parentElement.querySelector('.form__error');
    
    if (!errorEl) {
      errorEl = document.createElement('div');
      errorEl.className = 'form__error';
      input.parentElement.appendChild(errorEl);
    }
    
    errorEl.textContent = message;
    
    // Add shake animation
    input.classList.add('shake');
    setTimeout(() => input.classList.remove('shake'), 400);
  };

  const clearError = (input) => {
    input.classList.remove('error');
    const errorEl = input.parentElement.querySelector('.form__error');
    if (errorEl) errorEl.remove();
  };

  // Real-time validation
  form.querySelectorAll('.form__input, .form__textarea').forEach(input => {
    input.addEventListener('blur', () => {
      if (input.value.trim() === '' && input.hasAttribute('required')) {
        showError(input, 'This field is required');
      } else if (input.type === 'email' && input.value && !validateEmail(input.value)) {
        showError(input, 'Please enter a valid email');
      } else {
        clearError(input);
      }
    });

    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        clearError(input);
      }
    });
  });

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    const formData = {};

    form.querySelectorAll('.form__input, .form__textarea').forEach(input => {
      const value = input.value.trim();
      formData[input.name] = value;

      if (input.hasAttribute('required') && value === '') {
        showError(input, 'This field is required');
        isValid = false;
      } else if (input.type === 'email' && value && !validateEmail(value)) {
        showError(input, 'Please enter a valid email');
        isValid = false;
      }
    });

    if (isValid) {
      // Show success state
      const formContainer = form.parentElement;
      form.style.display = 'none';
      
      const successHTML = `
        <div class="form__success animate-scale-in is-visible">
          <div class="form__success-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <h3>Message Sent!</h3>
          <p>Thank you for reaching out. I'll get back to you soon.</p>
        </div>
      `;
      
      formContainer.insertAdjacentHTML('beforeend', successHTML);
      
      // In a real implementation, you would send the form data to a server here
      console.log('Form submitted:', formData);
    }
  });
};

// ===== Typing Animation for Hero =====
const initTypingAnimation = () => {
  if (prefersReducedMotion()) return;

  const typingElement = $('.hero__tagline');
  if (!typingElement) return;

  const text = typingElement.textContent;
  typingElement.textContent = '';
  typingElement.style.visibility = 'visible';

  let charIndex = 0;
  const typeChar = () => {
    if (charIndex < text.length) {
      typingElement.textContent += text.charAt(charIndex);
      charIndex++;
      setTimeout(typeChar, 30);
    }
  };

  // Start typing after a short delay
  setTimeout(typeChar, 800);
};

// ===== Skills Hover Effect Enhancement =====
const initSkillsHover = () => {
  if (prefersReducedMotion()) return;

  $$('.skill-item').forEach(skill => {
    skill.addEventListener('mouseenter', () => {
      // Add subtle tilt effect
      skill.style.transform = 'translateY(-4px) scale(1.02) rotateX(5deg)';
    });

    skill.addEventListener('mouseleave', () => {
      skill.style.transform = '';
    });
  });
};

// ===== Counter Animation for Metrics =====
const initCounterAnimation = () => {
  if (prefersReducedMotion()) return;

  const counters = $$('.metric[data-value]');
  if (!counters.length) return;

  const animateCounter = (element, target) => {
    const duration = 1500;
    const startTime = performance.now();
    const startValue = 0;

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(startValue + (target - startValue) * easeOutQuart);
      
      element.textContent = currentValue + (element.dataset.suffix || '');

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };

    requestAnimationFrame(updateCounter);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.value, 10);
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
};

// ===== Initialize All =====
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initHeaderScroll();
  initMobileMenu();
  initSmoothScroll();
  initActiveNavOnScroll();
  initExperienceExpand();
  initProjectModal();
  initContactForm();
  initSkillsHover();
  initCounterAnimation();
  
  // Optional: Typing animation (uncomment to enable)
  // initTypingAnimation();
});

// ===== Handle Page Visibility =====
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    // Resume any paused animations if needed
  }
});
