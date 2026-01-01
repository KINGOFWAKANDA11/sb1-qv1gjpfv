// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(10, 25, 41, 0.95)';
    navbar.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.5)';
  } else {
    navbar.style.background = 'rgba(10, 25, 41, 0.8)';
    navbar.style.boxShadow = 'none';
  }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Scroll to contact function
function scrollToContact() {
  document.querySelector('#contact').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

// Make scrollToContact globally available
window.scrollToContact = scrollToContact;

// Form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get form data
  const formData = new FormData(this);
  const data = Object.fromEntries(formData);
  
  // Simple validation
  if (!data.name || !data.email) {
    alert('Prosím vyplňte všetky povinné polia.');
    return;
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    alert('Prosím zadajte platný email.');
    return;
  }
  
  // Simulate form submission
  const submitBtn = document.querySelector('.submit-btn');
  const originalText = submitBtn.innerHTML;
  
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Odesilá sa...';
  submitBtn.disabled = true;
  
  setTimeout(() => {
    alert('Ďakujeme za váš záujem! Kontaktujeme vás do 24 hodín.');
    this.reset();
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }, 2000);
});

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
  const animateElements = document.querySelectorAll('.service-card, .about-feature, .pricing-card, .benefit');
  
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});

// Pricing card hover effects
document.querySelectorAll('.pricing-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-15px) scale(1.02)';
  });
  
  card.addEventListener('mouseleave', () => {
    if (card.classList.contains('featured')) {
      card.style.transform = 'translateY(-10px) scale(1.05)';
    } else {
      card.style.transform = 'translateY(0) scale(1)';
    }
  });
});

// Service card interactions
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    const icon = card.querySelector('.service-icon');
    icon.style.transform = 'scale(1.1) rotate(5deg)';
  });
  
  card.addEventListener('mouseleave', () => {
    const icon = card.querySelector('.service-icon');
    icon.style.transform = 'scale(1) rotate(0deg)';
  });
});

// Add CSS for mobile menu
const style = document.createElement('style');
style.textContent = `
  @media (max-width: 768px) {
    .nav-menu {
      position: fixed;
      left: -100%;
      top: 70px;
      flex-direction: column;
      background-color: rgba(10, 25, 41, 0.98);
      width: 100%;
      text-align: center;
      transition: 0.3s;
      box-shadow: 0 10px 27px rgba(0, 0, 0, 0.5);
      padding: 20px 0;
      border-top: 1px solid var(--border-color);
    }

    .nav-menu.active {
      left: 0;
    }

    .nav-menu a {
      padding: 15px;
      display: block;
      text-decoration: none;
      color: var(--text-primary);
    }

    .hamburger span {
      background: var(--text-primary) !important;
    }

    .hamburger.active span:nth-child(2) {
      opacity: 0;
    }

    .hamburger.active span:nth-child(1) {
      transform: translateY(8px) rotate(45deg);
    }

    .hamburger.active span:nth-child(3) {
      transform: translateY(-8px) rotate(-45deg);
    }
  }
`;
document.head.appendChild(style);