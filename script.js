// Wait 4 seconds, then show main content
window.addEventListener("load", () => {
  setTimeout(() => {
    document.querySelector(".main-content").classList.add("show");
    document.body.style.overflow = "auto"; // Re-enable scrolling
  }, 4000);
});
document.body.style.overflow = "auto";

  window.addEventListener("load", () => {
    // Wait until the splash fades out (e.g., 4s)
    setTimeout(() => {
      const navbar = document.querySelector(".navbar");
      navbar.style.opacity = "1";
      navbar.style.pointerEvents = "auto";
    }, 4000); // same timing as your .first fade-out
  });

const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("show-menu");

  // Toggle icon change (☰ ↔ ✖)
  if (navLinks.classList.contains("show-menu")) {
    toggle.innerHTML = "&times;";
  } else {
    toggle.innerHTML = "&#9776;";
  }
  
});

const links = navLinks.querySelectorAll("a");
links.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show-menu");
    toggle.innerHTML = "&#9776;"; // revert icon back to ☰
  });
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80, // offset for fixed navbar
        behavior: 'smooth'
      });
    }
  });
});

// Scroll animation
const revealElements = document.querySelectorAll(
  ".fade-in, .slide-in-right, .slide-in-left"
);

const revealOnScroll = () => {
  revealElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (elementTop < windowHeight - 100) {
      el.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Show the section when it scrolls into view
const teamSection = document.querySelector('.team');
const team1 = document.querySelector('.team1');
const team2 = document.querySelector('.team2');

// Create observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Add visible class to each section
      entry.target.classList.add('visible');
    } else {
      // Remove class when leaving (so it replays)
      entry.target.classList.remove('visible');
    }
  });
}, { threshold: 0.2 });

// Observe each part
observer.observe(teamSection);
observer.observe(team1);
observer.observe(team2);


const fadeSlides = document.querySelectorAll('.fade-slide');

// Assign a random direction to each fade-slide element
fadeSlides.forEach((el) => {
  const directions = ['from-left', 'from-right', 'from-bottom'];
  const randomDirection = directions[Math.floor(Math.random() * directions.length)];
  el.classList.add(randomDirection);
});

// Observer to animate on scroll
const observerd = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      } else {
        entry.target.classList.remove('visible'); // re-animate when visible again
      }
    });
  },
  { threshold: 0.2 }
);

fadeSlides.forEach((el) => observerd.observe(el));


//faq
// FAQ functionality
document.addEventListener('DOMContentLoaded', function() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
      // Close other open items
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
        }
      });
      
      // Toggle current item
      item.classList.toggle('active');
    });
  });
});

// always scroll to top on refresh
// Scroll to top on page load/reload
window.onload = function() {
  window.scrollTo(0, 0);
};

// Also handle when page is shown from back-forward cache
window.addEventListener('pageshow', function(event) {
  if (event.persisted) {
    window.scrollTo(0, 0);
  }
});

// Optional: Force scroll to top when page is about to be reloaded
window.addEventListener('beforeunload', function() {
  window.scrollTo(0, 0);
});