// Toggle Dark/Light Mode
const themeToggleBtn = document.getElementById('themeToggleBtn');

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Manage Active Navigation Link Highlights
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
  link.addEventListener('click', function() {
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});
// Dark/Light Mode Switcher
const themeToggleBtn = document.getElementById('themeToggleBtn');

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  // Icon Switcher
  const icon = themeToggleBtn.querySelector('i');
  if (document.body.classList.contains('dark-mode')) {
    icon.className = 'fa-solid fa-sun';
  } else {
    icon.className = 'fa-regular fa-moon';
  }
});

// Navigation Highlight logic
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
  link.addEventListener('click', function() {
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});
// Dark & Light Mode Toggle
const themeToggleBtn = document.getElementById('themeToggleBtn');

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  // Icon switcher
  const icon = themeToggleBtn.querySelector('i');
  if (document.body.classList.contains('dark-mode')) {
    icon.className = 'fa-solid fa-sun';
  } else {
    icon.className = 'fa-regular fa-moon';
  }
});

// Active Link Navigation Switcher
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
  link.addEventListener('click', function() {
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});
// Toggle Dark and Light Themes
const themeToggleBtn = document.getElementById('themeToggleBtn');

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  // Change moon/sun icon
  const icon = themeToggleBtn.querySelector('i');
  if (document.body.classList.contains('dark-mode')) {
    icon.className = 'fa-solid fa-sun';
  } else {
    icon.className = 'fa-regular fa-moon';
  }
});

// Navigation Highlight logic
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
  link.addEventListener('click', function() {
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

// Contact Form Submit Handler
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you for reaching out! Your message has been submitted.');
  contactForm.reset();
});