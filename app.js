// Fixed JavaScript for The Green Channel website

// DOM ready function
document.addEventListener('DOMContentLoaded', function() {
  initializeNavigation();
  initializeStickyNavbar();
  initializeMobileMenu();
  initializeScrollAnimations();
  initializeScrollIndicator();
  initializeCardAnimations();
  initializeImageLoading();
  initializePhoneClickHandler();
  initializeParallaxEffect();
});

// Initialize navigation functionality - FIXED
function initializeNavigation() {
  // Add click handlers for navigation links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.substring(1);
        scrollToSection(targetId);
        
        // Update active state
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        // Close mobile menu if open
        closeMobileMenu();
      }
    });
  });

  // Add click handler for hero CTA button
  const heroCta = document.querySelector('.hero-cta');
  if (heroCta) {
    heroCta.addEventListener('click', function(e) {
      e.preventDefault();
      scrollToSection('highlights');
    });
  }

  // Add click handlers for "Learn More" buttons
  const learnMoreButtons = document.querySelectorAll('.highlight-card .btn');
  learnMoreButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      scrollToSection('contact');
    });
  });
}

// Fixed smooth scroll to section function
function scrollToSection(targetId) {
  const targetSection = document.getElementById(targetId);
  if (targetSection) {
    const navbar = document.querySelector('.navbar');
    const navbarHeight = navbar ? navbar.offsetHeight : 80;
    const targetPosition = targetSection.offsetTop - navbarHeight - 20;
    
    // Use smooth scrolling
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
}

// Initialize sticky navbar functionality
function initializeStickyNavbar() {
  const navbar = document.getElementById('navbar');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Update active navigation link based on scroll position
    updateActiveNavLink();
  });
}

// Update active navigation link based on current section
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const navbar = document.querySelector('.navbar');
  const navbarHeight = navbar ? navbar.offsetHeight : 80;
  
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - navbarHeight - 100;
    const sectionBottom = sectionTop + section.offsetHeight;
    
    if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
      currentSection = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

// Initialize mobile menu functionality
function initializeMobileMenu() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function(e) {
      e.stopPropagation();
      navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
    });
  }
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    if (navMenu && navToggle) {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        closeMobileMenu();
      }
    }
  });

  // Close mobile menu on window resize if it's open
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });
}

// Close mobile menu
function closeMobileMenu() {
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  
  if (navMenu && navToggle) {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
  }
}

// Initialize scroll animations with staggered timing
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add staggered delay for cards in the same section
        const delay = entry.target.dataset.animationDelay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
      }
    });
  }, observerOptions);
  
  // Add fade-in class to elements that should animate
  const animatedElements = document.querySelectorAll(`
    .section-header,
    .overview-card,
    .service-card,
    .highlight-card,
    .about-content,
    .contact-card,
    .map-section
  `);
  
  animatedElements.forEach((el, index) => {
    el.classList.add('fade-in');
    
    // Add staggered animation delays for cards in grids
    if (el.classList.contains('overview-card') || 
        el.classList.contains('service-card') || 
        el.classList.contains('highlight-card') ||
        el.classList.contains('contact-card')) {
      el.dataset.animationDelay = (index % 3) * 150;
    }
    
    observer.observe(el);
  });
}

// Initialize scroll indicator
function initializeScrollIndicator() {
  const scrollIndicator = document.querySelector('.scroll-indicator');
  
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
      scrollToSection('overview');
    });
    
    window.addEventListener('scroll', function() {
      const scrollProgress = window.scrollY / window.innerHeight;
      
      if (scrollProgress > 0.3) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
      } else {
        scrollIndicator.style.opacity = Math.max(0.3, 1 - scrollProgress * 2);
        scrollIndicator.style.pointerEvents = 'auto';
      }
    });
  }
}

// Enhanced card hover animations
function initializeCardAnimations() {
  const cards = document.querySelectorAll('.card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-12px) scale(1.02)';
      this.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
      this.style.boxShadow = '';
    });
  });

  // Special animation for highlight cards
  const highlightCards = document.querySelectorAll('.highlight-card');
  highlightCards.forEach(card => {
    const image = card.querySelector('.highlight-image img');
    const overlay = card.querySelector('.image-overlay');
    
    card.addEventListener('mouseenter', function() {
      if (image) {
        image.style.transform = 'scale(1.1) rotate(1deg)';
      }
      if (overlay) {
        overlay.style.opacity = '1';
        overlay.style.transform = 'translateY(0) scale(1.05)';
      }
    });
    
    card.addEventListener('mouseleave', function() {
      if (image) {
        image.style.transform = 'scale(1) rotate(0deg)';
      }
      if (overlay) {
        overlay.style.opacity = '0';
        overlay.style.transform = 'translateY(-10px) scale(1)';
      }
    });
  });
}

