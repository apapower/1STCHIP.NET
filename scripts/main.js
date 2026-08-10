/**
 * 1STCHIP - 豐權佑電子有限公司
 * Landing Page Scripts
 */

// ======== Language Toggle ========
var currentLang = 'zh';

function toggleLang() {
  var btn = document.getElementById('langToggle');
  if (currentLang === 'zh') {
    document.body.classList.add('lang-en');
    btn.textContent = '中';
    btn.classList.add('en');
    currentLang = 'en';
  } else {
    document.body.classList.remove('lang-en');
    btn.textContent = 'EN';
    btn.classList.remove('en');
    currentLang = 'zh';
  }
  updateFormPlaceholders();
}

function updateFormPlaceholders() {
  var inputs = document.querySelectorAll('#contactForm input, #contactForm textarea');
  inputs.forEach(function(input) {
    var zhPlaceholder = input.getAttribute('data-zh-placeholder');
    var enPlaceholder = input.getAttribute('data-en-placeholder');
    if (zhPlaceholder && enPlaceholder) {
      input.placeholder = currentLang === 'zh' ? zhPlaceholder : enPlaceholder;
    }
  });
}

// ======== Navbar Scroll Effect ========
var navbar = document.getElementById('navbar');
var navLinks = document.querySelectorAll('.inline-nav a');
var sections = document.querySelectorAll('section[id]');

function handleNavScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveLink();
}

function updateActiveLink() {
  var scrollPos = window.scrollY + 120;
  sections.forEach(function(section) {
    var top = section.offsetTop;
    var height = section.offsetHeight;
    var id = section.getAttribute('id');
    if (scrollPos >= top && scrollPos < top + height) {
      document.querySelectorAll('.inline-nav a').forEach(function(link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + id) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', handleNavScroll, { passive: true });

// ======== Mobile Menu Toggle ========
var navToggle = document.getElementById('navToggle');
var navMenu = document.getElementById('navLinks');

navToggle.addEventListener('click', function() {
  navMenu.classList.toggle('open');
});

// Close mobile menu on link click
navMenu.querySelectorAll('a').forEach(function(link) {
  link.addEventListener('click', function() {
    navMenu.classList.remove('open');
  });
});

// ======== Language Toggle Button ========
var langToggleBtn = document.getElementById('langToggle');
if (langToggleBtn) {
  langToggleBtn.addEventListener('click', toggleLang);
}

// ======== Scroll Fade-up Animation ========
function initScrollAnimations() {
  var fadeElements = document.querySelectorAll('.fade-up');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all elements
    fadeElements.forEach(function(el) {
      el.classList.add('visible');
    });
  }
}

// ======== Contact Form Handler (Frontend Only) ========
function handleSubmit(event) {
  event.preventDefault();
  var form = event.target;
  var name = form.querySelector('#name').value;
  var email = form.querySelector('#email').value;
  var message = form.querySelector('#message').value;

  if (!name || !email || !message) {
    var msg = currentLang === 'zh' ? '請填寫所有必填欄位' : 'Please fill in all required fields';
    alert(msg);
    return false;
  }

  // Frontend-only: show success message
  var btn = form.querySelector('.btn-submit');
  var successMsg = currentLang === 'zh' ? '已送出，感謝您的詢價！' : 'Submitted! Thank you for your inquiry.';
  btn.textContent = successMsg;
  btn.style.background = '#059669';
  btn.disabled = true;

  setTimeout(function() {
    var resetText = currentLang === 'zh' ? '送出詢價' : 'Submit Inquiry';
    btn.textContent = resetText;
    btn.style.background = '';
    btn.disabled = false;
    form.reset();
    updateFormPlaceholders();
  }, 3000);

  return false;
}

// ======== Initialize ========
document.addEventListener('DOMContentLoaded', function() {
  initScrollAnimations();
  handleNavScroll();
  updateFormPlaceholders();
});