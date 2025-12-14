// Section reveal on scroll
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('show'), i * 200);
    }
  });
}, { threshold: 0.2 });

reveals.forEach(r => observer.observe(r));

// Smooth scrolling for nav links
document.querySelectorAll('.nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navUl = document.querySelector('.nav ul');
  if(menuToggle) {
    menuToggle.addEventListener('click', () => {
      navUl.classList.toggle('show');
    });
  }
});


// Contact form validation
const form = document.querySelector('form');
form.addEventListener('submit', e => {
  e.preventDefault();
  
  const name = form.querySelector('input[type="text"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const message = form.querySelector('textarea').value.trim();
  
  if (!name || !email || !message) {
    alert('Please fill in all fields!');
    return;
  }
  
  //  Basic email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email!');
    return;
  }
  
  // Allow only common legitimate email providers
  const allowedDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'];
  const emailDomain = email.split('@')[1];
  
  if (!allowedDomains.includes(emailDomain)) {
    alert('Please use a Gmail, Yahoo, Outlook, or Hotmail email!');
    return;
  }
  
  alert('Message sent successfully!');
  form.reset();
});