// Fixed image loading function
function initializeImageLoading() {
  const images = document.querySelectorAll('img');
  
  images.forEach(img => {
    // Set initial state
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
    img.style.backgroundColor = 'var(--color-bg-1)';
    
    // Handle successful image load
    img.addEventListener('load', function() {
      this.style.opacity = '1';
      this.style.backgroundColor = 'transparent';
      this.classList.add('loaded');
    });
    
    // Handle image loading errors with better fallback
    img.addEventListener('error', function() {
      console.warn('Image failed to load:', this.src);
      
      // Create a better placeholder
      const placeholder = document.createElement('div');
      placeholder.style.cssText = `
        width: 100%;
        height: 220px;
        background: linear-gradient(135deg, var(--color-bg-3), var(--color-bg-1));
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: var(--color-text-secondary);
        font-size: 14px;
        font-weight: 500;
        border-radius: var(--radius-base);
        text-align: center;
        gap: 8px;
      `;
      
      placeholder.innerHTML = `
        <div style="font-size: 32px;">🌿</div>
        <div>Product Image</div>
        <div style="font-size: 12px; opacity: 0.7;">Coming Soon</div>
      `;
      
      // Replace the broken image with placeholder
      this.style.display = 'none';
      this.parentNode.appendChild(placeholder);
    });

    // Force load images if they're in cache
    if (img.complete && img.naturalHeight !== 0) {
      img.style.opacity = '1';
      img.classList.add('loaded');
    }
  });
}

// Initialize phone number click handler
function initializePhoneClickHandler() {
  const phoneNumbers = document.querySelectorAll('.phone-number');
  phoneNumbers.forEach(phone => {
    phone.style.cursor = 'pointer';
    phone.style.textDecoration = 'underline';
    phone.style.textDecorationColor = 'transparent';
    phone.style.transition = 'text-decoration-color 0.3s ease';
    
    phone.addEventListener('mouseenter', function() {
      this.style.textDecorationColor = 'currentColor';
    });
    
    phone.addEventListener('mouseleave', function() {
      this.style.textDecorationColor = 'transparent';
    });
    
    phone.addEventListener('click', function(e) {
      e.preventDefault();
      const cleanNumber = this.textContent.replace(/\s+/g, '');
      window.open(`tel:${cleanNumber}`, '_self');
    });
  });
}

// Enhanced parallax effect for hero section
function initializeParallaxEffect() {
  const heroImage = document.querySelector('.hero-image');
  let ticking = false;
  
  function updateParallax() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.3;
    
    if (heroImage && scrolled < window.innerHeight) {
      heroImage.style.transform = `translate3d(0, ${rate}px, 0)`;
    }
    
    ticking = false;
  }
  
  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }
  
  window.addEventListener('scroll', requestTick);
}

// Initialize advanced features
document.addEventListener('DOMContentLoaded', function() {
  // Add subtle animation to icons
  const icons = document.querySelectorAll('.overview-icon, .service-icon, .contact-icon, .value-icon');
  icons.forEach(icon => {
    icon.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.2) rotate(5deg)';
      this.style.transition = 'transform 0.3s ease';
    });
    
    icon.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1) rotate(0deg)';
    });
  });

  // Add loading animation to buttons - FIXED
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Don't prevent default behavior for navigation
      if (this.getAttribute('href') && this.getAttribute('href').startsWith('#')) {
        // Let the navigation handler deal with it
        return;
      }
      
      if (!this.classList.contains('loading')) {
        this.classList.add('loading');
        this.style.position = 'relative';
        this.style.pointerEvents = 'none';
        
        setTimeout(() => {
          this.classList.remove('loading');
          this.style.pointerEvents = 'auto';
        }, 500);
      }
    });
  });

  // Initialize scroll progress indicator
  const scrollProgress = document.createElement('div');
  scrollProgress.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, var(--color-primary), var(--color-teal-300));
    z-index: 1001;
    transition: width 0.1s ease;
  `;
  document.body.appendChild(scrollProgress);

  window.addEventListener('scroll', function() {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / scrollHeight) * 100;
    scrollProgress.style.width = scrollPercent + '%';
  });
});

// Performance optimization: Debounce scroll events
function debounce(func, wait, immediate) {
  let timeout;
  return function executedFunction() {
    const context = this;
    const args = arguments;
    const later = function() {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
}

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeMobileMenu();
  }
});

// Add focus management for accessibility
document.addEventListener('focusin', function(e) {
  if (e.target.classList.contains('card')) {
    e.target.style.outline = '2px solid var(--color-primary)';
    e.target.style.outlineOffset = '4px';
  }
});

document.addEventListener('focusout', function(e) {
  if (e.target.classList.contains('card')) {
    e.target.style.outline = 'none';
  }
});